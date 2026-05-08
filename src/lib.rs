#![forbid(unsafe_code)]
//! Non-UI backend core for the federated, AI-native developer network.
//!
//! The crate intentionally keeps all first-party application logic in stable Rust and focuses on
//! the non-web-GUI primitives described in the project specifications: identity, capability
//! policy, native VCS objects, task cards, CI, agents, docs, notifications, marketplace,
//! moderation, federation pointers, and auditable policy gates.

use std::collections::{BTreeMap, BTreeSet, VecDeque};
use std::fmt;
use std::sync::atomic::{AtomicU64, Ordering};

static NEXT_ID: AtomicU64 = AtomicU64::new(1);

/// Stable identifier used by every platform object.
#[derive(Clone, Debug, Eq, PartialEq, Ord, PartialOrd, Hash)]
pub struct Id(String);

impl Id {
    /// Creates an explicit identifier. Useful for imports and deterministic tests.
    pub fn new(value: impl Into<String>) -> Self {
        Self(value.into())
    }

    /// Creates a process-local unique identifier with a readable prefix.
    pub fn generated(prefix: &str) -> Self {
        let n = NEXT_ID.fetch_add(1, Ordering::SeqCst);
        Self(format!("{prefix}_{n:016x}"))
    }

    pub fn as_str(&self) -> &str {
        &self.0
    }
}

impl fmt::Display for Id {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        f.write_str(&self.0)
    }
}

/// Platform-wide result type.
pub type PlatformResult<T> = Result<T, PlatformError>;

/// Domain errors returned by policy-enforced services.
#[derive(Clone, Debug, Eq, PartialEq)]
pub enum PlatformError {
    NotFound {
        kind: &'static str,
        id: Id,
    },
    AlreadyExists {
        kind: &'static str,
        id: Id,
    },
    PermissionDenied {
        actor: Id,
        capability: Capability,
    },
    PolicyDenied {
        gate: String,
        reason: String,
    },
    InvalidState {
        object: &'static str,
        reason: String,
    },
    Validation(String),
}

impl fmt::Display for PlatformError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            Self::NotFound { kind, id } => write!(f, "{kind} not found: {id}"),
            Self::AlreadyExists { kind, id } => write!(f, "{kind} already exists: {id}"),
            Self::PermissionDenied { actor, capability } => {
                write!(f, "actor {actor} lacks capability {capability:?}")
            }
            Self::PolicyDenied { gate, reason } => write!(f, "policy gate {gate} denied: {reason}"),
            Self::InvalidState { object, reason } => write!(f, "invalid {object} state: {reason}"),
            Self::Validation(msg) => f.write_str(msg),
        }
    }
}

impl std::error::Error for PlatformError {}

/// Access capabilities enforced by all mutating backend workflows.
#[derive(Clone, Debug, Eq, PartialEq, Ord, PartialOrd, Hash)]
pub enum Capability {
    IdentityAdmin,
    ProjectCreate,
    ProjectRead(Id),
    ProjectWrite(Id),
    PatchPropose(Id),
    PatchReview(Id),
    SnapshotSign(Id),
    TaskManage(Id),
    WorkflowRun(Id),
    SecretUse(Id),
    AgentAct(Id),
    Deploy(Id),
    PackagePublish(Id),
    DocsAuthor(Id),
    DocsPublish(Id),
    GovernanceVote(Id),
    MarketplaceManage,
    Moderate(Id),
    EnterpriseAdmin,
    FederationPublish(Id),
}

/// Actor kind for humans, services, agents, runners, and organizations.
#[derive(Clone, Debug, Eq, PartialEq)]
pub enum ActorKind {
    Human,
    Organization,
    Service,
    Agent,
    Runner,
}

/// Portable identity with capability grants and signing keys.
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Actor {
    pub id: Id,
    pub handle: String,
    pub kind: ActorKind,
    pub display_name: String,
    pub signing_keys: BTreeSet<String>,
    pub capabilities: BTreeSet<Capability>,
    pub suspended: bool,
}

impl Actor {
    pub fn new(handle: impl Into<String>, kind: ActorKind) -> Self {
        let handle = handle.into();
        Self {
            id: Id::generated("actor"),
            display_name: handle.clone(),
            handle,
            kind,
            signing_keys: BTreeSet::new(),
            capabilities: BTreeSet::new(),
            suspended: false,
        }
    }

    pub fn grant(&mut self, capability: Capability) {
        self.capabilities.insert(capability);
    }
}

#[derive(Clone, Debug, Eq, PartialEq)]
pub enum Visibility {
    Public,
    Project,
    PrivateNode,
    EnterpriseMesh,
}

#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Project {
    pub id: Id,
    pub slug: String,
    pub name: String,
    pub visibility: Visibility,
    pub maintainers: BTreeSet<Id>,
    pub tags: BTreeSet<String>,
}

impl Project {
    pub fn new(slug: impl Into<String>, name: impl Into<String>, owner: Id) -> Self {
        Self {
            id: Id::generated("project"),
            slug: slug.into(),
            name: name.into(),
            visibility: Visibility::Project,
            maintainers: BTreeSet::from([owner]),
            tags: BTreeSet::new(),
        }
    }
}

#[derive(Clone, Debug, Eq, PartialEq)]
pub struct ContentBlob {
    pub digest: String,
    pub bytes: Vec<u8>,
    pub media_type: String,
}

impl ContentBlob {
    pub fn new(bytes: impl Into<Vec<u8>>, media_type: impl Into<String>) -> Self {
        let bytes = bytes.into();
        Self {
            digest: content_digest(&bytes),
            bytes,
            media_type: media_type.into(),
        }
    }
}

#[derive(Clone, Debug, Eq, PartialEq)]
pub enum ChangeKind {
    AddFile,
    ModifyFile,
    DeleteFile,
    RenameFile { from: String },
    Metadata,
}

/// Input for creating a native VCS change.
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct ChangeInput {
    pub path: String,
    pub kind: ChangeKind,
    pub content_digest: Option<String>,
    pub message: String,
    pub parents: Vec<Id>,
}

