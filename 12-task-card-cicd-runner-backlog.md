# V1 Task-Card Driven CI/CD And Runner Backlog

## Summary

The V1 CI/CD layer is task-card driven but execution-safe: project rooms and task cards coordinate work, while signed versioned workflow specs in project history define what actually runs. CI/CD must understand native patch stacks, repo appliances, runner service identities, signed release snapshots, native packages, enterprise data boundaries, trust-tiered marketplace capacity, supply-chain gates, project governance approvals, and policy-gated deployment.

V1 includes real CI plus full CD core for generic commands, SSH/bare-metal, containers, and Kubernetes. It does not try to ship a full suite of first-party cloud-provider deployment adapters. Production deploys require policy approval by default.

## Backlog

| Priority | Feature | User Value | Acceptance Criteria |
| --- | --- | --- | --- |
| P0 | Task-Card Driven Runs | CI/CD feels native to project collaboration | Task cards can create, approve, pause, retry, cancel, and discuss workflow runs |
| P0 | Versioned Workflow Specs | Workflows stay auditable and repeatable | Task cards control runs, but execution uses signed repo-versioned workflow specs |
| P0 | Patch-Stack CI | Native VCS gets first-class checks | CI runs per patch, whole stack, and maintainer snapshot; failures identify the patch that introduced them |
| P0 | Permissioned Command Steps | Projects can run real builds without unsafe ambient access | Steps declare permissions for commands, secrets, network, artifacts, cache, deploys, and marketplace capacity |
| P0 | Runner Isolation | Untrusted workloads are contained | Hosted, marketplace, and untrusted jobs use microVM-style isolation; trusted self-hosted/repo-local jobs may use container/process isolation by policy |
| P0 | Runner Service Identity | Jobs run as accountable non-human actors | Runners, workflow actors, and deployment executors use service identities, signing keys, runner leases, capability grants, and audit events |
| P0 | Scoped Secret Leases | Secrets do not leak across jobs or trust tiers | Secrets are short-lived leases scoped to workflow, patch/stack, environment, runner trust tier, and approval state |
| P0 | Full CD Core | V1 can deploy real projects | Generic command deploys, SSH/bare-metal, containers, and Kubernetes deploys support approvals, deploy records, and rollback proposals |
| P0 | Policy And Task Consensus | Production changes are explicit | Environments require policy gates, required reviewers, optional room/task consensus, and signed final approver records |
| P0 | Artifacts And Logs | Builds are inspectable | Runs produce logs, artifacts, cache records, retention metadata, and links to patch stacks/releases |
| P0 | Attestations And Releases | Releases are verifiable | Release pipelines produce signed release snapshots, artifacts, SBOM, provenance, and build attestations |
| P0 | Trust-Tiered Capacity | Marketplace compute/storage is useful but bounded | Capacity offers are allowed by workload class and trust tier; enterprise-private use requires private catalog approval |
| P1 | Supply-Chain Gates | Package, release, deploy, and install risk is explicit | Patch-stack CI, package publish, release snapshots, deployments, and marketplace installs evaluate signatures, SBOMs, provenance, advisories, vulnerability findings, licenses, and boundary policy |
| P1 | Governance Gates | Protected delivery follows project authority | Releases, package publishes, deployments, marketplace installs, bounty/fund actions, and rollback exceptions can require governance decision records and sensitive action approvals |
| P1 | Docs Build And Publish Steps | Release docs stay tied to delivery | Workflows can validate docs, generate API/package docs, detect broken links, publish docs snapshots, and attach docs to releases/packages |
| P1 | Agent CI Diagnosis | Agents help without taking control | Agents can summarize failures, cite logs/files, propose fixes or rollback tasks, and cannot deploy without approval |
| P1 | Runner Fleet Views | Operators can manage capacity | Admins see runner health, queue depth, usage, billing, trust tier, failure rate, policy blocks, alerts, incidents, SLOs, autoscaling, and placement decisions |
| P1 | Deployment Timeline | Teams understand operational history | Project spaces show deploy history, approvals, artifacts, incidents, rollbacks, and linked task cards |
| P1 | Workflow Attention Routing | CI/CD failures and approvals reach the right actors | CI failures, deploy approvals, secret/policy blocks, runner outages, rollback proposals, and release pipeline events create metadata-minimal in-app notifications |

## Platform Objects

V1 platform model additions:

- `WorkflowSpec`: signed versioned workflow definition stored in the project graph and editable through task cards, web, and CLI.
- `WorkflowRun`: execution instance linked to task card, patch, stack, snapshot, release, actor, and policy.
- `WorkflowStep`: permissioned command step with declared secrets, network, cache, artifact, and deploy scopes.
- `Runner`: hosted, self-hosted, marketplace, air-gapped, or repo-appliance-local executor.
- `RunnerIdentity` and `ServiceIdentity`: non-human identity records for runners, workflow automation, and deployment executors.
- `RunnerLease`: scoped runner allocation with trust tier, isolation mode, workload class, expiry, entitlement, install grant, usage meter, and billing metadata.
- `SecretLease`: short-lived secret grant scoped to workflow, runner, environment, and approval state.
- `Environment`: deploy target with policy, required reviewers, consensus settings, secrets, and region/custody constraints.
- `DeploymentRecord`: signed deploy event with actor, workflow, environment, artifacts, approvals, logs, and rollback state.
- `RollbackProposal`: proposed rollback attached to task card and deployment record.
- `BuildArtifact`: build output tied to workflow, patch stack, snapshot, release, and retention policy.
- `WorkflowLog`: log stream or retained log segment with visibility, retention, and citation metadata.
- `CacheRecord`: cache object scoped by repo, workflow, runner trust tier, and policy.
- `BuildAttestation`: signed build provenance record for workflow, runner, inputs, outputs, and environment.
- `ReleaseProvenance`: release-level provenance linking accepted patch stacks, workflow runs, artifacts, SBOM, attestations, and release snapshot.
- `RunnerHealthEvent`: signed runner health, queue, capacity, failure, billing, or policy-block event.
- `PackageVersion`, `PackageArtifact`, `PackageDigest`, and `PackagePublishPolicy`: package output and publish-control records generated by workflow and release pipelines.
- `ContainerImage` and `ImageLayer`: platform-produced container artifact records with digests, SBOMs, scan metadata, signatures, and retention state.
- `SbomDocument`, `ArtifactSignature`, `SupplyChainAttestation`, `BuildProvenance`, and `PolicyGateResult`: supply-chain evidence records produced or verified during workflow execution.
- `VulnerabilityFinding`, `SecurityException`, `LicenseMetadata`, `LicensePolicy`, `ComplianceReview`, and `SupplyChainGate`: security and compliance objects that can block CI, publish, release, deploy, or marketplace install flows.
- `Entitlement`: marketplace right to use a runner or capacity offer for a project, org, environment, or private catalog.
- `InstallGrant`: scoped installation/usage grant for marketplace runner or capacity access.
- `UsageRecord`: signed metering event for runner minutes, CPU/GPU/storage capacity, artifacts, cache, logs, and related billing units.
- `AlertEvent`: runner or workflow alert linked to queue depth, failure rate, policy block, resource pressure, or incident.
- `Incident`: reliability case for runner outage, failed workflow queue, capacity exhaustion, artifact/log degradation, or marketplace runner failure.
- `AutoscalePolicy`: policy for scaling runner capacity by queue, trust tier, workload class, region, custody, and cost.
- `PlacementDecision`: signed runner/capacity placement, drain, move, or rejection decision.
- `GovernanceApproval`, `DecisionRecord`, and `SensitiveActionGate`: project governance records used when protected workflow, release, package publish, deployment, rollback, marketplace install, or bounty/fund action requires project approval.
- `NotificationSource`, `NotificationPointer`, `AttentionRoute`, `NotificationAction`, and `NotificationAuditEvent`: derived records for workflow failures, deploy approvals, policy blocks, runner outages, rollback proposals, and release pipeline events.
- `DocsSnapshot`, `ApiDocSource`, `DocsPublishRequest`, `DocsReview`, `DocsCitation`, and `DocsAuditEvent`: docs records produced or validated by workflow and release pipelines.

## Workflow And Deployment Model

V1 behavior:

- Task cards are the collaboration surface for workflow creation, approval, pause, retry, cancel, diagnosis, deployment, and rollback work.
- Execution always resolves to a signed `WorkflowSpec`; TOML is the default human-editable repo file format.
- Workflow specs are native project graph objects and can be reviewed through patch stacks.
- CI can run against one patch, a full patch stack, a maintainer snapshot, or a signed release snapshot.
- Workflow failures identify the patch, step, runner, secret lease, cache, or environment gate involved.
- Runner queues, failure rates, policy blocks, resource pressure, and marketplace capacity outages create alerts and incidents.
- CI failures, deploy approvals, policy blocks, runner outages, rollback proposals, and release pipeline events create in-app notifications linked to workflow, task-card, project, org, and node-operator inboxes.
- `WorkflowStep` objects run permissioned commands with declared access to secrets, network, artifacts, cache, deploy scopes, and marketplace capacity.
- Hosted, marketplace, and untrusted jobs use microVM-style isolation. Trusted self-hosted and repo-appliance-local jobs may use container or process isolation by policy.
- Marketplace runners and capacity offers require valid entitlement, install grant, trust tier, workload class, and private catalog approval where applicable.
- Runners and deployment executors require valid service identity, signing key state, runner lease, and capability grants before receiving jobs or secrets.
- `SecretLease` grants are short-lived and scoped to workflow, patch/stack, environment, runner trust tier, and approval state.
- Full CD core supports generic command deploys, SSH/bare-metal, containers, and Kubernetes.
- Environments require policy gates, required reviewers, optional room/task consensus, optional governance approval, and signed final approver records.
- Rollbacks are proposed through `RollbackProposal` task-card workflow before applying to protected environments.
- Agents can diagnose failed CI/CD runs with citations and create proposed fixes or rollback tasks, but cannot deploy without approval.
- Package and release workflows can produce native package versions, release artifacts, container images, SBOMs, signatures, provenance, and supply-chain attestations from signed release snapshots.
- Workflow steps can validate docs, detect broken links, generate API/package docs, publish docs snapshots, and attach docs citations to releases and packages.
- `SupplyChainGate` and `SensitiveActionGate` checks run before package publish, release snapshot creation, protected deployment, rollback exception, marketplace install, or bounty/fund action when policy requires them.
- Vulnerability findings, license issues, advisory drafts, remediation tasks, and release blockers create task cards, room/feed events, CI annotations, and patch-stack links.

