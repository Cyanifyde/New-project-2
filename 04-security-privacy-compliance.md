# Security, Privacy, And Compliance

## Security Goals

The platform must support public collaboration and regulated private work without collapsing both into the same trust model.

Primary goals:

- Keep private customer-node payloads outside official infrastructure unless the customer chose official hosting or explicit sharing.
- Make AI access scoped, auditable, and customer-controlled.
- Make collaborative AI sessions proposal-only, citation-required, and governed by room roles plus consensus.
- Make project authority explicit through charters, maintainer councils, signed decisions, sensitive action gates, and succession rules.
- Make identity, authentication, signing keys, service identities, and capability policy secure and auditable.
- Keep project docs, docs assets, API docs, and published knowledge sources visibility-safe and repo-appliance-first.
- Keep notifications metadata-minimal, pointer-based, visibility-checked, and abuse-resistant.
- Make federation safe enough for public social use and private enterprise meshes.
- Protect code, rooms, secrets, artifacts, runners, marketplace funds, and identity.
- Support regulated-enterprise requirements from V1.
- Keep the implementation memory-safe and auditable by standardizing first-party production code on stable Rust.

## Language Security Policy

Security-sensitive implementation must use stable Rust as the single production language.

Rules:

- No mixed-language production services in V1.
- No nightly-only Rust in production.
- No `unsafe` Rust by default.
- Any `unsafe` block, FFI boundary, custom allocator, cryptographic primitive, or hand-rolled parser requires security review before merge.
- Prefer audited libraries for cryptography, parsing, serialization, and protocol handling.
- Use fuzzing for native VCS object parsing, federation message parsing, encrypted relay envelopes, room/event ingestion, and marketplace permission manifests.
- Use property tests for signed object verification, change graph traversal, patch stack ordering, explicit rebase/update behavior, snapshot verification, fork provenance, policy gates, and permission checks.
- Keep dependency updates deliberate and reviewable; do not chase framework churn.

## Trust Boundaries

### Public Network

The public network contains public projects, profiles, project spaces, rooms, releases, bounties, agents, runners, and marketplace listings.

Threats:

- Spam and abuse.
- Malicious agents or bots.
- Shared LLM session prompt injection or proposal manipulation.
- Supply-chain attacks.
- Fake maintainers or impersonation.
- Malicious runners.
- Harassment and moderation failures.
- Voice/screen room privacy failures.
- Reputation gaming.
- Fraudulent bounties or payout abuse.
- Unauthorized releases, package publishes, domain changes, marketplace installs, moderation delegation, or maintainer role changes.
- Maintainer inactivity, capture, or succession disputes.
- Account takeover, stolen session, lost device, weak recovery, forged signing key, or token replay.
- Service identity abuse by an agent, repo app, runner, node controller, or marketplace tool.
- Capability grant escalation, stale grant use, or ambiguous permission denial.
- Private docs, docs assets, diagrams, API docs, runbooks, RFCs, or docs knowledge sources leak through public federation, discovery, AI citations, or notifications.
- Notification spam, stale actionable notifications, forged notification pointers, or private notification detail leakage.

Controls:

- Signed identities and project actions.
- Passkeys-first auth, scoped sessions/devices, recovery controls, step-up auth, CLI device auth, token expiry, and token revocation.
- Actor signing key rotation/revocation and capability policy enforcement.
- Layered moderation.
- Labelers and trust lists.
- Rate limits, room locks, timeouts, bans, appeals, and project rules.
- Marketplace verification.
- Package signatures, SBOMs, provenance, advisories, and supply-chain gates.
- Runner sandboxing and attestations.
- Maintainer controls.
- Project charters, maintainer councils, decision records, sensitive action gates, succession rules, and public governance summaries.
- Docs visibility policy, task-card review publishing, docs moderation/governance gates, docs tombstones, and repo-appliance-first private docs custody.
- Proof-of-work reputation, trust cards, and provenance indicators.
- Metadata-minimal notifications, watch/mute preferences, visibility checks, direct repo-appliance detail fetch, notification audit events, and abuse suppression.

### Hosted Private Tenants

Hosted private tenants use official infrastructure for private work.

Controls:

- Tenant isolation.
- Encryption at rest.
- Customer-managed key options.
- Region and residency settings.
- SSO, SCIM, RBAC/ABAC.
- Enterprise identity linking, group mapping, service identities, capability grants, and identity boundary events.
- Audit logs.
- Retention, export, and legal hold.
- AI processing controls.

### Customer-Owned Nodes

Customer-owned nodes should not depend on official servers for private payload handling.

Controls:

- Local storage and processing.
- Customer keys.
- Node encryption.
- Private relays or encrypted official relays.
- BYO LLM endpoints.
- Private app views.
- Enterprise-root policy.
- Local identity, session, service identity, and capability policy enforcement.
- Local docs, docs asset, docs knowledge source, and API docs custody.
- Local notification detail custody, inbox policy, and pointer-only cross-boundary routing.
- Offline or air-gapped operating modes.

### Repo Appliances

Each repo runs inside an isolated repo appliance process supervised by a node controller.

Controls:

- One constrained appliance process per repo.
- Explicit CPU, GPU, RAM, storage, bandwidth, process, and job budgets.
- Owner-controlled domain/subdomain binding.
- Signed endpoint hints for direct browser/CLI routing.
- Repo-local outage mode for web UI, VCS history, patch stacks, rooms, local search, releases, direct federation, and existing auth sessions.
- Official services limited to public pointer records and approved metadata unless the customer explicitly chooses hosted processing.
- Repo-local notification details served directly to authorized clients, with official services receiving only approved public notification pointers.
- Repo-local docs payloads, docs assets, diagrams, API docs, runbooks, RFCs, ADRs, and docs knowledge sources served directly to authorized clients.
- Lifecycle events for create, start, stop, delete, export, import, migration, update, quota breach, and health state.

### Deployment Custody Modes

V1 must make deployment custody explicit because private data handling differs by mode:

- **Hosted private:** Official infrastructure stores and processes private data inside the hosted tenant boundary.
- **Customer node:** Customer infrastructure stores and processes private data; official services receive no private payloads unless explicitly configured.
- **Private mesh:** Enterprise-approved nodes exchange private data only under root policy and allowlisted federation.
- **Marketplace node:** A third-party node operator can handle enterprise data only after private catalog approval and custody policy acceptance.
- **Air-gapped:** Node operates without public federation and imports updates through controlled channels.
- **Hybrid public/private:** Public project metadata can federate while private rooms, tasks, artifacts, and enterprise activity remain inside authorized boundaries.

Repo appliances inherit the custody mode of their node or hosted tenant. A repo appliance can publish public pointer records while keeping private VCS data, room payloads, artifacts, AI context, and secrets inside the approved boundary.

## Encryption Model

Private data should use layered protection:

- Payload encryption before relay transit.
- Node-side encryption at rest.
- Customer root keys as the top-level wrapping authority.
- Node keys governed by enterprise root policy.
- Customer-selected keys.
- Platform-provided wrapping keys where customers opt in.
- Separate treatment for repos, rooms, secrets, artifacts, packages, advisories, audit logs, backups, AI-context packages, and exports.

Important rule: encrypted relays may route payloads, but must not decrypt private payloads.

Where end-to-end encryption conflicts with required server-side functions such as search, CI, and AI, customers choose the approved processing boundary:

- Client-side only.
- Customer node.
- Customer-approved model endpoint.
- Official hosted processing for hosted tenants.

## Key Management

V1 must support:

- Actor signing keys for users, organizations, service identities, repo apps, runners, agents, node controllers, and marketplace tools.
- Public identity key rotation and revocation.
- Customer-managed keys.
- `CustomerRootKey` hierarchy for node, project, room, artifact, backup, AI-context, and export keys.
- `NodeKey` registration under enterprise root policy.
- Key rotation.
- Key revocation.
- Node key registration.
- Project signing keys.
- Actor signing keys.
- Backup key handling.
- Recovery policies.
- Audit events for key use and key changes.

Key decisions must be visible to admins:

- Which key protected this repo, room, artifact, or backup?
- Who rotated it?
- Which nodes can decrypt it?
- Which agents or runners accessed data protected by it?
- Which AI endpoint, package/advisory workflow, or export package received data protected by it?
- Which identity key, session, device, token, service identity, role, or capability grant authorized the operation?

## Identity, Auth, And Capability Security

Identity security requirements:

- Passkeys-first public authentication.
- Account recovery through recovery methods that do not weaken passkey security.
- Session and device inventory, revocation, suspicious-session handling, and lockout.
- Step-up authentication before sensitive actions such as key rotation, token creation, governance approvals, package publishing, deploys, marketplace installs, exports, and break-glass access.
- CLI device authorization with scoped `CliToken` records, token binding, expiry, and revocation.
- `IdentityKey` rotation and revocation for public identities, organizations, service identities, agents, repo apps, runners, nodes, and marketplace tools.
- `CapabilityGrant` records as the authoritative permission unit; roles are convenience mappings only.
- `PolicyDecision` records with allow/deny reason, actor, object, capability, expiry, delegation chain, and policy basis.
- Service identities for agents, bots, repo apps, runners, node controllers, and marketplace tools.
- `AuthAuditEvent`, `PermissionAuditEvent`, and `IdentityBoundaryEvent` records for login, token issue, key use, grant, revocation, SSO, SCIM, and cross-boundary access.

## AI Privacy

AI is a major product feature, but it is also a major data-boundary risk.

AI privacy requirements:

- BYO LLM endpoints.
- `AiEndpointPolicy` allowlists for approved model endpoints by org, project, room, task card, and data classification.
- Customer policy for allowed model providers.
- Node-local AI support.
- Explicit hosted AI enablement.
- Context scoping per agent.
- Mention-only room participation by default.
- Proposal-only outputs for group LLM sessions.
- Required citations for substantive answers.
- Curated project memory rather than raw room-history ingestion by default.
- Room-consensus approval before AI proposals become project artifacts.
- Source citation for answers.
- `DataBoundaryEvent` and audit logs for private context access.
- No training on private customer data unless explicitly contracted.
- Approval gates for writes, deploys, secret operations, exports, and payouts.

Agent logs must include:

- Agent identity.
- Installing user or organization.
- Room/project/repo scope.
- Task card and group LLM session identifiers when applicable.
- Context accessed.
- Citations returned.
- Model endpoint used.
- AI endpoint policy decision.
- Boundary ledger event identifiers.
- Tools invoked.
- Proposed and approved actions.