impl ChangeInput {
    pub fn new(path: impl Into<String>, kind: ChangeKind, message: impl Into<String>) -> Self {
        Self {
            path: path.into(),
            kind,
            content_digest: None,
            message: message.into(),
            parents: Vec::new(),
        }
    }

    pub fn with_content_digest(mut self, digest: impl Into<String>) -> Self {
        self.content_digest = Some(digest.into());
        self
    }

    pub fn with_parents(mut self, parents: Vec<Id>) -> Self {
        self.parents = parents;
        self
    }
}

pub struct Change {
    pub id: Id,
    pub project_id: Id,
    pub author_id: Id,
    pub path: String,
    pub kind: ChangeKind,
    pub content_digest: Option<String>,
    pub message: String,
    pub parents: Vec<Id>,
    pub signature: String,
}

#[derive(Clone, Debug, Eq, PartialEq)]
pub enum PatchStatus {
    Draft,
    Proposed,
    ReviewRequested,
    Accepted,
    Rejected,
    Applied,
}

#[derive(Clone, Debug, Eq, PartialEq)]
pub struct PatchStack {
    pub id: Id,
    pub project_id: Id,
    pub author_id: Id,
    pub title: String,
    pub changes: Vec<Id>,
    pub reviewers: BTreeSet<Id>,
    pub status: PatchStatus,
    pub ci_run_ids: Vec<Id>,
}

#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Snapshot {
    pub id: Id,
    pub project_id: Id,
    pub signer_id: Id,
    pub patch_stack_ids: Vec<Id>,
    pub change_ids: Vec<Id>,
    pub digest: String,
    pub signature: String,
}

#[derive(Clone, Debug, Eq, PartialEq)]
pub enum TaskStatus {
    Open,
    Claimed(Id),
    InReview,
    Done,
    Blocked(String),
}

#[derive(Clone, Debug, Eq, PartialEq)]
pub struct TaskCard {
    pub id: Id,
    pub project_id: Id,
    pub title: String,
    pub body: String,
    pub status: TaskStatus,
    pub linked_patch_stacks: Vec<Id>,
    pub linked_incidents: Vec<Id>,
    pub labels: BTreeSet<String>,
}

#[derive(Clone, Debug, Eq, PartialEq)]
pub enum WorkflowStepKind {
    Command(String),
    Test(String),
    Package,
    Deploy { environment: String },
    PolicyGate(String),
}

#[derive(Clone, Debug, Eq, PartialEq)]
pub struct WorkflowSpec {
    pub id: Id,
    pub project_id: Id,
    pub name: String,
    pub steps: Vec<WorkflowStepKind>,
    pub signed_by: Id,
    pub signature: String,
}

#[derive(Clone, Debug, Eq, PartialEq)]
pub enum RunStatus {
    Queued,
    Running,
    Passed,
    Failed(String),
    Blocked(String),
}

#[derive(Clone, Debug, Eq, PartialEq)]
pub struct WorkflowRun {
    pub id: Id,
    pub workflow_id: Id,
    pub project_id: Id,
    pub subject: Id,
    pub runner_id: Id,
    pub status: RunStatus,
    pub logs: Vec<String>,
    pub artifacts: Vec<String>,
}

#[derive(Clone, Debug, Eq, PartialEq)]
pub struct SecretLease {
    pub id: Id,
    pub project_id: Id,
    pub actor_id: Id,
    pub purpose: String,
    pub active: bool,
}

#[derive(Clone, Debug, Eq, PartialEq)]
pub enum AgentOutputKind {
    Plan,
    Summary,
    PatchProposal,
    CiDiagnosis,
    RunbookProposal,
}

#[derive(Clone, Debug, Eq, PartialEq)]
pub struct AgentSession {
    pub id: Id,
    pub project_id: Id,
    pub agent_id: Id,
    pub room: String,
    pub allowed_context: BTreeSet<Id>,
    pub endpoint: String,
    pub outputs: Vec<AgentOutputKind>,
}

#[derive(Clone, Debug, Eq, PartialEq)]
pub struct DocsPage {
    pub id: Id,
    pub project_id: Id,
    pub slug: String,
    pub title: String,
    pub body: String,
    pub revisions: Vec<Id>,
    pub visibility: Visibility,
}

#[derive(Clone, Debug, Eq, PartialEq)]
pub struct DocsRevision {
    pub id: Id,
    pub page_id: Id,
    pub author_id: Id,
    pub body: String,
    pub signature: String,
}

#[derive(Clone, Debug, Eq, PartialEq)]
pub struct DocsSnapshot {
    pub id: Id,
    pub project_id: Id,
    pub page_ids: Vec<Id>,
    pub digest: String,
    pub signed_by: Id,
}

#[derive(Clone, Debug, Eq, PartialEq)]
pub enum NotificationKind {
    Mention,
    ReviewRequest,
    CiFailed,
    DocsReview,
    GovernanceVote,
    Incident,
    Marketplace,
}

#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Notification {
    pub id: Id,
    pub recipient_id: Id,
    pub project_id: Option<Id>,
    pub kind: NotificationKind,
    pub title: String,
    pub read: bool,
}

#[derive(Clone, Debug, Eq, PartialEq)]
pub struct GovernanceProposal {
    pub id: Id,
    pub project_id: Id,
    pub title: String,
    pub action: SensitiveAction,
    pub approvals: BTreeSet<Id>,
    pub rejected: bool,
}

#[derive(Clone, Debug, Eq, PartialEq)]
pub enum SensitiveAction {
    ProtectedRelease(Id),
    Deploy(String),
    PackagePublish(String),
    MaintainerChange(Id),
    MarketplaceInstall(Id),
    BountyPayout(Id),
}

#[derive(Clone, Debug, Eq, PartialEq)]
pub struct MarketplaceListing {
    pub id: Id,
    pub vendor_id: Id,
    pub name: String,
    pub kind: ListingKind,
    pub verified: bool,
    pub capacity_trust_tier: TrustTier,
}