## Rust Architecture Additions

Add first-party Rust crates or modules for:

- Workflow spec parsing, validation, signing, and graph storage.
- Task-card workflow orchestration.
- Patch-stack CI planning and failure attribution.
- Runner scheduler and runner lease management.
- Runner service identity and capability grant enforcement.
- MicroVM/container isolation integration.
- Secret lease broker.
- Artifact, log, and cache storage.
- Environment policy and deployment engine.
- Governance gate integration for protected releases, package publishes, deployments, marketplace installs, and rollback exceptions.
- Generic command, SSH/bare-metal, container, and Kubernetes deploy executors.
- Attestation, SBOM, and release provenance service.
- Native package publish and package publish-policy integration.
- Docs validation, API docs generation, broken-link findings, docs snapshot publishing, and release/package docs attachment integration.
- Container artifact metadata, scan metadata, and layer indexing.
- Supply-chain gate enforcement for CI, package publishing, releases, deployments, and marketplace installs.
- Vulnerability finding, advisory, remediation task, license policy, and compliance review integration.
- Marketplace capacity workload-class enforcement.
- Marketplace runner/capacity entitlement checks and signed usage metering.
- Runner fleet health, billing, usage, telemetry, alert, incident, SLO, autoscaling, and placement views.
- Workflow notification source adapters, attention routes, action links, digest grouping, and direct repo-appliance detail fetch.
- Agent CI diagnosis routing.

These crates must follow the stable Rust, no-polyglot, and no-default-unsafe policy.

## Acceptance Tests

- Create a task card, attach a signed workflow spec, and run CI against one patch, a patch stack, and a maintainer snapshot.
- Verify failed stack CI identifies the patch that introduced the failure.
- Run permissioned command steps and verify undeclared secrets, network, cache, artifact, and deploy access are blocked.
- Run hosted/marketplace jobs in microVM-style isolation and trusted self-hosted jobs under configured container/process isolation.
- Verify runner service identity, signing key, capability grant, and runner lease are required before a job receives secrets, artifacts, or deployment authority.
- Trigger a CI failure, deploy approval, policy block, runner outage, rollback proposal, and release pipeline event; verify notifications route to task owners, maintainers, environment approvers, node operators, and project/org inboxes.
- Issue scoped secret leases and verify expiry, runner trust-tier restrictions, environment scope, and audit events.
- Deploy through generic command, SSH/bare-metal, container, and Kubernetes targets with policy gates and task consensus.
- Require governance approval for a protected release, package publish, deployment, marketplace install, and rollback exception; verify missing approval fails closed.
- Produce signed release snapshot, artifacts, SBOM, provenance, and build attestations.
- Publish a native package, release artifact, and container image from a signed release snapshot; verify digest, signature, SBOM, provenance, attestation, and publish-policy records.
- Enforce supply-chain gates in patch-stack CI, package publishing, release snapshot creation, deployment, and marketplace install flows.
- Trigger vulnerability findings and license policy failures; verify task cards, room/feed events, CI annotations, release blockers, exceptions, and remediation links are created.
- Run docs validation, broken-link detection, API docs generation, docs snapshot publishing, and release/package docs attachment from a workflow; verify records link back to the task card, release, package, and audit trail.
- Use marketplace CPU/GPU/storage capacity by workload class and block workloads above the capacity trust tier.
- Verify marketplace runner/capacity use fails without valid entitlement, install grant, trust tier, or private catalog approval.
- Emit signed runner/capacity usage records and verify invoices, vendor statements, and payout inputs can reconcile from them.
- Verify enterprise-private workloads require private catalog approval.
- Have an agent diagnose a failed run with citations and create a proposed fix or rollback task without applying it.
- Trigger runner outage, failed workflow queue, marketplace capacity outage, and resource pressure; verify alerts, incidents, status, SLO impact, and task-card links.
- Autoscale and place runner workloads using queue depth, trust tier, workload class, region, custody, and cost constraints.

## Assumptions

- Workflow specs are native platform objects.
- TOML is the default human-editable repo file format because it is stable and Rust-friendly.
- Task cards are the main collaboration surface, but workflow execution always resolves to a signed versioned `WorkflowSpec`.
- Full CD in V1 means generic commands, SSH/bare-metal, containers, and Kubernetes, not a full suite of first-party cloud-provider adapters.
- Production deploys require policy approval; automatic production deploys are not the default.
- Marketplace capacity is temporary and trust-tiered; untrusted capacity cannot be canonical private storage or touch enterprise-private workloads.
- Native package and supply-chain support is V1 P1 scope; broad external ecosystem registry parity is out of scope.
- All first-party CI/CD, runner, deployment, and marketplace-capacity runtime code remains stable Rust.