## Enterprise Controls

V1 regulated-enterprise controls:

- OIDC and SAML SSO.
- SCIM provisioning and deprovisioning.
- RBAC and ABAC.
- Enterprise root authority.
- Data boundary ledger.
- Searchable enterprise data map.
- Audit logging.
- Data retention.
- eDiscovery/export.
- Legal hold.
- Discovery matters and reviewer workflow.
- Break-glass grants with dual approval, scoped expiry, alerts, and full ledger logging.
- Data residency.
- Customer-managed keys.
- Customer root keys and node key hierarchy.
- Repo appliance lifecycle, resource budgets, endpoint hints, owner-domain bindings, and outage-mode capability.
- Backup and restore.
- Private mesh federation.
- Private marketplace catalogs and marketplace allowlists.
- AI endpoint allowlists.
- Runner allowlists.
- Compliance reporting.
- Boundary proof reports and trust evidence bundles.
- Policy simulation before rollout.

The system should produce evidence for common control areas:

- Access control.
- Change management.
- Incident response.
- Data protection.
- Vendor and marketplace risk.
- Logging and monitoring.
- Business continuity.
- Secure development lifecycle.

## Enterprise Trust And Boundary Proof

The enterprise trust model must provide evidence for where private data was stored, processed, relayed, exported, indexed, and sent for AI or runner work.

Required objects:

- `EnterpriseRoot`.
- `CustomerRootKey`.
- `NodeKey`.
- `DataBoundaryEvent`.
- `BoundaryLedger`.
- `DataMap`.
- `AiEndpointPolicy`.
- `RetentionPolicy`.
- `LegalHold`.
- `DiscoveryMatter`.
- `BreakGlassGrant`.
- `PrivateCatalog`.
- `EnterpriseGovernancePolicy`.
- `TrustEvidenceBundle`.

Boundary ledger requirements:

- Record storage, access, relay, export, AI, runner, federation, key, and marketplace events.
- Link events to actor identity, node, project, room, task card, artifact, runner, AI endpoint, key, policy, region, custody mode, and approval.
- Link governed private actions to proposal, decision, approval, approver, sensitive action gate, and enterprise governance policy where applicable.
- Be tamper-evident, exportable, retention-aware, and queryable by authorized administrators.
- Support signed checkpoints and evidence bundle exports.

eDiscovery requirements:

- Retention policies by org, project, room, task card, artifact, voice/screen recording, and AI session where applicable.
- Legal holds that override deletion.
- Discovery matters with custodians, matter holds, scoped search, reviewer workflow, export, and audit trail.
- Deletion exceptions that are visible in the data map and ledger.

Break-glass requirements:

- Dual approval before emergency access.
- Required reason capture and ticket/reference linkage.
- Narrow scope by user, project, room, node, artifact, time window, and permission.
- Alerts to security admins and affected owners where policy requires.
- Automatic expiry and post-access review.
- Complete `DataBoundaryEvent` and audit trail coverage.

## Project Governance And Authority

Governance controls protect project authority and sensitive actions from informal or captured decision making.

Required governance controls:

- `ProjectCharter` defines governance mode, maintainer council, sensitive actions, delegated authority, succession rules, and visibility.
- `MaintainerCouncil`, `MaintainerRole`, `RoleGrant`, and `DelegatedAuthority` records define who can approve project actions.
- `GovernanceProposal` and `DecisionRecord` records preserve RFC discussion links, objections, maintainer signatures, final decisions, and audit history.
- `SensitiveActionGate` blocks releases, package publishes, domain/owner changes, bounty/fund actions, marketplace installs, moderation delegation, and maintainer changes until required approvals exist.
- `SuccessionRule`, `InactivityWindow`, `BackupMaintainer`, `EmergencySteward`, `OwnershipTransfer`, `GovernanceDispute`, and `GovernanceAppeal` records make continuity and disputes explicit.
- `GovernanceSummaryRecord` can federate public summaries without leaking raw private discussion, security details, private disputes, or enterprise records.
- `EnterpriseGovernancePolicy` binds private project governance to enterprise root, retention, eDiscovery, legal hold, boundary ledger, and data map policy.

## Moderation And Abuse

Federated social software must assume abuse from V1.

Layered moderation authority:

- Project maintainers moderate project spaces and rooms.
- Node admins enforce local rules and federation policy.
- Users and organizations subscribe to labelers, blocklists, allowlists, and trust filters.
- Marketplace operators can suspend listings, runners, agents, bots, capacity offers, bounty participation, installs, or payouts.
- Enterprise roots can block nodes, actors, agents, and marketplace categories.
- Official services can delist public pointer records, suspend official-hosted accounts, and enforce marketplace policy, but they must not inspect customer-node private payloads unless explicitly shared as evidence.

Moderation objects:

- `ModerationCase`.
- `Report`.
- `ModerationEvidence`.
- `ModerationDecision`.
- `ModerationAction`.
- `Appeal`.
- `ProjectRule`.
- `NodePolicy`.
- `TrustLabel`.
- `LabelerSubscription`.
- `Blocklist`.
- `Allowlist`.
- `RateLimitRule`.
- `DefederationRecord`.
- `MarketplaceSafetyAction`.
- `ModerationAuditEvent`.