#[derive(Clone, Debug, Eq, PartialEq)]
pub enum ListingKind {
    Agent,
    Runner,
    NodeOperator,
    RepoApp,
    Capacity,
}

#[derive(Clone, Debug, Eq, PartialEq, Ord, PartialOrd)]
pub enum TrustTier {
    Community,
    Verified,
    Enterprise,
}

#[derive(Clone, Debug, Eq, PartialEq)]
pub struct PackageRelease {
    pub id: Id,
    pub project_id: Id,
    pub name: String,
    pub version: String,
    pub snapshot_id: Id,
    pub sbom_digest: String,
    pub provenance_signature: String,
    pub yanked: bool,
}

#[derive(Clone, Debug, Eq, PartialEq)]
pub struct ModerationAction {
    pub id: Id,
    pub project_id: Id,
    pub moderator_id: Id,
    pub target: Id,
    pub reason: String,
    pub public_summary: String,
}

#[derive(Clone, Debug, Eq, PartialEq)]
pub struct FederationPointer {
    pub id: Id,
    pub project_id: Id,
    pub target: Id,
    pub endpoint_hint: String,
    pub visibility: Visibility,
    pub signature: String,
}

#[derive(Clone, Debug, Eq, PartialEq)]
pub struct AuditEvent {
    pub id: Id,
    pub actor_id: Id,
    pub project_id: Option<Id>,
    pub action: String,
    pub target: Option<Id>,
    pub allowed: bool,
    pub reason: String,
}

/// In-memory, deterministic backend service suitable for tests, local nodes, and future storage adapters.
#[derive(Default)]
pub struct Platform {
    pub actors: BTreeMap<Id, Actor>,
    pub projects: BTreeMap<Id, Project>,
    pub blobs: BTreeMap<String, ContentBlob>,
    pub changes: BTreeMap<Id, Change>,
    pub patch_stacks: BTreeMap<Id, PatchStack>,
    pub snapshots: BTreeMap<Id, Snapshot>,
    pub tasks: BTreeMap<Id, TaskCard>,
    pub workflows: BTreeMap<Id, WorkflowSpec>,
    pub workflow_runs: BTreeMap<Id, WorkflowRun>,
    pub secret_leases: BTreeMap<Id, SecretLease>,
    pub agent_sessions: BTreeMap<Id, AgentSession>,
    pub docs_pages: BTreeMap<Id, DocsPage>,
    pub docs_revisions: BTreeMap<Id, DocsRevision>,
    pub docs_snapshots: BTreeMap<Id, DocsSnapshot>,
    pub notifications: BTreeMap<Id, Notification>,
    pub governance: BTreeMap<Id, GovernanceProposal>,
    pub marketplace: BTreeMap<Id, MarketplaceListing>,
    pub packages: BTreeMap<Id, PackageRelease>,
    pub moderation: BTreeMap<Id, ModerationAction>,
    pub federation: BTreeMap<Id, FederationPointer>,
    pub audit: Vec<AuditEvent>,
    inbox_queue: VecDeque<Id>,
}

impl Platform {
    pub fn new() -> Self {
        Self::default()
    }

    pub fn add_actor(&mut self, actor: Actor) -> PlatformResult<Id> {
        let id = actor.id.clone();
        if self.actors.insert(id.clone(), actor).is_some() {
            return Err(PlatformError::AlreadyExists { kind: "actor", id });
        }
        Ok(id)
    }

    pub fn grant_capability(
        &mut self,
        admin_id: &Id,
        actor_id: &Id,
        capability: Capability,
    ) -> PlatformResult<()> {
        self.require(admin_id, &Capability::IdentityAdmin)?;
        self.actor_mut(actor_id)?.grant(capability.clone());
        self.record(
            admin_id,
            None,
            "capability.grant",
            Some(actor_id.clone()),
            true,
            format!("granted {capability:?}"),
        );
        Ok(())
    }

    pub fn create_project(&mut self, actor_id: &Id, slug: &str, name: &str) -> PlatformResult<Id> {
        self.require(actor_id, &Capability::ProjectCreate)?;
        let project = Project::new(slug, name, actor_id.clone());
        let id = project.id.clone();
        self.projects.insert(id.clone(), project);
        let actor = self.actor_mut(actor_id)?;
        for cap in [
            Capability::ProjectRead(id.clone()),
            Capability::ProjectWrite(id.clone()),
            Capability::PatchPropose(id.clone()),
            Capability::PatchReview(id.clone()),
            Capability::SnapshotSign(id.clone()),
            Capability::TaskManage(id.clone()),
            Capability::WorkflowRun(id.clone()),
            Capability::SecretUse(id.clone()),
            Capability::AgentAct(id.clone()),
            Capability::Deploy(id.clone()),
            Capability::PackagePublish(id.clone()),
            Capability::DocsAuthor(id.clone()),
            Capability::DocsPublish(id.clone()),
            Capability::GovernanceVote(id.clone()),
            Capability::Moderate(id.clone()),
            Capability::FederationPublish(id.clone()),
        ] {
            actor.grant(cap);
        }
        self.record(
            actor_id,
            Some(id.clone()),
            "project.create",
            Some(id.clone()),
            true,
            slug.to_string(),
        );
        Ok(id)
    }

    pub fn store_blob(
        &mut self,
        bytes: impl Into<Vec<u8>>,
        media_type: impl Into<String>,
    ) -> String {
        let blob = ContentBlob::new(bytes, media_type);
        let digest = blob.digest.clone();
        self.blobs.insert(digest.clone(), blob);
        digest
    }

