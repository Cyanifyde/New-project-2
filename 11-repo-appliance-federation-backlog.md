# V1 Repo Appliance Federation Backlog

## Summary

The V1 federation model is built around one isolated repo appliance process per repo, supervised by one node controller per node. A repo appliance is a constrained Rust runtime that hosts a repo's web UI, native VCS history, patch stacks, docs, rooms/chat, local feed/search, project governance, notification detail fetch, task-card driven CI/CD coordination, repo-local moderation state, releases, native packages, release artifacts, container images, SBOMs, signatures, provenance, advisories, federation endpoints, and core project workflows under explicit CPU, GPU, RAM, storage, bandwidth, process, and job limits.

This makes a repo independently reachable even when the official site is unavailable. Official services coordinate public discovery and signed pointer records, but private federated repo payloads do not route through official servers. Browser and CLI clients should connect directly to the repo appliance or to a customer-approved relay.

V1 should be AT-compatible for public federation where practical. Public identity, lexicons, records, app views, relays, and firehose-style streams should align with AT-style architecture, while large VCS contents, package artifacts, release artifacts, container image layers, generated SBOMs, logs, encrypted private chat payloads, private advisories, and binaries remain in content-addressed blob/object storage. Calibration reference: [AT Protocol federation architecture](https://docs.bsky.app/docs/advanced-guides/federation-architecture).

## Backlog

| Priority | Feature | User Value | Acceptance Criteria |
| --- | --- | --- | --- |
| P0 | Repo Appliance Per Repo | Every repo is independently hostable and resilient | Creating a repo starts one constrained repo binary; deleting a repo stops it; appliance serves web UI, VCS, docs, rooms, local feed/search, task-card CI/CD coordination, repo-local moderation state, releases, native packages, release/container artifacts, SBOMs, signatures, provenance, advisories, and federation endpoints |
| P0 | Node Controller | Nodes can supervise many repo appliances safely | One controller per node starts/stops appliances, enforces resource limits, signs endpoint hints, checks health, manages updates, and reports only approved public pointer metadata |
| P0 | Owner Domain/Subdomain Hosting | Repos remain reachable outside the main official site | Each repo appliance can bind to an owner-controlled domain/subdomain; official discovery stores signed pointers, not private payloads |
| P0 | Browser/CLI Direct Routing | Our servers are not in the private data path | Official pages return signed connection hints; browser/CLI connects directly to repo appliance or approved customer-controlled relay |
| P0 | Repo-Local Auth And Capability Checks | Direct access remains safe during outages | Repo appliances verify sessions, CLI tokens, identity keys, service identities, project memberships, and capability grants without routing private payloads through official services |
| P0 | Public Pointer Registry | Discovery works without centralizing repo data | Controller may send repo ID, public name, signed endpoint hints, public discovery metadata, version, and coarse health only |
| P0 | Repo Local Core Outage Mode | Projects still work when official cloud is down | Repo web UI, native VCS history, patch stacks, rooms, project rules, governance records, local moderation state, local search, releases, direct federation, and existing auth sessions keep working |
| P1 | Repo-Local Notification Detail Fetch | Inbox records can resolve without central payload routing | Appliance serves authorized notification details for rooms, VCS, task cards, CI/CD, governance, marketplace, moderation, identity, and node-ops pointers |
| P0 | Private AT Mesh | Enterprise federation is compatible but private | Private meshes use AT-compatible repos, lexicons, and firehose-style sync inside enterprise-controlled relays with encrypted payload references and root policy |
| P0 | Records Plus Blobs | Protocol stays scalable for developer objects | Metadata/events are AT-compatible records; large VCS data, package artifacts, release artifacts, container image layers, generated SBOMs, logs, encrypted chat payloads, private advisories, and binaries are content-addressed blobs |
| P0 | Resource Budgets | Repo hosting is predictable and sellable | Repo appliance config declares RAM, CPU, GPU, storage, bandwidth, process count, and job limits; controller enforces and audits them |
| P0 | Node Ops And Observability | Node operators can run fleets safely | Operator console shows controllers, appliances, domains, relays, runners, telemetry, alerts, incidents, backups, updates, status, SLOs, capacity, and degraded features |
| P0 | Policy-Gated Remediation | Nodes recover without unsafe automation | Restart, drain, throttle, backup retry, cache cleanup, and runner reschedule can run under policy; migration, deletion, key, and federation actions require approval |
| P0 | Trust-Tiered Marketplace Capacity | Users can sell spare CPU/GPU/storage without pretending it is safe by default | Marketplace capacity has trust tiers; unverified capacity is temporary/untrusted, verified capacity can be used more deeply with attestations, reputation, contracts, and private catalog approval |
| P1 | Repo Mobility | Repos can move between nodes without losing identity | Appliance export/import preserves signed graph history, owner domain pointer, resource policy, federation state, and trust evidence |
| P1 | Repo-Local Governance | Project authority remains available with the repo | Appliance serves charters, maintainer councils, proposals, decision records, sensitive action gates, succession state, and public governance summaries |
| P1 | Repo-Local Docs And Knowledge | Project knowledge remains reachable with the repo | Appliance serves docs spaces, living pages, docs snapshots, assets, diagrams, API docs, publish requests, reviews, and docs knowledge sources |
| P1 | Repo App Runtime | Custom hosted repos can extend local project experience | Appliance runs approved sandboxed repo apps with scoped UI contributions, host APIs, app storage, event subscriptions, resource budgets, and outage-mode behavior |
| P1 | Package Artifact Custody | Package publishing preserves federation boundaries | Appliance serves native packages, release artifacts, container images, SBOMs, signatures, provenance, advisories, yanked state, retention state, and package install records while official discovery stores public metadata/pointers only |
| P1 | Degraded Feature Matrix | Users understand what works during outages | UI and CLI show which features are local, peer-direct, official-cloud dependent, or marketplace dependent |

## Platform Objects

V1 platform model additions:

- `RepoAppliance`: per-repo runtime process with repo ID, domain bindings, resource limits, local services, federation endpoints, and lifecycle state.
- `NodeController`: node-level supervisor for repo appliance lifecycle, health, updates, quotas, endpoint hints, public pointer reporting, and marketplace capacity.
- `ResourceBudget`: CPU, GPU, RAM, storage, bandwidth, process, and job limits for a repo appliance.
- `RepoEndpointHint`: signed connection hint returned by official discovery or node controllers for direct browser/CLI routing.
- `PublicPointerRecord`: public discovery record containing only approved public metadata and signed endpoint hints.
- `ApplianceOutageMode`: state describing which repo-local features work without official services.
- `MarketplaceCapacityOffer`: trust-tiered CPU/GPU/storage offer with verification, attestation, pricing, expiry, and allowed workload classes.
- `CapacityTrustTier`: trust level such as unverified, verified, enterprise-approved, or private-catalog-approved.
- `PrivateMeshRelayPolicy`: enterprise-root policy for private AT-compatible relay/firehose behavior.
- `RepoApplianceEvent`: signed lifecycle, quota, routing, health, sync, and federation event.
- `NotificationPointer`, `NotificationSource`, `ProjectInbox`, `OrgInbox`, `AttentionRoute`, and `NotificationAuditEvent`: derived notification records whose details are served from the repo appliance when the source object is repo-local.
- `DocsSpace`, `DocsCollection`, `DocsPage`, `DocsDraft`, `DocsRevision`, `DocsSnapshot`, `DocsNav`, `DocsAsset`, `DiagramAsset`, `DocsPublishRequest`, `DocsReview`, `DocsKnowledgeSource`, `ApiDocSource`, `DocsCitation`, and `DocsAuditEvent`: project docs and knowledge records served or governed by a repo appliance.
- `PublicIdentity`, `IdentityKey`, `Session`, `CliToken`, `ServiceIdentity`, `ProjectMembership`, `CapabilityGrant`, and `PolicyDecision`: identity and authorization records checked by repo appliances.
- `RunnerLease`: scoped repo-appliance or marketplace runner allocation governed by resource budget and trust tier.
- `WorkflowRun`: task-card linked CI/CD run coordinated by the repo appliance and executed by an approved runner.
- `NodeControllerStatus`: controller version, health, update state, queue state, resource state, policy state, and connectivity.
- `RepoApplianceHealth`: appliance lifecycle, process, resource, routing, federation, storage, queue, room, VCS, CI/CD, and outage-mode status.
- `TelemetryPolicy`: operator policy for local-only telemetry, official aggregation, or approved third-party sinks.
- `AlertEvent`: triggered alert with severity, affected objects, policy, status, and incident linkage.
- `Incident`: reliability case linked to appliances, endpoints, relays, runners, workflows, status pages, and task cards.
- `BackupSnapshot`: backup instance for repo graph, blobs, rooms, tasks, CI/CD records, marketplace records, audit logs, key metadata, and appliance config.
- `RestoreJob`: restore workflow with validation, target node/appliance, status, and audit events.
- `PlacementDecision`: signed decision to place, move, drain, or reject a workload.
- `RepoAppInstall`, `RepoAppCapabilityGrant`, `AppResourceBudget`, `AppStorageNamespace`, and `RepoAppAuditEvent`: repo app runtime records associated with a repo appliance.
- `PackageNamespace`, `NativePackage`, `PackageVersion`, `PackageArtifact`, `PackageDigest`, `ContainerImage`, `SbomDocument`, `ArtifactSignature`, `ReleaseProvenance`, `VulnerabilityAdvisory`, `PrivateAdvisory`, `PackageRetentionPolicy`, and `PackageBoundaryEvent`: package and supply-chain records served or governed by a repo appliance.
- `ProjectCharter`, `MaintainerCouncil`, `GovernanceProposal`, `DecisionRecord`, `SensitiveActionGate`, `GovernanceApproval`, `SuccessionRule`, `OwnershipTransfer`, `GovernanceDispute`, `GovernanceAppeal`, and `GovernanceSummaryRecord`: governance records served and enforced by a repo appliance.

## Federation And Routing Model

V1 federation behavior:

- Public repo metadata, project identity, social events, moderation labels, feed records, and pointer records use AT-compatible lexicons where practical.
- Public governance summaries use AT-compatible records where practical; raw private governance discussions and enterprise records do not federate publicly.
- Public docs metadata, docs snapshots, docs knowledge sources, and docs tombstones use AT-compatible records where practical; private docs payloads do not federate publicly.
- Large developer objects use records plus blobs: AT-compatible records for metadata/events and content-addressed storage for VCS data, package artifacts, release artifacts, container image layers, generated SBOMs, logs, encrypted payloads, media, private advisories, and binaries.
- Official cloud stores public pointer records, public docs metadata, public package/advisory metadata, and discovery metadata only. It does not proxy private repo payloads, private docs payloads, private room events, private VCS data, private AI context, private package payloads, private advisories, or private artifacts.
- Browser and CLI clients receive signed `RepoEndpointHint` records and connect directly to repo appliances or customer-approved relays.
- Notification app views receive signed pointers and endpoint hints, then browser/CLI clients fetch authorized notification details directly from the repo appliance or customer-approved relay.
- Repo appliances verify actor identity, signing keys, sessions, CLI tokens, service identities, and capability grants locally or through approved node policy before serving protected operations.
- Owner-controlled domains/subdomains are the standard public endpoint model for repo appliances.
- Private enterprise meshes use AT-compatible repos, lexicons, and firehose-style sync inside enterprise-controlled relays with root policy and encrypted payload references.
- Repo appliances expose a degraded feature matrix showing local, peer-direct, official-cloud-dependent, and marketplace-dependent features.
- Repo appliances run approved sandboxed repo apps locally when app package, resource budget, host API, app storage, event subscription, and outage-mode policy allow it.
- Repo appliances coordinate workflow runs and deployment records locally, while actual runner execution follows runner lease, secret lease, and environment policy.
- Repo appliances enforce sensitive action gates locally for releases, package publishing, domain changes, bounties/funds, marketplace installs, moderation delegation, maintainer changes, and repo mobility.
- Node controllers expose operator console data for health, metrics, logs, traces, alerts, incidents, backups, updates, rollouts, capacity, status pages, SLOs, and outage mode.
- Detailed telemetry can remain node-local, aggregate to official services, or export to approved third-party sinks according to `TelemetryPolicy`.
- Autoscaling and placement decisions must respect resource budget, trust tier, region, custody, policy, private catalog approval, marketplace capacity policy, and cost.

## Rust Architecture Additions

Add first-party Rust crates or modules for:

- Repo appliance runtime.
- Node controller supervision.
- Resource isolation and budget enforcement.
- Direct routing and signed endpoint hints.
- Repo-local auth, CLI token, signing key, service identity, and capability policy enforcement.
- Public pointer registry integration.
- Private AT mesh sync.
- Records-plus-blobs federation validation.
- Marketplace capacity trust and scheduling.
- Repo-appliance workflow run coordination and runner lease enforcement.
- Repo-local notification source adapters, detail fetch endpoints, pointer validation, project/org inbox views, read/dismiss audit, and outage-mode notification behavior.
- Repo-local docs serving, docs authoring, preview/rendering, snapshots, assets, diagrams, API docs, docs knowledge sources, publish requests, reviews, tombstones, and docs federation pointers.
- Repo app runtime integration, app resource-budget enforcement, host API boundary, app storage, and outage-mode reporting.
- Native package, release artifact, container image, SBOM, signature, provenance, advisory, package retention/yank, and package boundary serving from repo appliances.
- Governance proposal lifecycle, decision records, sensitive action gates, succession, disputes, appeals, public summaries, and enterprise governance policy integration inside repo appliances.
- Outage-mode capability reporting.
- Node operator console, health, telemetry, alert, incident, status, SLO, backup/restore, rollout, and autoscaling integration.
- Repo appliance export/import and mobility.

These crates must follow the stable Rust, no-polyglot, and no-default-unsafe policy.

## Acceptance Tests

- Create a repo and verify one repo appliance starts with declared CPU, GPU, RAM, storage, and bandwidth limits.
- Delete a repo and verify the controller stops the appliance and preserves required audit and lifecycle records.
- Bind a repo appliance to an owner-controlled subdomain and access its web UI directly without official cloud in the payload path.
- Install a repo app on a repo appliance and verify scoped UI contributions, app storage, resource budget, host API access, event subscriptions, and outage-mode behavior.
- Create docs pages, assets, API docs, docs snapshots, publish requests, reviews, and docs knowledge sources; verify the repo appliance serves them directly and official services receive only permitted public metadata/pointers.
- Access a repo through the official domain and verify it returns signed connection hints, then browser/CLI connects directly.
- Open notifications for room, VCS, task-card, CI/CD, governance, marketplace, moderation, identity, and node-ops events; verify details are fetched directly from the repo appliance and private payloads are not routed through official services.
- Access a repo through browser session and CLI token; verify revoked devices, expired tokens, revoked keys, and missing capability grants fail closed during direct routing and outage mode.
- Simulate official site outage and verify repo local core works: web UI, VCS history, patch stacks, docs, rooms, project rules, governance records, local moderation state, local search, task-card workflow history, releases, direct federation, and existing auth sessions.
- Create governance proposals and sensitive action approvals on a repo appliance; verify public summaries federate and private/enterprise governance records do not leak.
- Verify controller reports only public pointer metadata, version, and coarse health to official servers.
- Verify operator console shows appliance health, metrics, logs, traces, quota pressure, endpoint hints, incidents, backups, updates, SLOs, and outage mode.
- Configure local-only, official aggregation, and approved third-party telemetry sinks; verify private payload redaction and policy enforcement.
- Run policy-gated restart, drain, throttle, backup retry, cache cleanup, and runner reschedule; verify high-risk migration, deletion, key, and federation changes require approval.
- Run backup and restore for repo graph, blobs, rooms, tasks, CI/CD records, marketplace records, audit logs, key metadata, and appliance config.
- Publish and serve a native package, release artifact, container image, SBOM, signature, provenance, and advisory from a repo appliance; verify official services receive only public metadata/pointers unless hosted storage is explicitly enabled.
- Yank, hide, moderate, retention-expire, or delete package/advisory records and verify repo appliance, discovery, and federation state update.
- Federate public repo metadata using AT-compatible records plus content-addressed blobs for large objects.
- Run a private enterprise mesh through enterprise-controlled relays and verify encrypted payloads and private records do not leak to public discovery.
- Offer marketplace CPU/GPU/storage capacity, assign trust tier, run CI/LLM/cache workloads, and block workloads that exceed tier policy.
- Verify untrusted marketplace capacity is never the sole canonical private repo store.

## Assumptions

- One binary per repo means one isolated repo appliance process per repo, using the same stable Rust executable configured per repo.
- Official hosted repos also run as repo appliances; official cloud behaves like a managed node operator with stronger defaults.
- Owner domain/subdomain is the standard V1 domain model.
- Official servers may coordinate discovery and public pointer records, but private federated repo payloads do not route through official servers.
- Marketplace capacity is useful but potentially unsafe; V1 treats it as trust-tiered and temporary unless verified and explicitly approved.
- V1 does not promise ActivityPub, ForgeFed, Git bridge, Git import, or GitHub-compatible API support.