Required controls:

- Reports must support target type, selected evidence, severity, routing, status, reviewer assignment, decision, appeal link, and audit trail.
- Evidence from private rooms, enterprise meshes, private task cards, private bounties, and customer nodes must be selected and redacted before leaving that boundary.
- Every moderation action must record actor, scope, reason, expiry when temporary, evidence pointer, policy basis, appeal status, and signed audit event.
- Public labels, blocklists, allowlists, trust filters, node reputation, and defederation records can federate when visibility allows.
- Rate limits must cover users, nodes, rooms, agents, bounties, marketplace actions, and signup flows.
- Marketplace safety actions must cover listings, agents, bots, runners, node operators, capacity offers, payouts, bounties, and installs.
- Reputation abuse detection must flag bounty farming, review rings, sybil patterns, fake endorsements, marketplace manipulation, and low-quality moderation farming.
- Moderator workspaces and transparency reports must show aggregate operational evidence without exposing private content unnecessarily.

## Social Privacy And Reputation Abuse

Live project rooms add privacy and abuse risks beyond static discussions.

V1 controls:

- Room visibility must be explicit: public, project member, private node, enterprise mesh, or hosted private tenant.
- Voice and screen rooms need configurable recording, retention, export, and disablement policies.
- Enterprises must be able to disable voice/screen rooms entirely or restrict them by role, project, region, or node.
- Search indexes must enforce room visibility and deletion/moderation state.
- Discovery indexes must enforce project, room, task, bounty, marketplace, node, and enterprise visibility before indexing, embedding, ranking, exporting, or returning results.
- Official embedding pipelines must process public project knowledge only; private semantic search is disabled by default unless a private node configures an approved local or BYO embedding path.
- Search documents and embeddings must carry source version, visibility, deletion/moderation state, and app-view scope.
- Agent mentions must not grant ambient access to a room or repo.
- Shared LLM sessions must not grant broader access than the task card, room, project, and session policy allow.
- Unapproved prompts and raw room history must not become project memory by default.
- Room-consensus votes must be auditable and protected against duplicate or unauthorized voting.
- Project-first feeds must not leak private room names, private bounty details, private patch stacks, or enterprise activity to public app views.
- Notifications must be derived from canonical source objects and must not embed private room, repo, task, CI, governance, marketplace, or enterprise payloads in cross-node or official-service records.
- Opening a notification must fetch details directly from the authorized repo appliance, node, hosted tenant, private mesh, or enterprise app view after visibility is checked again.
- Notification preferences, mutes, blocklists, trust labels, rate limits, moderation state, and defederation records must suppress or demote abusive delivery.
- Proof-of-work reputation must be backed by signed source events and must resist spam, sybil, bounty-farming, and low-quality review farming.
- Trust cards must distinguish verified contribution events from social popularity and marketplace claims.

## Supply-Chain Security

V1 supply-chain controls:

- Signed VCS objects.
- Content-addressed changes, snapshots, release snapshots, and artifacts.
- Signed append-only VCS events for review, social, policy, sync, fork, release, and apply history.
- Maintainer-signed canonical snapshots.
- Portable fork provenance.
- Signed releases.
- Signed versioned workflow specs.
- Task-card workflow approvals and deployment consensus records.
- Build attestations.
- Artifact provenance.
- Release provenance.
- Native package registry for platform-native packages.
- Repo-appliance-first custody for native packages, release artifacts, container images, SBOMs, signatures, provenance, and advisories.
- Official package/advisory discovery as public metadata and signed pointers only unless hosted storage is explicitly chosen.
- Scoped runner leases.
- Scoped secret leases.
- Runner trust metadata.
- Secret scanning in workflows where possible.
- SPDX and CycloneDX SBOM generation, import, export, signing, retention, and dependency graph indexing.
- Dependency intelligence for native package dependencies plus imported SBOM components.
- Public federated advisories and private enterprise advisories that stay inside customer/root boundaries.
- Vulnerability findings routed into task cards, room/feed events, CI annotations, remediation tasks, bounties, patch stacks, and release blockers.
- Supply-chain gates for patch-stack CI, package publish, release snapshots, deployment, and marketplace installs.
- License metadata, obligations, notice generation, allow/deny policy, compliance reviews, exceptions, evidence bundles, and CI/release gates.
- Signature, provenance, attestation, digest, and transparency-log-style verification using open standards where practical.
- Marketplace verification.
- Agent and bot permission manifests.

CI and releases should be able to answer:

- Which patch stack produced this artifact?
- Which native package version, container image, or release artifact was published?
- Which runner built it?
- Which runner lease and isolation mode were used?
- Which environment and secrets were used?
- Which secret leases were issued and when did they expire?
- Which agent or human triggered it?
- Which approvals were required?
- Which attestations exist?
- Which SBOM, digest, signature, provenance, advisory, vulnerability finding, license review, exception, and supply-chain gate result applies?
- Which deployment or rollback record was produced?

## Threat Model

### High-Risk Threats