    pub fn create_change(
        &mut self,
        actor_id: &Id,
        project_id: &Id,
        input: ChangeInput,
    ) -> PlatformResult<Id> {
        self.require(actor_id, &Capability::PatchPropose(project_id.clone()))?;
        if let Some(d) = &input.content_digest {
            if !self.blobs.contains_key(d) {
                return Err(PlatformError::Validation(format!(
                    "unknown blob digest {d}"
                )));
            }
        }
        let change = Change {
            id: Id::generated("change"),
            project_id: project_id.clone(),
            author_id: actor_id.clone(),
            path: input.path,
            kind: input.kind,
            content_digest: input.content_digest,
            message: input.message.clone(),
            parents: input.parents,
            signature: sign(actor_id, &input.message),
        };
        let id = change.id.clone();
        let path = change.path.clone();
        self.changes.insert(id.clone(), change);
        self.record(
            actor_id,
            Some(project_id.clone()),
            "change.create",
            Some(id.clone()),
            true,
            path,
        );
        Ok(id)
    }

    pub fn create_patch_stack(
        &mut self,
        actor_id: &Id,
        project_id: &Id,
        title: &str,
        changes: Vec<Id>,
    ) -> PlatformResult<Id> {
        self.require(actor_id, &Capability::PatchPropose(project_id.clone()))?;
        for change_id in &changes {
            let change = self.change(change_id)?;
            if &change.project_id != project_id {
                return Err(PlatformError::Validation(
                    "change belongs to a different project".into(),
                ));
            }
        }
        let stack = PatchStack {
            id: Id::generated("stack"),
            project_id: project_id.clone(),
            author_id: actor_id.clone(),
            title: title.to_string(),
            changes,
            reviewers: BTreeSet::new(),
            status: PatchStatus::Proposed,
            ci_run_ids: Vec::new(),
        };
        let id = stack.id.clone();
        self.patch_stacks.insert(id.clone(), stack);
        self.record(
            actor_id,
            Some(project_id.clone()),
            "patch_stack.propose",
            Some(id.clone()),
            true,
            title.to_string(),
        );
        Ok(id)
    }

    pub fn review_patch_stack(
        &mut self,
        reviewer_id: &Id,
        stack_id: &Id,
        accept: bool,
    ) -> PlatformResult<()> {
        let project_id = self.patch_stack(stack_id)?.project_id.clone();
        self.require(reviewer_id, &Capability::PatchReview(project_id.clone()))?;
        let author_id = {
            let stack = self.patch_stack_mut(stack_id)?;
            stack.reviewers.insert(reviewer_id.clone());
            stack.status = if accept {
                PatchStatus::Accepted
            } else {
                PatchStatus::Rejected
            };
            stack.author_id.clone()
        };
        self.notify(
            &author_id,
            Some(project_id.clone()),
            NotificationKind::ReviewRequest,
            "Patch stack reviewed",
        )?;
        self.record(
            reviewer_id,
            Some(project_id),
            "patch_stack.review",
            Some(stack_id.clone()),
            true,
            format!("accept={accept}"),
        );
        Ok(())
    }

    pub fn sign_snapshot(
        &mut self,
        signer_id: &Id,
        project_id: &Id,
        patch_stack_ids: Vec<Id>,
    ) -> PlatformResult<Id> {
        self.require(signer_id, &Capability::SnapshotSign(project_id.clone()))?;
        let mut change_ids = Vec::new();
        for sid in &patch_stack_ids {
            let stack = self.patch_stack(sid)?;
            if stack.status != PatchStatus::Accepted {
                return Err(PlatformError::PolicyDenied {
                    gate: "snapshot.accepted_stacks".into(),
                    reason: format!("stack {sid} is not accepted"),
                });
            }
            change_ids.extend(stack.changes.clone());
        }
        let digest =
            content_digest(format!("{project_id:?}{patch_stack_ids:?}{change_ids:?}").as_bytes());
        let snapshot = Snapshot {
            id: Id::generated("snapshot"),
            project_id: project_id.clone(),
            signer_id: signer_id.clone(),
            patch_stack_ids,
            change_ids,
            digest: digest.clone(),
            signature: sign(signer_id, &digest),
        };
        let id = snapshot.id.clone();
        self.snapshots.insert(id.clone(), snapshot);
        self.record(
            signer_id,
            Some(project_id.clone()),
            "snapshot.sign",
            Some(id.clone()),
            true,
            digest,
        );
        Ok(id)
    }

    pub fn create_task(
        &mut self,
        actor_id: &Id,
        project_id: &Id,
        title: &str,
        body: &str,
    ) -> PlatformResult<Id> {
        self.require(actor_id, &Capability::TaskManage(project_id.clone()))?;
        let task = TaskCard {
            id: Id::generated("task"),
            project_id: project_id.clone(),
            title: title.to_string(),
            body: body.to_string(),
            status: TaskStatus::Open,
            linked_patch_stacks: Vec::new(),
            linked_incidents: Vec::new(),
            labels: BTreeSet::new(),
        };
        let id = task.id.clone();
        self.tasks.insert(id.clone(), task);
        self.record(
            actor_id,
            Some(project_id.clone()),
            "task.create",
            Some(id.clone()),
            true,
            title.to_string(),
        );
        Ok(id)
    }

    pub fn link_stack_to_task(
        &mut self,
        actor_id: &Id,
        task_id: &Id,
        stack_id: &Id,
    ) -> PlatformResult<()> {
        let project_id = self.task(task_id)?.project_id.clone();
        self.require(actor_id, &Capability::TaskManage(project_id.clone()))?;
        self.patch_stack(stack_id)?;
        self.task_mut(task_id)?
            .linked_patch_stacks
            .push(stack_id.clone());
        self.record(
            actor_id,
            Some(project_id),
            "task.link_stack",
            Some(task_id.clone()),
            true,
            stack_id.to_string(),
        );
        Ok(())
    }

    pub fn register_workflow(
        &mut self,
        actor_id: &Id,
        project_id: &Id,
        name: &str,
        steps: Vec<WorkflowStepKind>,
    ) -> PlatformResult<Id> {
        self.require(actor_id, &Capability::ProjectWrite(project_id.clone()))?;
        let payload = format!("{name}:{steps:?}");
        let workflow = WorkflowSpec {
            id: Id::generated("workflow"),
            project_id: project_id.clone(),
            name: name.to_string(),
            steps,
            signed_by: actor_id.clone(),
            signature: sign(actor_id, &payload),
        };
        let id = workflow.id.clone();
        self.workflows.insert(id.clone(), workflow);
        self.record(
            actor_id,
            Some(project_id.clone()),
            "workflow.register",
            Some(id.clone()),
            true,
            name.to_string(),
        );
        Ok(id)
    }

    pub fn run_workflow(
        &mut self,
        actor_id: &Id,
        runner_id: &Id,
        workflow_id: &Id,
        subject: &Id,
    ) -> PlatformResult<Id> {
        let workflow = self.workflow(workflow_id)?.clone();
        self.require(
            actor_id,
            &Capability::WorkflowRun(workflow.project_id.clone()),
        )?;
        self.require(
            runner_id,
            &Capability::WorkflowRun(workflow.project_id.clone()),
        )?;
        let mut status = RunStatus::Passed;
        let mut logs = vec![format!("workflow {} started", workflow.name)];
        for step in &workflow.steps {
            match step {
                WorkflowStepKind::Command(cmd) | WorkflowStepKind::Test(cmd) => {
                    logs.push(format!("ok: {cmd}"))
                }
                WorkflowStepKind::Package => logs.push("package metadata generated".into()),
                WorkflowStepKind::Deploy { environment } => {
                    if self
                        .require(actor_id, &Capability::Deploy(workflow.project_id.clone()))
                        .is_err()
                    {
                        status = RunStatus::Blocked(format!(
                            "missing deploy capability for {environment}"
                        ));
                        logs.push(format!("blocked deploy to {environment}"));
                        break;
                    }
                    logs.push(format!("deployment record prepared for {environment}"));
                }
                WorkflowStepKind::PolicyGate(gate) => {
                    if gate.trim().is_empty() {
                        status = RunStatus::Failed("empty policy gate".into());
                        break;
                    }
                    logs.push(format!("policy gate passed: {gate}"));
                }
            }
        }
        let run = WorkflowRun {
            id: Id::generated("run"),
            workflow_id: workflow_id.clone(),
            project_id: workflow.project_id.clone(),
            subject: subject.clone(),
            runner_id: runner_id.clone(),
            status,
            logs,
            artifacts: vec![format!(
                "attestation:{}",
                sign(runner_id, workflow_id.as_str())
            )],
        };
        let id = run.id.clone();
        self.workflow_runs.insert(id.clone(), run);
        if let Some(stack) = self.patch_stacks.get_mut(subject) {
            stack.ci_run_ids.push(id.clone());
        }
        self.record(
            actor_id,
            Some(workflow.project_id),
            "workflow.run",
            Some(id.clone()),
            true,
            workflow_id.to_string(),
        );
        Ok(id)
    }

    pub fn lease_secret(
        &mut self,
        actor_id: &Id,
        project_id: &Id,
        purpose: &str,
    ) -> PlatformResult<Id> {
        self.require(actor_id, &Capability::SecretUse(project_id.clone()))?;
        let lease = SecretLease {
            id: Id::generated("secret_lease"),
            project_id: project_id.clone(),
            actor_id: actor_id.clone(),
            purpose: purpose.to_string(),
            active: true,
        };
        let id = lease.id.clone();
        self.secret_leases.insert(id.clone(), lease);
        self.record(
            actor_id,
            Some(project_id.clone()),
            "secret.lease",
            Some(id.clone()),
            true,
            purpose.to_string(),
        );
        Ok(id)
    }

    pub fn revoke_secret_lease(&mut self, actor_id: &Id, lease_id: &Id) -> PlatformResult<()> {
        let project_id = self
            .secret_leases
            .get(lease_id)
            .ok_or_else(|| PlatformError::NotFound {
                kind: "secret_lease",
                id: lease_id.clone(),
            })?
            .project_id
            .clone();
        self.require(actor_id, &Capability::SecretUse(project_id.clone()))?;
        self.secret_leases
            .get_mut(lease_id)
            .expect("checked")
            .active = false;
        self.record(
            actor_id,
            Some(project_id),
            "secret.revoke",
            Some(lease_id.clone()),
            true,
            String::new(),
        );
        Ok(())
    }

    pub fn start_agent_session(
        &mut self,
        actor_id: &Id,
        agent_id: &Id,
        project_id: &Id,
        room: &str,
        endpoint: &str,
        allowed_context: BTreeSet<Id>,
    ) -> PlatformResult<Id> {
        self.require(actor_id, &Capability::AgentAct(project_id.clone()))?;
        self.require(agent_id, &Capability::AgentAct(project_id.clone()))?;
        if endpoint.trim().is_empty() || endpoint.contains("public-unapproved") {
            return Err(PlatformError::PolicyDenied {
                gate: "ai.endpoint_allowlist".into(),
                reason: "endpoint is not approved".into(),
            });
        }
        let session = AgentSession {
            id: Id::generated("agent_session"),
            project_id: project_id.clone(),
            agent_id: agent_id.clone(),
            room: room.to_string(),
            allowed_context,
            endpoint: endpoint.to_string(),
            outputs: Vec::new(),
        };
        let id = session.id.clone();
        self.agent_sessions.insert(id.clone(), session);
        self.record(
            actor_id,
            Some(project_id.clone()),
            "agent.session_start",
            Some(id.clone()),
            true,
            endpoint.to_string(),
        );
        Ok(id)
    }

    pub fn record_agent_output(
        &mut self,
        actor_id: &Id,
        session_id: &Id,
        output: AgentOutputKind,
    ) -> PlatformResult<()> {
        let project_id = self
            .agent_sessions
            .get(session_id)
            .ok_or_else(|| PlatformError::NotFound {
                kind: "agent_session",
                id: session_id.clone(),
            })?
            .project_id
            .clone();
        self.require(actor_id, &Capability::AgentAct(project_id.clone()))?;
        self.agent_sessions
            .get_mut(session_id)
            .expect("checked")
            .outputs
            .push(output.clone());
        self.record(
            actor_id,
            Some(project_id),
            "agent.output",
            Some(session_id.clone()),
            true,
            format!("{output:?}"),
        );
        Ok(())
    }