- Malicious node attempts to forge project history.
- Remote actor uses a forged, stale, revoked, or mismatched identity key.
- Account takeover uses a stolen session, stale CLI token, weak recovery path, or unrevoked device.
- Malicious fork attempts to misrepresent upstream provenance.
- Conflict/rebase operation hides prior review history.
- Unsigned or stale snapshot is treated as canonical.
- Relay attempts to read private payloads.
- Agent accesses code or chat outside its scope.
- Collaborative LLM session publishes a proposal without valid consensus.
- Project memory includes unapproved private or low-quality room content.
- Official embedding pipeline indexes private repo, room, task, bounty, package, advisory, CI/CD, marketplace, or enterprise content.
- Search results, research collections, or third-party discovery app views expose stale, deleted, hidden, moderated, defederated, or visibility-changed private content.
- Docs pages, docs snapshots, docs assets, API docs, diagrams, or docs knowledge sources remain searchable, citable, federated, or embedded after deletion, moderation, visibility change, retention expiry, or tombstone.
- Notification pointers expose private metadata, stale source data, deleted source data, moderated source data, or private endpoint details.
- Notification delivery becomes an abuse channel through mass mentions, forged urgency, repeated disputes, bot activity, or cross-node spam.
- Ranking is manipulated through spam, bounty farming, fake endorsements, review rings, marketplace manipulation, or raw popularity signals.
- Marketplace runner steals secrets.
- Workflow step accesses undeclared network, secret, cache, artifact, or deploy scope.
- Weak runner isolation allows cross-job or cross-tenant access.
- Long-lived secrets leak from CI/CD jobs.
- Deployment occurs without required environment policy or task consensus.
- Rollback proposal is bypassed for a protected environment.
- Build artifact or release provenance is forged or detached from its patch stack.
- Native package, release artifact, or container image is tampered with after publish.
- Official discovery or a mirror serves private package payloads instead of public metadata/pointers.
- Private advisory leaks to public federation or public discovery.
- SBOM, signature, provenance, attestation, or transparency-log record is forged, stale, or detached from the artifact.
- Vulnerability or license gate is bypassed before package publish, release, deployment, or marketplace install.
- Yanked, hidden, deleted, moderated, or retention-expired package/advisory records remain discoverable.
- Repo appliance breakout exposes another repo on the same node.
- Repo appliance resource abuse harms neighboring appliances.
- Forged endpoint hints redirect browser/CLI clients to malicious appliances.
- Official discovery outage makes users believe a repo is down even when the repo appliance is healthy.
- Detailed telemetry leaks private payloads, private metadata, room names, workflow secrets, or enterprise topology to official or third-party sinks.
- Automated remediation migrates, deletes, changes keys, changes federation, or crosses customer boundaries without approval.
- Backup or restore produces incomplete, stale, unencrypted, or unauthorized authoritative state.
- Untrusted marketplace capacity is treated as canonical private storage.
- Public bot or agent spreads spam or malware.
- Agent, repo app, runner, node controller, or marketplace tool exceeds its service identity capability grant.
- Compromised maintainer applies malicious patch stack.
- Maintainer council capture or unauthorized maintainer role change bypasses project charter.
- Sensitive action gate is bypassed for a release, package publish, domain change, bounty payout, marketplace install, moderation delegation, or ownership transfer.
- Succession or inactivity process transfers project authority to the wrong actor.
- Public governance summary leaks private discussions, private disputes, security details, or enterprise records.
- Enterprise admin misconfigures federation and leaks private metadata.
- Boundary ledger is incomplete or cannot prove custody after an incident.
- Enterprise SSO/SCIM lifecycle leaves stale identities, groups, memberships, or capability grants active.
- Customer root key or node key rotation breaks access or leaves stale decrypt capability.
- Break-glass access is abused or not reviewed.
- Private marketplace catalog approval is bypassed.
- Payment provider, escrow, payout, tax, or vendor verification workflow is bypassed.
- Usage-based marketplace payout is manipulated through forged or missing usage records.
- Repo app escapes the WASM sandbox or host API boundary.
- Repo app accesses undeclared repo, room, task, CI/CD, marketplace, secret, admin, or node data.
- Repo app full-UI control is granted to an ordinary public app or used for deceptive UI, credential capture, or policy bypass.
- Repo app webhook leaks private data to an unapproved endpoint.
- Repo app update changes permissions, UI scope, host APIs, or write behavior without review and approval.
- Hosted tenant isolation failure exposes private code.
- Bounty fraud or payout manipulation.

### Required Mitigations