    pub fn upsert_docs_page(
        &mut self,
        actor_id: &Id,
        project_id: &Id,
        slug: &str,
        title: &str,
        body: &str,
    ) -> PlatformResult<Id> {
        self.require(actor_id, &Capability::DocsAuthor(project_id.clone()))?;
        let existing = self
            .docs_pages
            .values()
            .find(|p| &p.project_id == project_id && p.slug == slug)
            .map(|p| p.id.clone());
        let page_id = existing.unwrap_or_else(|| Id::generated("docs_page"));
        let revision = DocsRevision {
            id: Id::generated("docs_revision"),
            page_id: page_id.clone(),
            author_id: actor_id.clone(),
            body: body.to_string(),
            signature: sign(actor_id, body),
        };
        let revision_id = revision.id.clone();
        self.docs_revisions.insert(revision_id.clone(), revision);
        self.docs_pages
            .entry(page_id.clone())
            .and_modify(|page| {
                page.title = title.to_string();
                page.body = body.to_string();
                page.revisions.push(revision_id.clone());
            })
            .or_insert_with(|| DocsPage {
                id: page_id.clone(),
                project_id: project_id.clone(),
                slug: slug.to_string(),
                title: title.to_string(),
                body: body.to_string(),
                revisions: vec![revision_id.clone()],
                visibility: Visibility::Project,
            });
        self.record(
            actor_id,
            Some(project_id.clone()),
            "docs.upsert_page",
            Some(page_id.clone()),
            true,
            slug.to_string(),
        );
        Ok(page_id)
    }

    pub fn publish_docs_snapshot(
        &mut self,
        actor_id: &Id,
        project_id: &Id,
        page_ids: Vec<Id>,
    ) -> PlatformResult<Id> {
        self.require(actor_id, &Capability::DocsPublish(project_id.clone()))?;
        for page_id in &page_ids {
            let page = self
                .docs_pages
                .get(page_id)
                .ok_or_else(|| PlatformError::NotFound {
                    kind: "docs_page",
                    id: page_id.clone(),
                })?;
            if &page.project_id != project_id {
                return Err(PlatformError::Validation(
                    "docs page belongs to a different project".into(),
                ));
            }
        }
        let digest = content_digest(format!("{project_id:?}{page_ids:?}").as_bytes());
        let snapshot = DocsSnapshot {
            id: Id::generated("docs_snapshot"),
            project_id: project_id.clone(),
            page_ids,
            digest,
            signed_by: actor_id.clone(),
        };
        let id = snapshot.id.clone();
        self.docs_snapshots.insert(id.clone(), snapshot);
        self.record(
            actor_id,
            Some(project_id.clone()),
            "docs.publish_snapshot",
            Some(id.clone()),
            true,
            String::new(),
        );
        Ok(id)
    }

    pub fn create_governance_proposal(
        &mut self,
        actor_id: &Id,
        project_id: &Id,
        title: &str,
        action: SensitiveAction,
    ) -> PlatformResult<Id> {
        self.require(actor_id, &Capability::GovernanceVote(project_id.clone()))?;
        let proposal = GovernanceProposal {
            id: Id::generated("proposal"),
            project_id: project_id.clone(),
            title: title.to_string(),
            action,
            approvals: BTreeSet::new(),
            rejected: false,
        };
        let id = proposal.id.clone();
        self.governance.insert(id.clone(), proposal);
        self.record(
            actor_id,
            Some(project_id.clone()),
            "governance.propose",
            Some(id.clone()),
            true,
            title.to_string(),
        );
        Ok(id)
    }

    pub fn approve_governance(&mut self, actor_id: &Id, proposal_id: &Id) -> PlatformResult<()> {
        let project_id = self
            .governance
            .get(proposal_id)
            .ok_or_else(|| PlatformError::NotFound {
                kind: "proposal",
                id: proposal_id.clone(),
            })?
            .project_id
            .clone();
        self.require(actor_id, &Capability::GovernanceVote(project_id.clone()))?;
        self.governance
            .get_mut(proposal_id)
            .expect("checked")
            .approvals
            .insert(actor_id.clone());
        self.record(
            actor_id,
            Some(project_id),
            "governance.approve",
            Some(proposal_id.clone()),
            true,
            String::new(),
        );
        Ok(())
    }

    pub fn sensitive_action_allowed(&self, project_id: &Id, action: &SensitiveAction) -> bool {
        self.governance.values().any(|p| {
            &p.project_id == project_id
                && &p.action == action
                && !p.rejected
                && !p.approvals.is_empty()
        })
    }

    pub fn publish_package(
        &mut self,
        actor_id: &Id,
        project_id: &Id,
        name: &str,
        version: &str,
        snapshot_id: &Id,
        sbom: &[u8],
    ) -> PlatformResult<Id> {
        self.require(actor_id, &Capability::PackagePublish(project_id.clone()))?;
        let snapshot = self
            .snapshots
            .get(snapshot_id)
            .ok_or_else(|| PlatformError::NotFound {
                kind: "snapshot",
                id: snapshot_id.clone(),
            })?;
        if &snapshot.project_id != project_id {
            return Err(PlatformError::Validation(
                "snapshot belongs to a different project".into(),
            ));
        }
        let action = SensitiveAction::PackagePublish(format!("{name}@{version}"));
        if !self.sensitive_action_allowed(project_id, &action) {
            return Err(PlatformError::PolicyDenied {
                gate: "governance.package_publish".into(),
                reason: "missing approved proposal".into(),
            });
        }
        let sbom_digest = content_digest(sbom);
        let release = PackageRelease {
            id: Id::generated("package"),
            project_id: project_id.clone(),
            name: name.to_string(),
            version: version.to_string(),
            snapshot_id: snapshot_id.clone(),
            sbom_digest: sbom_digest.clone(),
            provenance_signature: sign(actor_id, &sbom_digest),
            yanked: false,
        };
        let id = release.id.clone();
        self.packages.insert(id.clone(), release);
        self.record(
            actor_id,
            Some(project_id.clone()),
            "package.publish",
            Some(id.clone()),
            true,
            format!("{name}@{version}"),
        );
        Ok(id)
    }

    pub fn create_marketplace_listing(
        &mut self,
        actor_id: &Id,
        name: &str,
        kind: ListingKind,
        trust_tier: TrustTier,
    ) -> PlatformResult<Id> {
        self.require(actor_id, &Capability::MarketplaceManage)?;
        let listing = MarketplaceListing {
            id: Id::generated("listing"),
            vendor_id: actor_id.clone(),
            name: name.to_string(),
            kind,
            verified: trust_tier >= TrustTier::Verified,
            capacity_trust_tier: trust_tier,
        };
        let id = listing.id.clone();
        self.marketplace.insert(id.clone(), listing);
        self.record(
            actor_id,
            None,
            "marketplace.list",
            Some(id.clone()),
            true,
            name.to_string(),
        );
        Ok(id)
    }

    pub fn moderate(
        &mut self,
        actor_id: &Id,
        project_id: &Id,
        target: &Id,
        reason: &str,
        public_summary: &str,
    ) -> PlatformResult<Id> {
        self.require(actor_id, &Capability::Moderate(project_id.clone()))?;
        let action = ModerationAction {
            id: Id::generated("moderation"),
            project_id: project_id.clone(),
            moderator_id: actor_id.clone(),
            target: target.clone(),
            reason: reason.to_string(),
            public_summary: public_summary.to_string(),
        };
        let id = action.id.clone();
        self.moderation.insert(id.clone(), action);
        self.record(
            actor_id,
            Some(project_id.clone()),
            "moderation.action",
            Some(id.clone()),
            true,
            public_summary.to_string(),
        );
        Ok(id)
    }

    pub fn publish_federation_pointer(
        &mut self,
        actor_id: &Id,
        project_id: &Id,
        target: &Id,
        endpoint_hint: &str,
        visibility: Visibility,
    ) -> PlatformResult<Id> {
        self.require(actor_id, &Capability::FederationPublish(project_id.clone()))?;
        if matches!(
            visibility,
            Visibility::PrivateNode | Visibility::EnterpriseMesh
        ) && endpoint_hint.contains("public")
        {
            return Err(PlatformError::PolicyDenied {
                gate: "federation.private_payload_boundary".into(),
                reason: "private records cannot use public endpoint hints".into(),
            });
        }
        let pointer = FederationPointer {
            id: Id::generated("fedptr"),
            project_id: project_id.clone(),
            target: target.clone(),
            endpoint_hint: endpoint_hint.to_string(),
            visibility,
            signature: sign(actor_id, endpoint_hint),
        };
        let id = pointer.id.clone();
        self.federation.insert(id.clone(), pointer);
        self.record(
            actor_id,
            Some(project_id.clone()),
            "federation.pointer",
            Some(id.clone()),
            true,
            endpoint_hint.to_string(),
        );
        Ok(id)
    }

    pub fn search_public_projects(&self, query: &str) -> Vec<&Project> {
        let q = query.to_lowercase();
        self.projects
            .values()
            .filter(|p| {
                p.visibility == Visibility::Public
                    && (p.name.to_lowercase().contains(&q)
                        || p.slug.to_lowercase().contains(&q)
                        || p.tags.iter().any(|tag| tag.to_lowercase().contains(&q)))
            })
            .collect()
    }

    pub fn drain_inbox(&mut self, recipient_id: &Id) -> Vec<Notification> {
        let mut drained = Vec::new();
        let mut keep = VecDeque::new();
        while let Some(id) = self.inbox_queue.pop_front() {
            match self.notifications.get_mut(&id) {
                Some(notification) if &notification.recipient_id == recipient_id => {
                    notification.read = true;
                    drained.push(notification.clone());
                }
                Some(_) => keep.push_back(id),
                None => {}
            }
        }
        self.inbox_queue = keep;
        drained
    }

    pub fn notification_count(&self, recipient_id: &Id) -> usize {
        self.notifications
            .values()
            .filter(|n| &n.recipient_id == recipient_id && !n.read)
            .count()
    }

    fn require(&self, actor_id: &Id, capability: &Capability) -> PlatformResult<()> {
        let actor = self.actor(actor_id)?;
        if actor.suspended || !actor.capabilities.contains(capability) {
            return Err(PlatformError::PermissionDenied {
                actor: actor_id.clone(),
                capability: capability.clone(),
            });
        }
        Ok(())
    }

    fn notify(
        &mut self,
        recipient_id: &Id,
        project_id: Option<Id>,
        kind: NotificationKind,
        title: &str,
    ) -> PlatformResult<Id> {
        self.actor(recipient_id)?;
        let notification = Notification {
            id: Id::generated("notification"),
            recipient_id: recipient_id.clone(),
            project_id,
            kind,
            title: title.to_string(),
            read: false,
        };
        let id = notification.id.clone();
        self.notifications.insert(id.clone(), notification);
        self.inbox_queue.push_back(id.clone());
        Ok(id)
    }

    fn record(
        &mut self,
        actor_id: &Id,
        project_id: Option<Id>,
        action: &str,
        target: Option<Id>,
        allowed: bool,
        reason: String,
    ) {
        self.audit.push(AuditEvent {
            id: Id::generated("audit"),
            actor_id: actor_id.clone(),
            project_id,
            action: action.to_string(),
            target,
            allowed,
            reason,
        });
    }

    fn actor(&self, id: &Id) -> PlatformResult<&Actor> {
        self.actors.get(id).ok_or_else(|| PlatformError::NotFound {
            kind: "actor",
            id: id.clone(),
        })
    }

    fn actor_mut(&mut self, id: &Id) -> PlatformResult<&mut Actor> {
        self.actors
            .get_mut(id)
            .ok_or_else(|| PlatformError::NotFound {
                kind: "actor",
                id: id.clone(),
            })
    }

    fn change(&self, id: &Id) -> PlatformResult<&Change> {
        self.changes.get(id).ok_or_else(|| PlatformError::NotFound {
            kind: "change",
            id: id.clone(),
        })
    }