- Signed and tamper-evident project objects.
- Passkeys-first authentication, secure recovery, session/device revocation, step-up auth, and suspicious-session handling.
- CLI device authorization with scoped tokens, token binding, expiry, and revocation.
- Identity key rotation and revocation checks before accepting signed actions.
- Service identity lifecycle, scoped capability grants, and install ownership checks for agents, repo apps, runners, node controllers, and marketplace tools.
- Capability policy decisions with explicit denial reasons, expiry, delegation chain, and signed audit events.
- SSO, SCIM, enterprise group mapping, and identity boundary event validation.
- Content-addressed object verification.
- Maintainer snapshot signature verification.
- Maintainer council, role grant, delegated authority, governance approval, and sensitive action gate verification.
- Signed decision records for releases, package publishing, domain authority, bounty/fund use, marketplace installs, moderation delegation, maintainer changes, and ownership transfer.
- Chartered succession, inactivity window, emergency steward, dispute, and appeal workflows.
- Public governance summary redaction and enterprise/root custody checks before federation or discovery indexing.
- Fork provenance verification.
- Explicit patch update/rebase audit records.
- Encrypted relay payloads.
- Least-privilege agent permissions.
- Citation enforcement for substantive AI outputs.
- Proposal-only enforcement for group LLM sessions.
- Consensus workflow audit trails.
- Curated project memory approval records.
- Visibility-safe discovery indexing and embedding policy enforcement.
- Official public embeddings limited to public project knowledge sources.
- `IndexDeletionRecord` propagation for deleted, hidden, moderated, expired, defederated, or visibility-changed indexed content.
- Docs visibility policy enforcement before docs publish, federation, indexing, embedding, AI citation, notification routing, export, or detail fetch.
- Repo-appliance-first docs custody with official services limited to public docs metadata and signed pointers unless hosted storage is explicitly chosen.
- Docs tombstone propagation for deleted, hidden, moderated, retention-expired, defederated, or visibility-changed docs pages, docs assets, API docs, and docs knowledge sources.
- Task-card review publishing, optional governance gates, docs moderation actions, and signed docs audit events for important docs changes.
- Trust/work ranking based on signed releases, accepted patch stacks, bounties, broadcasts, contribution calls, reputation, trust labels, freshness, and moderation state.
- Discovery app-view export rules, query rate limits, label/block/allow filters, and signed discovery audit events.
- Metadata-minimal notification pointers with redacted summaries, signed endpoint hints, and no embedded private payloads.
- Visibility checks before notification creation, routing, indexing, digesting, read-state sync, and detail fetch.
- Notification tombstone propagation for deleted, hidden, moderated, defederated, retention-expired, or visibility-changed source objects.
- Notification preferences, watch rules, mute rules, rate limits, blocklists, trust labels, moderation state, and defederation filtering.
- Signed notification audit events for create, route, read, dismiss, mute, escalation, and delivery failure.
- Runner sandboxing and secret scoping.
- MicroVM-style isolation for hosted, marketplace, and untrusted jobs.
- Container/process isolation only for trusted self-hosted and repo-appliance-local jobs where policy allows.
- Permissioned workflow steps with declared command, secret, network, cache, artifact, deploy, and marketplace-capacity scopes.
- Scoped short-lived secret leases.
- Signed workflow specs, workflow runs, deployment records, rollback proposals, build attestations, and release provenance.
- Native package digest, signature, SBOM, provenance, attestation, and publish-policy verification.
- Repo-appliance-first package custody with official services limited to public metadata/pointers unless hosted storage is explicitly chosen.
- Private advisory custody inside customer roots, private meshes, customer nodes, or authorized evidence exports.
- Supply-chain gates for patch-stack CI, package publish, release snapshots, deployments, and marketplace installs.
- License policy gates, notice generation, review exceptions, and compliance evidence exports.
- Package/advisory deletion, yank, retention, moderation, and visibility propagation to search/discovery and federation.
- Signed supply-chain audit events and package boundary ledger records for private package/advisory movements.
- Environment policy gates, required reviewers, and task/room consensus for protected deploys.
- Repo appliance process isolation and resource-budget enforcement.
- Signed endpoint hints and public pointer verification in browser/CLI clients.
- Owner-domain binding verification.
- Outage-mode tests for repo-local core.
- Telemetry policy enforcement, redaction, local-only default for private/enterprise nodes, approved sink validation, and no private payload leakage.
- Policy-gated remediation with automatic low-risk actions and approval-required high-risk migration, deletion, key, federation, and boundary changes.
- Signed update channels, canaries, rollback, compatibility checks, and air-gapped update import validation.
- Backup and restore integrity checks for repo graph, blobs, rooms, tasks, CI/CD records, marketplace records, audit logs, key metadata, and appliance config.
- SLO/error-budget, incident, status-page, and chaos-drill validation for node operations.
- Trust-tiered marketplace capacity policy.
- Marketplace review and suspension.
- Change graph, snapshot, and apply policies.
- Enterprise allowlists and policy previews.
- Boundary ledger validation and evidence bundle checks.
- Customer root key rotation and revocation tests.
- AI endpoint allowlist enforcement.
- Break-glass dual approval, expiry, alerting, and review.
- Private catalog enforcement for agents, runners, bots, node operators, and integrations.
- Fiat-only payment provider integration, escrow auditability, vendor verification, tax profile checks, entitlement validation, signed usage metering, payout reconciliation, and dispute holds.
- WASM repo app sandboxing, host API allowlists, manifest signatures, package signatures, compatibility checks, and resource budgets.
- Repo app capability grants, install policies, permission disclosure, app storage isolation, webhook endpoint validation, and policy-gated writes.
- Elevated `FullUiControlGrant` restricted to private/custom node apps or specially reviewed verified apps with explicit repo/node approval.
- Repo app update review, rollback, audit events, private catalog approval, and boundary ledger records for private/enterprise data access.
- Tenant isolation testing.
- Audit logs and anomaly detection.
- Approval gates for sensitive actions.
- Governance approval gates for project-defined sensitive actions.

## Compliance Roadmap

V1 should be designed to be SOC 2-ready and regulated-enterprise credible, even if formal certifications happen later.

24-month compliance work:

- Security policy and vulnerability disclosure.
- Internal access controls.
- Passkeys-first auth, account recovery, session/device, CLI token, service identity, signing key, and capability policy documentation.
- Change management.
- Audit logging and retention.
- Backup and restore testing.
- Incident response process.
- Data processing and subprocessors documentation.
- Region and residency controls.
- Customer key management documentation.
- Identity key rotation/revocation and enterprise identity lifecycle documentation.
- Data boundary ledger and enterprise data map documentation.
- eDiscovery matter, legal hold, and export documentation.
- Break-glass procedure and review evidence.
- Private marketplace catalog governance.
- Project governance, maintainer council, sensitive action gate, succession, ownership transfer, dispute, and appeal documentation.
- Repo app marketplace/private catalog governance, full-UI control review, and extension API compatibility policy.
- Native package custody, advisory, SBOM, provenance, signing, vulnerability, and license compliance documentation.
- Supply-chain gate and package retention/yank policy documentation.
- Project docs custody, docs visibility, docs publishing, docs knowledge source, API docs, and docs tombstone policy documentation.
- Inbox, notification routing, metadata-minimal pointer, notification retention, and enterprise notification policy documentation.
- Trust evidence bundle format and verification.
- AI data-use policy.
- Marketplace risk management.
- Penetration testing before V1 launch.

## Validation Tests

Security and privacy validation must include:

- Passkey registration, recovery, device/session revocation, lockout, and step-up authentication tests.
- CLI device authorization, scoped token issue, token binding, expiry, revocation, and node switching tests.
- Public identity handle, stable ID, verified link, signing key rotation, and signing key revocation tests.
- Organization, team, membership, project role, capability grant, policy decision, delegation, denial, and revocation tests.
- Service identity tests for agents, repo apps, runners, node controllers, and marketplace tools.
- Enterprise SSO/OIDC/SAML, SCIM user/group lifecycle, enterprise group mapping, and public/private identity link tests.
- Private customer-node payload does not route through official servers.
- Repo appliance direct routing keeps private payloads between browser/CLI, repo appliance, and approved relays.
- One repo appliance starts per repo creation and stops on repo deletion.
- Repo appliance resource budgets are enforced for CPU, GPU, RAM, storage, bandwidth, process count, and job count.
- Signed endpoint hints fail closed if tampered, expired, or mismatched with owner-domain binding.
- Official cloud outage leaves repo local core available through owner domain or cached endpoint hint.
- Node controller reports only public pointer metadata, version, and coarse health to official servers.
- Detailed telemetry can be configured local-only, official aggregation, or approved third-party sink while preserving redaction, custody, and policy.
- Policy-gated runbooks can restart, drain, throttle, retry backups, clean caches, and reschedule runners; migration, deletion, key, and federation actions require approval.
- Signed staged updates, canaries, rollbacks, and air-gapped update imports verify before activation.
- Local-first VCS sync preserves signatures and rejects tampered content-addressed objects.
- Explicit patch update/rebase records preserve old and new patch states.
- Maintainer-signed canonical snapshots verify correctly from another node.
- Portable forks preserve signed upstream provenance.
- Signed release snapshots include expected artifacts, changelog, attestations, SBOM, and accepted patch stack links.
- Native package, release artifact, and container image publishing from signed release snapshots verifies digest, signature, SBOM, provenance, and attestation records.
- Repo appliances serve package artifacts while official discovery stores only public package/advisory metadata and signed pointers unless hosted storage is explicitly enabled.
- SPDX and CycloneDX SBOM generation/import/export works, and dependency graph records include native dependencies plus imported components.
- Public advisories federate while private enterprise advisories stay inside customer/root boundaries.
- Vulnerability findings create task cards, room/feed events, CI annotations, remediation tasks, and patch-stack links.
- Supply-chain gates block patch-stack CI, package publishing, release snapshots, deployments, and marketplace installs when required policy inputs are missing or failing.
- License allow/deny policies, obligations, notices, compliance reviews, exceptions, and evidence bundle exports are enforced.
- Yanked packages, hidden advisories, deletion, retention expiry, and moderated package records update search/discovery and federation views.
- Encrypted relay cannot decrypt private payloads.
- Official embeddings process only public project knowledge sources; private repo, room, task, bounty, package, advisory, CI/CD, marketplace, and enterprise content is excluded by default.
- Project docs, docs snapshots, docs assets, API docs, diagrams, and docs knowledge sources enforce visibility before indexing, embedding, AI citation, federation, notification routing, or export.
- Docs deletion, hide, moderation, retention expiry, tombstone, and visibility-change events remove or demote search documents, embeddings, AI citations, notifications, and federated pointers.
- Private/enterprise docs follow retention, eDiscovery, legal hold, boundary ledger, and private app-view routing policy.
- Search document and embedding deletion/removal works for deleted, hidden, moderated, expired, defederated, and visibility-changed sources.
- Third-party discovery app views enforce the same visibility, label, blocklist, allowlist, rate-limit, and defederation rules as official app views.
- Trust/work ranking resists spam, bounty farming, review rings, fake endorsements, raw popularity manipulation, and marketplace manipulation.
- Unified inbox, project/org inbox, notification preferences, watch/mute rules, actionable notifications, priority, digest, read/dismiss, delivery failure, and notification audit events work without duplicating source truth.
- Federated notification pointers across three nodes embed no private content in public or official records.
- Notification detail fetch resolves signed endpoint hints and reads details directly from authorized repo appliances, private nodes, hosted tenants, private meshes, or enterprise app views.
- Notification visibility changes, source deletion, moderation, retention expiry, actor mute, node block, and defederation propagate to notification records.
- Enterprise notification policy controls retention, admin visibility, audit export, and private app-view routing.
- BYO LLM policy prevents unauthorized model use.
- Agent cannot read repos or rooms outside scope.
- Shared LLM session cannot access context outside task card, room, project, and policy scope.
- LLM proposals cannot publish or apply before room-consensus approval.
- Substantive LLM answers fail validation when required citations are missing.
- Curated project memory excludes unapproved room history.
- Agent cannot merge, deploy, rotate secrets, export data, or pay bounties without policy approval.
- Runner cannot access secrets outside job scope.
- Workflow steps cannot access undeclared secrets, network, cache, artifacts, deploy scopes, or marketplace capacity.
- Hosted, marketplace, and untrusted jobs run in microVM-style isolation.
- Trusted self-hosted and repo-appliance-local jobs obey configured container/process isolation policy.
- Secret leases expire and are scoped to workflow, patch/stack, environment, runner trust tier, and approval state.
- Protected environment deploys require policy gates, required reviewers, optional task/room consensus, and signed final approver records.
- Generic command, SSH/bare-metal, container, and Kubernetes deploys produce signed deployment records.
- Rollbacks for protected environments require rollback proposals unless break-glass policy explicitly applies.
- Workflow specs are signed, versioned project graph objects and can be reviewed through patch stacks.
- Enterprise root can block a node, actor, agent, runner, or marketplace listing.
- Moderation reports route to the narrowest valid authority and produce signed case, decision, appeal, and audit events.
- Private moderation evidence can be selected/redacted for escalation without leaking unselected private room, project, bounty, or task-card content.
- Trust labels, blocklists, allowlists, rate limits, and defederation records federate without exposing private evidence payloads.
- Marketplace safety actions can suspend listings, agents, bots, runners, node operators, capacity offers, payouts, bounties, and installs with appeal records.
- Repo app installs verify package signatures, manifest permissions, WASM sandbox policy, host API compatibility, resource budgets, UI scope, full-UI grants, and update policy.
- Repo apps cannot access undeclared rooms, private repo data, task cards, workflow runs, secrets, marketplace records, admin APIs, or node APIs.
- Repo app webhooks and event streams enforce signatures, retries, endpoint allowlists where required, redaction, and boundary ledger events for private/enterprise data.
- Ordinary public repo apps cannot take full UI control; elevated private/custom node apps and specially reviewed verified apps require explicit approval.
- Paid or installable public marketplace listings require vendor verification before publication.
- Fiat-only escrow, refund, dispute, payout hold, payout, tax profile, invoice, vendor statement, entitlement, install grant, and signed usage record flows are auditable.
- Private/customer-node commerce uses approved local payment providers or fails closed when commerce is disabled.
- Reputation abuse detection flags spam, sybil, review-ring, bounty-farming, fake-endorsement, marketplace-manipulation, and low-quality moderation-farming patterns.
- Audit logs capture private context access without leaking private content to unauthorized admins.
- Customer root keys protect private project, room, artifact, backup, AI-context, and export data; key rotation and revocation preserve expected access behavior.
- Boundary ledger records private storage, access, relay, export, AI, runner, federation, key, marketplace, package, advisory, and supply-chain gate events.
- Enterprise data map shows projects, rooms, nodes, keys, regions, relays, runners, AI endpoints, and data flows without leaking data to unauthorized admins.
- AI endpoint allowlist permits approved BYO LLM endpoints and blocks disallowed endpoints.
- Legal holds and discovery matters preserve held data and produce auditable exports.
- Break-glass access requires dual approval, reason capture, scoped expiry, alerts, and complete ledger records.
- Private catalog blocks unapproved agents, runners, bots, node operators, and integrations from enterprise-private data.
- Trust-tiered marketplace capacity blocks workloads above its tier and cannot become the sole canonical private repo store.
- Trust evidence bundles verify ledger checkpoints, key metadata, AI endpoint records, runner records, relay records, export records, and policy exceptions.
- Policy simulation identifies affected users, nodes, projects, agents, runners, and marketplace listings before rollout.
- Backup/restore preserves encryption and audit integrity.
- SLO/error-budget reports, status pages, incidents, alerts, and chaos drills reflect controller, repo appliance, relay, runner, storage, and official-cloud failures.
- Project charters, maintainer councils, role grants, delegated authority, proposals, objections, signed decisions, sensitive action gates, succession rules, ownership transfers, disputes, and appeals are auditable.
- Releases, package publishes, domain changes, bounty payouts, marketplace installs, moderation delegation, and maintainer role changes fail closed when required governance approval is missing.
- Public governance summaries federate without leaking private discussions, private disputes, security details, or enterprise governance records.
- Enterprise governance policy integrates with retention, eDiscovery, data map, and boundary ledger records.