    fn patch_stack(&self, id: &Id) -> PlatformResult<&PatchStack> {
        self.patch_stacks
            .get(id)
            .ok_or_else(|| PlatformError::NotFound {
                kind: "patch_stack",
                id: id.clone(),
            })
    }

    fn patch_stack_mut(&mut self, id: &Id) -> PlatformResult<&mut PatchStack> {
        self.patch_stacks
            .get_mut(id)
            .ok_or_else(|| PlatformError::NotFound {
                kind: "patch_stack",
                id: id.clone(),
            })
    }

    fn task(&self, id: &Id) -> PlatformResult<&TaskCard> {
        self.tasks.get(id).ok_or_else(|| PlatformError::NotFound {
            kind: "task",
            id: id.clone(),
        })
    }

    fn task_mut(&mut self, id: &Id) -> PlatformResult<&mut TaskCard> {
        self.tasks
            .get_mut(id)
            .ok_or_else(|| PlatformError::NotFound {
                kind: "task",
                id: id.clone(),
            })
    }

    fn workflow(&self, id: &Id) -> PlatformResult<&WorkflowSpec> {
        self.workflows
            .get(id)
            .ok_or_else(|| PlatformError::NotFound {
                kind: "workflow",
                id: id.clone(),
            })
    }
}

/// Creates a deterministic non-cryptographic content digest for the prototype core.
/// Storage adapters can replace this with a cryptographic hash without changing service APIs.
pub fn content_digest(bytes: &[u8]) -> String {
    let mut a: u64 = 0xcbf29ce484222325;
    let mut b: u64 = 0x100000001b3;
    for byte in bytes {
        a ^= u64::from(*byte);
        a = a.wrapping_mul(0x100000001b3);
        b = b.rotate_left(5) ^ a;
    }
    format!("fdn:{a:016x}{b:016x}:{}", bytes.len())
}

/// Deterministic placeholder signature for local verification and tests.
pub fn sign(actor_id: &Id, payload: &str) -> String {
    content_digest(format!("signed-by:{actor_id}:{payload}").as_bytes())
}

#[cfg(test)]
mod tests {
    use super::*;

    fn platform_with_admin() -> (Platform, Id) {
        let mut platform = Platform::new();
        let mut admin = Actor::new("admin.example", ActorKind::Human);
        admin.grant(Capability::IdentityAdmin);
        admin.grant(Capability::ProjectCreate);
        admin.grant(Capability::MarketplaceManage);
        let admin_id = admin.id.clone();
        platform.add_actor(admin).unwrap();
        (platform, admin_id)
    }

    #[test]
    fn patch_stack_snapshot_and_notifications_work() {
        let (mut platform, admin_id) = platform_with_admin();
        let project_id = platform.create_project(&admin_id, "core", "Core").unwrap();
        let digest = platform.store_blob("hello", "text/plain");
        let change_id = platform
            .create_change(
                &admin_id,
                &project_id,
                ChangeInput::new("README.md", ChangeKind::AddFile, "add readme")
                    .with_content_digest(digest),
            )
            .unwrap();
        let stack_id = platform
            .create_patch_stack(&admin_id, &project_id, "Readme", vec![change_id])
            .unwrap();
        platform
            .review_patch_stack(&admin_id, &stack_id, true)
            .unwrap();
        let snapshot_id = platform
            .sign_snapshot(&admin_id, &project_id, vec![stack_id])
            .unwrap();
        assert!(platform.snapshots.contains_key(&snapshot_id));
        assert_eq!(platform.drain_inbox(&admin_id).len(), 1);
    }

    #[test]
    fn package_publish_requires_governance() {
        let (mut platform, admin_id) = platform_with_admin();
        let project_id = platform
            .create_project(&admin_id, "pkg", "Package")
            .unwrap();
        let digest = platform.store_blob("lib", "text/plain");
        let change_id = platform
            .create_change(
                &admin_id,
                &project_id,
                ChangeInput::new("src/lib.rs", ChangeKind::AddFile, "add lib")
                    .with_content_digest(digest),
            )
            .unwrap();
        let stack_id = platform
            .create_patch_stack(&admin_id, &project_id, "Lib", vec![change_id])
            .unwrap();
        platform
            .review_patch_stack(&admin_id, &stack_id, true)
            .unwrap();
        let snapshot_id = platform
            .sign_snapshot(&admin_id, &project_id, vec![stack_id])
            .unwrap();
        assert!(matches!(
            platform.publish_package(
                &admin_id,
                &project_id,
                "pkg",
                "0.1.0",
                &snapshot_id,
                b"sbom"
            ),
            Err(PlatformError::PolicyDenied { .. })
        ));
        let proposal_id = platform
            .create_governance_proposal(
                &admin_id,
                &project_id,
                "Publish pkg",
                SensitiveAction::PackagePublish("pkg@0.1.0".into()),
            )
            .unwrap();
        platform
            .approve_governance(&admin_id, &proposal_id)
            .unwrap();
        assert!(platform
            .publish_package(
                &admin_id,
                &project_id,
                "pkg",
                "0.1.0",
                &snapshot_id,
                b"sbom"
            )
            .is_ok());
    }

    #[test]
    fn private_federation_boundaries_are_enforced() {
        let (mut platform, admin_id) = platform_with_admin();
        let project_id = platform
            .create_project(&admin_id, "private", "Private")
            .unwrap();
        let page_id = platform
            .upsert_docs_page(&admin_id, &project_id, "runbook", "Runbook", "secret")
            .unwrap();
        let denied = platform.publish_federation_pointer(
            &admin_id,
            &project_id,
            &page_id,
            "https://public.example/doc",
            Visibility::PrivateNode,
        );
        assert!(matches!(denied, Err(PlatformError::PolicyDenied { .. })));
        assert!(platform
            .publish_federation_pointer(
                &admin_id,
                &project_id,
                &page_id,
                "mesh://node/doc",
                Visibility::PrivateNode
            )
            .is_ok());
    }
}
