# Technical Architecture

## Architecture Overview

The platform is a federated developer network made of node controllers, repo appliances, relays, app views, clients, runners, agents, repo apps, notification services, and marketplace services.

The architecture targets AT-compatible public federation where practical while defining developer-specific primitives:

- **Identity:** Portable public identities, passkeys-first auth, organizations, service identities, signing keys, and capability policy.
- **Repositories:** Native VCS project histories hosted by isolated repo appliance processes, not Git repositories.
- **Lexicons:** Developer schemas for projects, docs, governance, patch stacks, rooms, CI, native packages, advisories, agents, bounties, discovery, notifications, repo apps, moderation, and node policy.
- **Relays:** Encrypted routing infrastructure for federation events and payload transfer.
- **App Views:** Indexed read models for web, search, discovery, inboxes, marketplace, and admin dashboards.
- **Node Controllers:** Supervisors that start, stop, update, and enforce resource limits for repo appliances.
- **Repo Appliances:** Per-repo constrained Rust runtimes that serve repo web UI, VCS, rooms, docs, releases, native packages, release artifacts, container images, local search, and federation endpoints.
- **Implementation language:** Rust on the stable toolchain for all first-party production runtime code.

## Implementation Language

The platform should be built as a Rust-first and Rust-only production system.

Rust should be used for:

- Native VCS core.
- Identity, auth, organization, service identity, signing key, CLI/device token, and capability policy services.
- Change graph storage and traversal.
- Content addressing and object verification.
- Signed VCS event log.
- Repo appliance runtime.
- Node controller supervision.
- Resource isolation and budget enforcement.
- Local workspace state and offline operations.
- Patch-stack operations.
- Conflict/rebase handling.
- Maintainer snapshot signing.
- Portable fork provenance.
- Release snapshot assembly.
- Native package registry and repo-appliance artifact serving.
- Container artifact indexing and scanning metadata.
- SBOM generation, import, export, and dependency graph indexing.
- Signature, provenance, attestation, digest, and transparency-log verification.
- Advisory publishing, private advisory custody, vulnerability finding lifecycle, and remediation task-card routing.
- License compliance review, notices, policy gates, exceptions, and evidence export.
- CI/release/deployment/marketplace supply-chain gate enforcement.
- Governance proposal lifecycle, maintainer council evaluation, sensitive action gates, succession, ownership transfer, disputes, appeals, public governance summaries, and enterprise governance policy.
- Node services.
- Federation protocol handling.
- Direct routing and signed endpoint hints.
- Public pointer registry integration.
- Private AT mesh sync.
- Records-plus-blobs federation validation.
- Encrypted relays.
- App view indexers.
- Discovery indexing, visibility filtering, semantic search, public embedding jobs, marketplace discovery, open discovery app-view APIs, index deletion/moderation propagation, and trust/work ranking.
- Docs object storage, authoring, preview/rendering, navigation, assets, snapshots, publishing, search/indexing, citation validation, federation, and audit events.
- Notification source adapters, inbox aggregation, preferences, attention routing, digest generation, pointer federation, endpoint-hint detail fetch, and notification audit events.
- Web backend.
- Web client logic compiled to WebAssembly.
- Sandboxed WASM repo app runtime and host API boundary.
- Repo app manifests, capability grants, UI contribution registry, app storage, webhooks, event streams, SDK generation, and extension test harnesses.
- Native CLI.
- Realtime room service.
- Voice and screen session coordination.
- Project feed generation.
- Contribution matching, saved searches, watchlists, research collections, and discovery analytics.
- Task card lifecycle and board indexing.
- Task-card workflow orchestration.
- Group LLM session orchestration.
- Citation enforcement.
- Consensus workflow.
- Project memory indexing.
- Reputation calculation.
- Moderation policy enforcement.
- Boundary ledger validation.
- Customer root key and node key hierarchy.
- Enterprise data map indexing.
- AI endpoint allowlist enforcement.
- eDiscovery workflow.
- Break-glass approval and expiry.
- Private catalog policy.
- Trust evidence export.
- Marketplace capacity trust and scheduling.
- Outage-mode capability reporting.
- Agent-room routing.
- Workflow spec parsing, validation, signing, and graph storage.
- Patch-stack CI planning and failure attribution.
- Runner scheduler and runner lease management.
- MicroVM and container runner isolation.
- Secret lease broker.
- Artifact, log, and cache service.
- Environment policy and deployment engine.
- Generic command, SSH/bare-metal, container, and Kubernetes deploy executors.
- Attestation, SBOM, and release provenance service.
- Native package publish, package retention/yank policy, package boundary events, and package discovery indexing.
- Agent CI diagnosis routing.
- Runner runtime.
- Agent runtime and tool execution.
- Marketplace, vendor verification, billing, escrow, payout, entitlement, usage metering, and policy services.
- SDKs generated from protocol schemas where possible, with Rust as the reference SDK.

This does not mean every file is Rust. Documentation, schemas, migrations, CSS, deployment manifests, and configuration are acceptable supporting assets. The rule is that first-party application logic should not become a polyglot system.

Engineering constraints:

- Stable Rust only; no nightly-only production features.
- A pinned repo toolchain.
- One workspace with clear crates for identity, auth, passkeys, sessions, devices, recovery, CLI device auth, organizations, teams, project membership, signing keys, capability policy, service identities, SSO, SCIM, node controller, repo appliance runtime, node operator console, health collection, telemetry policy, metrics/logs/traces, alerts, incidents, runbooks, rollouts, backup/restore, autoscaling, SLOs, chaos drills, resource budgets, endpoint hints, public pointer registry, private AT mesh, records-plus-blobs federation, VCS, change graph, content addressing, event log, local workspace, patch stacks, conflict/rebase handling, snapshots, portable forks, release snapshots, native packages, container artifacts, SBOMs, dependency graphs, signatures, provenance, attestations, advisories, vulnerability findings, license compliance, supply-chain gates, federation, CLI, web, governance proposals, maintainer councils, sensitive action gates, succession, ownership transfer, governance disputes, governance summaries, docs spaces, docs authoring, docs snapshots, docs assets, docs knowledge sources, rooms, feeds, task cards, workflow specs, workflow orchestration, patch-stack CI, secret leases, artifacts/logs/cache, environments, deploy executors, attestations, group LLM sessions, project memory, consensus, notifications, inboxes, attention routing, notification preferences, digests, reputation, moderation cases, trust labels, safety automations, transparency reporting, boundary ledger, customer keys, data map, AI endpoint policy, eDiscovery, break-glass, private catalogs, trust evidence, marketplace capacity, vendor verification, escrow, entitlements, usage metering, payouts, runners, agents, repo apps, extension host APIs, SDK tooling, and marketplace.
- Minimal dependency surface.
- No default `unsafe` usage.
- Any `unsafe` exception requires written justification, tests, fuzz coverage where relevant, and security review.
- Async/runtime choices should be standardized once and used consistently across services.
- Serialization, crypto, persistence, and networking libraries should be chosen centrally to avoid competing stacks.
- Foreign-function bindings are prohibited in V1 unless they are required for OS integration and pass security review.

## Main Components

### Official Cloud

Official cloud can provide:

- Public identity handle resolution and profile app views.
- Passkeys-first hosted auth for official-hosted public/private tenants.
- Public network discovery.
- Public governance summary indexing.
- Public pointer registry for repo appliances.
- Public docs metadata, docs knowledge source metadata, and docs pointer indexing.
- Public package, advisory, SBOM, signature, and provenance metadata/pointers.
- Public metadata-minimal notification pointer app views.
- Signed endpoint hint lookup.
- Hosted public and private tenants.
- Marketplace services.
- Billing, escrow, entitlements, usage metering, and payouts.
- Public app views.
- Relay infrastructure.
- Software update channels.
- Optional hosted runners and agents.
- Optional hosted private package/artifact storage when customers choose official hosting.

For customer-owned nodes and repo appliances, official cloud should not store or proxy private payloads by default. It can coordinate public pointers, public docs metadata, public package/advisory metadata, public notification pointers, public discovery, billing, software update channels, and explicit hosted services.

### Enterprise Root

The enterprise root is the authority for regulated customer environments.

It governs:

- Identity providers.
- Enterprise identities, SCIM lifecycle, group mapping, and optional public identity links.
- Node membership.
- Repo authority.
- Federation policy.
- Key policy.
- Customer root keys and node keys.
- Deployment custody modes.
- Data boundary ledger policy.
- Enterprise data map visibility.
- Agent policy.
- AI endpoint allowlists.
- Runner policy.
- Audit and compliance controls.
- Marketplace allowlists.
- Private marketplace catalogs.
- Break-glass and eDiscovery policy.

An enterprise may run one root with many internal nodes, or a root that governs a private mesh spanning regions and infrastructure providers.

### Node Controllers

Each node runs one node controller. The controller supervises repo appliances and connects to official services only for approved public pointer metadata, software updates, billing, marketplace coordination, and coarse health unless `TelemetryPolicy` explicitly opts into official aggregation.

A node may be:

- Official hosted public node.
- Official hosted private tenant.
- Customer self-hosted node.
- Community public node.
- Air-gapped enterprise node.
- Node operator marketplace node.

Node controller responsibilities:

- Start one repo appliance when a repo is created.
- Stop the repo appliance when a repo is deleted.
- Enforce `ResourceBudget` limits for CPU, GPU, RAM, storage, bandwidth, process count, and job count.
- Sign `RepoEndpointHint` records for direct browser/CLI routing.
- Register approved `PublicPointerRecord` metadata with official discovery.
- Manage owner domain/subdomain bindings for repo appliances.
- Check appliance health and outage-mode capability.
- Manage appliance updates and export/import mobility.
- Collect health, metrics, logs, traces, alerts, incidents, SLOs, and resource pressure events under `TelemetryPolicy`.
- Enforce operator-selected telemetry sinks: local-only, official aggregation, or approved third-party sink.
- Run policy-gated runbooks for low-risk remediation and require approval for high-risk actions.
- Orchestrate staged rollouts, canaries, rollbacks, and air-gapped update imports.
- Coordinate backup plans, backup snapshots, restore jobs, autoscaling, and placement decisions.
- Enforce local and enterprise policy.
- Coordinate runners, agents, and marketplace capacity.
- Route node-level notifications, signed pointers, inbox preferences, and notification audit events under visibility and enterprise policy.
- Emit `DataBoundaryEvent` records for private storage, access, relay, export, AI, runner, federation, key, and marketplace activity.
- Maintain local `DataMap` indexes for authorized enterprise administrators.
- Emit signed `RepoApplianceEvent` records.
- Maintain audit logs.

### Repo Appliances

A repo appliance is the per-repo runtime boundary. It is an isolated instance of the stable Rust repo appliance binary configured for one repo.

Repo appliance responsibilities:

- Serve the repo web UI.
- Serve native VCS history, patch stacks, snapshots, forks, and releases.
- Serve project docs, docs collections, living pages, docs snapshots, docs assets, diagrams, API/package docs, runbooks, RFCs, ADRs, and approved docs knowledge sources.
- Serve native packages, release artifacts, container images, SBOMs, signatures, provenance, public/private advisories, package retention state, and package install records.
- Serve project rooms, room threads, local feed/search, and local moderation state.
- Serve repo-local notification details, project inbox views, notification preferences, digest state, and notification audit records.
- Serve project charters, maintainer council records, governance proposals, decision records, succession state, and sensitive action gates.
- Run approved sandboxed repo apps and expose scoped UI contributions, host APIs, app storage, and event subscriptions.
- Expose federation endpoints and records-plus-blobs references.
- Maintain repo-local core workflows when official cloud is unavailable.
- Enforce repo visibility, auth sessions, resource policy, and local outage mode.
- Bind to an owner-controlled domain or subdomain.
- Sync authorized data through direct peer links or approved relays.
- Keep private payloads out of official services unless explicitly configured.

### Encrypted Relays

Relays route federation traffic between nodes.

V1 assumes encrypted relays:

- Payloads are encrypted before relay transit.
- Relays can route and rate-limit traffic but cannot decrypt private payloads.
- Relay metadata is minimized and logged.
- Enterprises can run their own relays.
- Customers can choose official relays, private relays, or marketplace relays.

## Node Ops, Observability, And SRE Model

Node ops is a first-class V1 product surface for official, community, marketplace, and enterprise node operators.

Core object categories:

- Node fleet, node operator profile, node controller status, and repo appliance health objects.
- Resource sample, quota pressure, capacity plan, autoscale policy, and placement decision objects.
- Telemetry policy, telemetry sink, metric series, log stream, and trace span objects.
- Alert rule, alert event, incident, runbook, remediation action, and automation policy objects.
- Update channel, rollout plan, backup plan, backup snapshot, and restore job objects.
- Status page, dependency status, SLO policy, error budget, chaos drill, and ops audit objects.

Detailed telemetry is governed by `TelemetryPolicy`. Operators can keep telemetry local-only, opt into official aggregation, or configure approved third-party sinks. Private payloads must be redacted before leaving the node/customer boundary, and official services should receive only approved public pointer metadata and coarse health unless an operator explicitly shares more.

Policy-gated runbooks can automatically restart, drain, throttle, retry backups, clean caches, and reschedule runners when pre-approved. High-risk remediation such as migration, deletion, key operations, federation policy changes, and customer-boundary changes requires explicit approval.

Updates use signed `UpdateChannel` records and `RolloutPlan` workflows for staged rollout, canary, compatibility check, rollback, and air-gapped import.

Backups cover repo graph, content-addressed blobs, rooms, task cards, CI/CD records, package records, package artifacts, marketplace records, audit logs, key metadata, and appliance config. `RestoreJob` workflows must verify integrity before restored state is treated as authoritative.

Autoscaling and placement must respect resource budgets, trust tier, region, custody mode, enterprise policy, private catalog policy, marketplace capacity policy, and cost.

Status pages and CLI/web outage indicators should distinguish local, peer-direct, official-cloud, relay, marketplace, payment, AI endpoint, runner, and private-mesh dependency state.

### App Views

App views index network data for specific user experiences.

Examples:

- Public discovery app view.
- Public pointer registry app view.
- Project search app view.
- Project knowledge search app view.
- Project docs app view.
- Docs authoring and review app view.
- Docs knowledge source app view.
- Contribution matching app view.
- Trust/work ranking app view.
- Open discovery app view.
- Project-first feed app view.
- Unified inbox app view.
- Project and org inbox app views.
- Room/search app view.
- Task card board app view.
- Group LLM session app view.
- Project memory app view.
- Project governance app view.
- Reputation and trust-card app view.
- Task-card CI/CD app view.
- Runner fleet app view.
- Deployment timeline app view.
- Native package registry app view.
- Supply-chain security app view.
- Advisory and vulnerability finding app view.
- License compliance app view.
- Marketplace app view.
- Enterprise compliance app view.
- Enterprise data map app view.
- Boundary ledger app view.
- Repo outage/degraded capability app view.
- Private catalog admin app view.
- Repo app catalog, install, permission, and developer app views.
- Moderation case queue app view.
- Trust and safety transparency app view.
- CI/runner app view.
- Node operator console app view.
- Telemetry, incident, status, SLO, and capacity app views.
- Notification audit, digest, and attention-routing app views.

App views must respect visibility, encryption, and node policy. Public app views should index public data only. Enterprise app views can run inside customer infrastructure for private data.

### Clients

V1 clients:

- Web app.
- Native CLI.

The web app handles project spaces, docs authoring, chat, patch review, CI, in-app inboxes, admin, marketplace, repo app UI contributions, direct repo appliance access, outage-state display, and agents. The CLI handles native VCS workflows, docs authoring/preview/publish workflows, patch stacks, sync, review, CI triggers, release operations, in-app inbox equivalents, node login, signed endpoint hint resolution, direct repo appliance routing, repo app development, manifest validation, permission simulation, and local extension test harnesses.

Every P0 VCS operation must have equal CLI and web coverage using the same underlying objects: create project, create change, inspect graph, add dependency, build stack, reorder stack, run checks, request review, update/rebase, resolve conflict, apply stack, create snapshot, sync, and inspect history.

## Project Docs, Knowledge Authoring, And Publishing Model

V1 P1 project docs are repo-appliance-first. They combine living pages for fast collaboration with signed docs snapshots for important published states.

Core object categories:

- `DocsSpace`, `DocsCollection`, `DocsPage`, `DocsDraft`, `DocsRevision`, `DocsSnapshot`, `DocsNav`, `DocsAsset`, and `DiagramAsset`.
- `DocsPublishRequest`, `DocsReview`, `DocsVisibilityPolicy`, `DocsKnowledgeSource`, `ApiDocSource`, `DocsCitation`, `DocsModerationAction`, and `DocsAuditEvent`.

Docs spaces provide project documentation homes, collections, navigation, onboarding guides, API/package docs, runbooks, RFCs, ADRs, release notes, diagrams, examples, and generated references. Web and CLI authoring share the same docs objects and support preview, review, publish, link, and snapshot operations.

Publishing is task-card native. Docs drafts can link to room threads, patch stacks, releases, packages, governance proposals, incidents, and maintainer broadcasts. Important docs can require `DocsPublishRequest`, `DocsReview`, and optional `SensitiveActionGate` approval before becoming public or canonical.

Approved published docs become `DocsKnowledgeSource` records for project knowledge search, AI citations, onboarding panels, and curated project memory. `DocsCitation` records must point to visible docs pages, snapshots, API docs, diagrams, or assets.

Federation uses public metadata and signed pointers for docs spaces, collections, pages, snapshots, assets, knowledge sources, visibility state, moderation state, endpoint hints, and tombstones. Private docs payloads remain in repo appliances, customer nodes, hosted private tenants, private meshes, or authorized enterprise app views.

Docs moderation can hide, lock, delete, tombstone, restore, dispute, or governance-gate docs objects with signed `DocsAuditEvent` records. Docs notifications are derived from publish requests, review requests, comments, approvals, stale-doc warnings, broken-link findings, and release-doc tasks.

## Inbox, Notifications, And Attention Routing Model

V1 P1 notifications are derived, metadata-minimal records that help actors find work without duplicating source data or routing private payloads through official services.

Core object categories:

- `Notification`, `NotificationThread`, `InboxView`, `NotificationPreference`, `WatchRule`, `MuteRule`, `AttentionRoute`, and `NotificationDelivery`.
- `NotificationSource`, `NotificationPointer`, `NotificationAction`, `NotificationPriority`, `NotificationDigest`, and `NotificationAuditEvent`.
- `ProjectInbox`, `OrgInbox`, `EnterpriseInboxPolicy`, `NotificationVisibility`, and `NotificationRetentionPolicy`.

Source adapters consume canonical events from rooms, task cards, patch stacks, stack reviews, workflow runs, deployment approvals, governance gates, bounties, marketplace installs/disputes, moderation cases, identity/security events, and node incidents. The source object stays authoritative. Notification records store routing, visibility, priority, pointer, read/dismiss state, and delivery state only.

Attention routing evaluates actor, project role, team, maintainer council, moderator, vendor, node operator, enterprise admin, watch rules, mute rules, capability policy, and enterprise policy. Decisions must include denial or suppression reasons when a notification is blocked, muted, demoted, or withheld.

Federated notification records contain signed `NotificationPointer` data, event type, urgency, redacted summary, visibility, source endpoint hints, and deletion/tombstone records. Private details remain in the repo appliance, customer node, hosted tenant, private mesh, or authorized enterprise app view. Opening a notification verifies the pointer and endpoint hint before fetching details directly from the source authority.

V1 P1 delivery is in-app only through web and CLI surfaces. Email, push, SMS, desktop notifications, and webhook delivery are future delivery channels and must be added through explicit policy later.

Visibility checks run before notification creation, routing, indexing, digesting, read-state sync, and detail fetch. Abuse controls apply rate limits, blocklists, trust labels, moderation state, muted actors/projects, and defederation state before delivery.

## Developer Extensibility And Repo App Model

V1 P1 extensibility is built around sandboxed repo apps and stable protocol APIs. Third-party repo apps run as signed WASM packages inside a repo appliance or node-controlled extension host. They are extension packages, not first-party production runtime code.

Core object categories:

- `RepoApp`, `RepoAppManifest`, `RepoAppPackage`, `RepoAppVersion`, `RepoAppInstall`, `RepoAppPermission`, `RepoAppCapabilityGrant`, `RepoAppPolicy`, and `RepoAppAuditEvent`.
- `WasmAppModule`, `HostApiBinding`, `AppStorageNamespace`, `AppResourceBudget`, `AppEventSubscription`, `WebhookEndpoint`, and `WebhookDelivery`.
- `UiContribution`, `UiControlScope`, `RepoTabContribution`, `ProjectPanelContribution`, `ActionContribution`, `ThemeAsset`, `CssAsset`, and `FullUiControlGrant`.
- `SdkPackage`, `ProtocolSchemaVersion`, `ApiCompatibilityReport`, `DeveloperToken`, and `ExtensionTestHarness`.

Repo app manifests declare identity, package signature, version, compatibility, UI contributions, host APIs, event subscriptions, storage, resources, permissions, update policy, and write capabilities. Installs create scoped capability grants for a repo, project, room, org, node, environment, or private catalog.

UI contribution is scoped by default. Ordinary public apps can add tabs, panels, actions, CI/release views, admin views, and scoped CSS/theme assets only inside approved surfaces. Full UI control requires `FullUiControlGrant` and is limited to private/custom node apps or specially reviewed verified marketplace apps with explicit repo/node approval.

Repo app writes are policy-gated. Apps can read only granted data and can propose or perform writes through host APIs only when install grants, capability checks, actor policy, and project/node/enterprise policy allow the action.

Stable V1 extension APIs cover projects, repo appliances, rooms, task cards, native VCS change graph, patch stacks, CI/CD, releases, marketplace installs, auth, webhooks, and event streams. Experimental APIs must be versioned and cannot be required by verified V1-stable marketplace apps.

The SDK surface should include a Rust reference SDK, generated schema clients where practical, CLI developer tooling, local app test harnesses, manifest validation, permission simulation, event replay, and API compatibility reports.

## Social Layer Model

The social layer is project-first. It is built around project spaces, realtime rooms, project feeds, proof-of-work reputation, trust cards, and mentioned agents.

Core social object categories:

- Project room objects.
- Room thread objects.
- Room event objects.
- Voice session objects.
- Screen share session objects.
- Project feed event objects.
- Docs space, collection, page, draft, snapshot, asset, review, knowledge source, citation, moderation, and audit objects.
- Notification, inbox, attention route, digest, preference, mute/watch rule, and notification audit objects.
- Maintainer broadcast objects.
- Project charter, maintainer council, governance proposal, decision record, sensitive action gate, succession, dispute, appeal, and public governance summary objects.
- Discovery index, app view, search document, query, result, ranking signal, and index deletion objects.
- Project knowledge source, embedding record, embedding job, and embedding policy objects.
- Contribution match, topic tag, saved search, watchlist, research collection, discovery filter, visibility filter, and discovery audit objects.
- Task card objects.
- Group LLM session objects.
- Session prompt and proposal objects.
- Consensus vote objects.
- Project memory source objects.
- Published AI artifact objects.
- Reputation event objects.
- Moderation case, evidence, decision, action, audit, and appeal objects.
- Project rule, node policy, trust label, labeler subscription, blocklist, allowlist, rate-limit, defederation, and marketplace safety objects.
- Agent mention objects.

Room events must be visibility-aware, federation-aware, and audit-aware. Public room events can be indexed by public app views. Private room events stay inside authorized nodes or customer-controlled app views.

Voice and screen sessions are coordinated through room policy. Session metadata can federate when visibility allows, but media transport, recording, retention, and export must obey project, node, and enterprise policy.

Project feed generation should consume signed source events rather than duplicate business truth. Feed events should point back to releases, patch stacks, bounties, maintainer broadcasts, live rooms, agent activity, and contribution calls.

Proof-of-work reputation should be derived from auditable contribution events. Reputation must be explainable from source events and should not be based primarily on follower counts.

Mentioned agents use `AgentMention` records. A mention creates a scoped request containing room, project, actor, policy, and allowed context. The agent response must include cited context and any proposed task or patch stack.

## Project Governance And Maintainer Operations Model

Project governance is the project-level authority system consumed by VCS, CI/CD, packages, marketplace installs, bounties, moderation delegation, domain binding, repo appliance mobility, and enterprise policy.

Core object categories:

- Project charter, governance mode, maintainer council, maintainer role, role grant, delegated authority, and governance policy objects.
- Governance proposal, proposal status, proposal link, governance signal, governance objection, decision record, and decision audit objects.
- Sensitive action gate, governed action, governance approval, and approval requirement objects.
- Roadmap, release, package publish, domain authority, marketplace install, bounty fund, and moderation delegation decision objects.
- Succession rule, inactivity window, backup maintainer, emergency steward, ownership transfer, governance dispute, and governance appeal objects.
- Public governance summary records and enterprise governance policy objects.

Default V1 P1 flow:

1. Project charter defines maintainer council membership, delegated authorities, sensitive actions, inactivity windows, and visibility rules.
2. A proposal/RFC links discussion from rooms, task cards, patch stacks, broadcasts, releases, bounties, or roadmap items.
3. Maintainers record signals, objections, amendments, and final approval or rejection.
4. A maintainer-signed `DecisionRecord` becomes the source of authority for downstream gates.
5. `SensitiveActionGate` checks block releases, package publishing, domain changes, bounty/fund actions, marketplace installs, moderation delegation, or maintainer changes until required governance approvals exist.

Public federation publishes `GovernanceSummaryRecord` records for charters, council summaries, active proposals, final decisions, role changes, and sensitive approvals. Raw private discussions, private disputes, security details, and enterprise governance evidence stay inside customer/root boundaries unless explicitly exported.

Enterprise governance runs under `EnterpriseGovernancePolicy` and integrates with retention, legal hold, eDiscovery, data map indexing, and boundary ledger events.

## Search, Discovery, And Research Model

Discovery is project-first. It indexes public project metadata, public project knowledge, contribution opportunities, public native package/advisory metadata, marketplace listings, node operator information, and trust/ranking signals. It should not become a general-purpose search engine or a raw popularity system.

Core object categories:

- `DiscoveryIndex`, `DiscoveryAppView`, `SearchDocument`, and `ProjectSearchDocument`.
- `ProjectKnowledgeSource`, `EmbeddingRecord`, `EmbeddingJob`, and `EmbeddingPolicy`.
- `DocsKnowledgeSource`, `DocsPage`, `DocsSnapshot`, `ApiDocSource`, `DocsCitation`, and `DocsAuditEvent`.
- `SearchQuery`, `SearchResult`, `RankingSignal`, and `TrustRankSignal`.
- `ContributionMatch`, `TopicTag`, `SavedSearch`, `Watchlist`, `ResearchCollection`, `DiscoveryFilter`, `VisibilityFilter`, `DiscoveryAuditEvent`, and `IndexDeletionRecord`.
- Discovery also consumes public `GovernanceSummaryRecord`, `DecisionRecord`, `RoadmapDecision`, `MaintainerCouncil`, and role-summary records when visibility allows.
- Package discovery consumes public `PackageNamespace`, `NativePackage`, `PackageVersion`, `VulnerabilityAdvisory`, `SbomDocument`, `ArtifactSignature`, `ReleaseProvenance`, `LicenseMetadata`, `PackageMirrorRecord`, and `PackageRetentionPolicy` records when visibility allows.

Trust/work ranking should consume signed source events, including releases, accepted patch stacks, bounties, contribution calls, maintainer broadcasts, proof-of-work reputation, trust labels, freshness, and moderation state. Ranking explanations should be visible enough for users, maintainers, vendors, and node operators to understand why a result appeared or was blocked.

Project knowledge search uses semantic search over approved sources. Official embedding jobs process only public project knowledge sources such as public docs, docs snapshots, API docs, project pages, releases, maintainer broadcasts, accepted task outcomes, patch/review summaries, bounties, and curated memory. Private semantic search is disabled by default unless a private node configures an approved local or BYO embedding path under its own `EmbeddingPolicy`.

Visibility-safe indexing is mandatory. Indexers must check project, room, task, bounty, package, advisory, marketplace, node, and enterprise visibility before indexing, embedding, ranking, exporting, or returning a result. Search documents and embeddings carry source version, visibility, deletion/moderation state, and app-view scope. Deletions, hides, yanks, visibility changes, retention expiry, moderation actions, and defederation should emit `IndexDeletionRecord` and `DiscoveryAuditEvent` records.

Open discovery app views expose lexicons, query APIs, index record formats, ranking-signal records, label/filter interfaces, and export rules. Third-party discovery app views can build alternate experiences only from permitted public records and must prove consistent visibility enforcement.

## Moderation, Trust, And Safety Model

The moderation model is layered by authority and should avoid routing private customer data through official services.

Core object categories:

- Moderation case and report objects.
- Evidence, redaction, custody, and retention objects.
- Moderation decision, action, audit, and appeal objects.
- Project rule and room enforcement objects.
- Node policy, trust label, labeler subscription, blocklist, allowlist, rate-limit, and defederation objects.
- Marketplace safety action objects.
- Transparency report summary objects.

Policy evaluation must identify the narrowest authority that can act: project maintainer, node admin, enterprise root, marketplace operator, official-hosting operator, or official public-discovery operator.

Private evidence must stay inside the repo appliance, customer node, private mesh, or hosted private boundary unless an authorized user explicitly selects and redacts evidence for escalation. `ModerationAuditEvent` records should integrate with `DataBoundaryEvent` records whenever private or enterprise evidence crosses a custody boundary.

Public trust labels, blocklists, allowlists, rate-limit metadata, and defederation records federate as AT-compatible records where practical. Private moderation cases and evidence do not federate to public app views.

Moderation actions must propagate to discovery indexes and embedding stores. Hidden, deleted, restricted, defederated, or visibility-changed content must be filtered, demoted, tombstoned, or removed through `IndexDeletionRecord` records.

Safety automations can label, quarantine, slow, or escalate by default. Destructive actions such as deletion, payout holds, marketplace suspension, and defederation require human approval unless enterprise policy explicitly permits automated enforcement.

## Collaborative AI Task Model

Collaborative AI tasks attach group-controlled AI work to project rooms.

Core object categories:

- Task card objects.
- Task card status objects.
- Task card link objects.
- Workflow run link objects.
- Deployment and rollback link objects.
- Group LLM session objects.
- Session prompt objects.
- Session proposal objects.
- Session facilitator objects.
- Consensus vote objects.
- Project memory source objects.
- Agent citation objects.
- Published AI artifact objects.
- Docs draft, docs knowledge source, docs citation, and docs review links when AI work creates or uses project documentation.

Task cards are universal work containers. They can represent code tasks, docs work, research, triage, bounties, reviews, incidents, releases, moderation, CI/CD, deployment, rollback, and community work. A task card can link to rooms, bounties, patch stacks, releases, workflow runs, deployments, incidents, broadcasts, reports, and docs.

Group LLM sessions are room-visible sessions attached to a task card. Room-role facilitators can queue prompts, approve agent steps, pause sessions, and hand off control. Session history should appear in room timelines.

All substantive LLM answers must include `AgentCitation` records that point to approved project context such as repo objects, docs pages, docs snapshots, API docs, room pins, maintainer broadcasts, releases, patch stacks, bounties, or curated memory sources.

LLM outputs are proposal-only in V1. A `SessionProposal` can draft a plan, summary, doc, comment, task update, or proposed patch stack. It becomes a `PublishedAiArtifact` only after room-consensus approval.

Project memory is curated. Approved memory sources can include docs, releases, room pins, maintainer broadcasts, accepted answers, accepted patches, and approved task-card outcomes. Raw room history should not become memory by default.

## Identity Model

The platform uses a V1 P0 identity layer shared by public federation, private enterprise meshes, VCS signatures, repo appliances, governance, CI/CD, marketplace installs, moderation, repo apps, and node operations.

### Public Identity

Public identities are portable and AT-style:

- `PublicIdentity` with `IdentityHandle`, stable ID, and profile metadata.
- Follow graph.
- Reputation and contribution record.
- Public `IdentityKey` records with rotation and revocation.
- Optional `VerifiedLink` records for domains, package namespaces, social/professional links, and marketplace vendor identity.
- Linked projects, agents, and marketplace listings.
- Pseudonymous participation by default.

### Authentication

Public authentication is passkeys-first. The platform supports `Session`, `Device`, `RecoveryMethod`, step-up authentication for sensitive actions, suspicious-session handling, and `AuthAuditEvent` records.

CLI authentication uses `DeviceAuthorization`, scoped `CliToken` records, token binding, expiry, node switching, and `TokenRevocation`.

Passwords are not the preferred default in V1.

### Organizations And Capability Policy

Organizations provide project ownership and authority:

- `Organization`, `Team`, `Membership`, `Invitation`, and `ProjectMembership`.
- `Role` records for common project and organization responsibilities.
- `CapabilityGrant` records as the authoritative permission unit.
- `PolicyDecision` records with allow/deny result, reason, scope, expiry, and delegation chain.
- `PermissionAuditEvent` records for grants, denials, delegation, revocation, and sensitive checks.

Roles are a convenience layer over capability grants. Authorization uses roles, attributes, object policy, signed grants, expiry, delegation, and explicit denial reasons.

### Service Identities

Non-human actors use first-class identities:

- `ServiceIdentity`.
- `AgentIdentity`.
- `RepoAppIdentity`.
- `RunnerIdentity`.
- `NodeIdentity`.

Agents, bots, repo apps, runners, node controllers, and marketplace tools must use scoped service identities, install ownership, signing keys, capability grants, and audit records.

### Enterprise Identity

Enterprise identities are root-governed:

- SSO-backed user identity.
- SCIM lifecycle.
- `SsoProvider`, `ScimUser`, `ScimGroup`, `EnterpriseGroupMapping`, roles, groups, attributes, and policies.
- Private signing keys where required.
- Optional verified link to public identity.
- `IdentityBoundaryEvent` records for login, key use, token issue, SSO, SCIM, grant, revocation, and cross-boundary access.

### Identity Linking

Users may link public and enterprise identities through `EnterpriseIdentityLink` when policy allows. Linking proves control without merging private activity into public profiles automatically.

## Native VCS Model

The native VCS stores signed project history optimized for federation, local-first work, patch stacks, and maintainer snapshots. It uses hybrid storage: content-addressed objects for project content and signed append-only `VcsEvent` records for review, social, policy, sync, fork, release, and apply history.

Core object categories:

- Content objects.
- Project graph objects.
- Change objects.
- Change dependency objects.
- Patch stack objects.
- Stack order objects.
- Stack review objects.
- Stack check objects.
- Patch update objects.
- Conflict record objects.
- Snapshot objects.
- Canonical snapshot objects.
- Portable fork and fork provenance objects.
- Review objects.
- Release snapshot objects.
- Artifact objects.
- VCS event objects.
- Conversation reference objects.
- Federation metadata objects.
- Policy objects.

Every important object should be:

- Content-addressed or otherwise tamper-evident.
- Signed by an actor or node.
- Tied to visibility and policy metadata.
- Replicable across authorized nodes.
- Addressable by web and CLI.

Local workspaces must support offline creation and arrangement of changes and patch stacks. Sync later reconciles local VCS events with the home node or fork node. Conflicts must produce explicit patch update/rebase operations rather than silently rewriting history.

## Patch Stack Flow

1. User or agent creates or opens a local workspace for the project graph.
2. User or agent creates one or more changes.
3. Changes are arranged into a patch stack.
4. CI runs on each patch and the whole stack.
5. Reviewers comment on individual patches or stack-level intent.
6. Agents may propose fixes or summaries.
7. If conflicts appear, the system records a `ConflictRecord` and requires an explicit `PatchUpdate`.
8. Maintainers approve, request changes, split, reorder, or retire patches.
9. Policy checks validate approvals, CI, signatures, and permissions.
10. Accepted patches are applied into a maintainer-signed `CanonicalSnapshot`.
11. Release workflows can create signed `ReleaseSnapshot` records with artifacts, changelog, attestations, SBOM, and accepted stack links.

## CI/CD And Deployment Model

CI/CD is coordinated through task cards and executed through signed workflow specs.

Core object categories:

- `WorkflowSpec`.
- `WorkflowRun`.
- `WorkflowStep`.
- `Runner`.
- `RunnerLease`.
- `SecretLease`.
- `Environment`.
- `DeploymentRecord`.
- `RollbackProposal`.
- `GovernanceApproval`.
- `BuildArtifact`.
- `WorkflowLog`.
- `CacheRecord`.
- `BuildAttestation`.
- `ReleaseProvenance`.
- `RunnerHealthEvent`.
- `SupplyChainGate`.
- `PolicyGateResult`.

Workflow execution rules:

- Task cards create, approve, pause, retry, cancel, discuss, diagnose, deploy, and roll back workflow runs.
- Execution resolves to a signed versioned `WorkflowSpec` stored in the project graph.
- TOML is the default human-editable workflow file format.
- `WorkflowStep` runs permissioned commands with declared access to secrets, network, cache, artifacts, deploy scopes, and marketplace capacity.
- CI can target one patch, a patch stack, a maintainer snapshot, or a signed release snapshot.
- Failed stack CI should attribute failures to the patch, step, runner, secret lease, cache, or environment gate involved.
- `SecretLease` grants are short-lived and scoped to workflow, patch/stack, environment, runner trust tier, and approval state.
- Full CD core supports generic command deploys, SSH/bare-metal, containers, and Kubernetes.
- Protected environments require policy gates, required reviewers, optional room/task consensus, optional governance approval, and signed final approver records.
- Rollbacks are proposed through `RollbackProposal` task-card workflow before applying to protected environments.
- Release pipelines create signed release snapshots, artifacts, SBOM, build attestations, and `ReleaseProvenance`.
- Package and release pipelines can create native package versions, container images, SBOMs, signatures, provenance, attestations, and supply-chain gate results.
- Supply-chain and governance gates can block patch-stack CI, package publishing, release snapshots, deployments, and marketplace installs when signatures, SBOMs, provenance, advisories, vulnerability findings, license policy, boundary policy, or project approval requirements fail.

## Native Packages, Supply Chain, And Security Model

V1 P1 package and supply-chain security is repo-appliance-first. A repo appliance is the authoritative serving boundary for native package artifacts, release artifacts, container images, SBOMs, signatures, provenance, advisories, yanked state, retention state, and package install records. Official cloud can index public metadata and signed pointers, but private package payloads stay inside the customer's selected custody mode unless hosted storage is explicitly enabled.

Core object categories:

- Package namespace, native package, package version, package artifact, package digest, package dependency, package publish policy, and package install record objects.
- Container image and image layer objects.
- Artifact signature, signing identity, transparency-log record, build provenance, release provenance, supply-chain attestation, and SBOM document objects.
- Dependency graph and imported SBOM component objects.
- Public vulnerability advisory, private advisory, vulnerability finding, affected package range, remediation task, and security exception objects.
- License metadata, license policy, license obligation, notice file, compliance review, compliance evidence bundle, and policy gate result objects.
- Supply-chain gate, supply-chain audit event, package mirror record, package retention policy, and package boundary event objects.

Workflow rules:

- Native package publish is coordinated through task cards and resolved through signed workflow specs, patch-stack review, release snapshots, `PackagePublishPolicy`, and any required `PackagePublishDecision`.
- The system supports native packages plus platform-produced release artifacts and container images in V1 P1. It does not proxy or replicate every external package ecosystem.
- Dependency intelligence indexes native package dependencies plus imported SBOM components.
- SBOMs should support SPDX and CycloneDX generation, import, export, signing, and retention.
- Provenance and attestations should use open standards where practical: SLSA-style provenance, in-toto-style attestations, and Sigstore-compatible signing/log concepts.
- Public advisories federate as public records. Private advisories remain inside enterprise roots, private meshes, customer nodes, or authorized evidence exports.
- Vulnerability findings, dependency changes, license issues, advisory drafts, remediation work, bounties, and release blockers create task cards, room/feed events, CI annotations, and patch-stack links.
- License compliance supports metadata, obligations, notice files, allow/deny policies, review exceptions, evidence exports, and CI/release gates.
- Package deletion, retention expiry, yanks, hidden advisories, and moderation actions propagate to search, discovery, app views, and federation through index deletion and package retention records.
- Package access, publish, signature, advisory, scan, exception, gate decision, export, and private boundary crossing emit signed audit events and `DataBoundaryEvent` records when private or enterprise data is involved.

## Federation Model

Federation uses repo appliances as the project hosting unit and AT-compatible public records where practical. This follows the AT split between data servers, relays, and app views while using developer-specific lexicons and content-addressed storage for large project objects.

Required lexicon groups:

- Identity handles, stable IDs, public profiles, signing keys, verified links, sessions, device auth metadata, token revocation, organizations, teams, project membership, roles, capability grants, policy decisions, service identities, and auth/permission audit references.
- Project metadata.
- Native VCS object references.
- Change graph objects, change dependencies, patch stacks, stack ordering, stack reviews, stack checks, patch updates, conflict records, canonical snapshots, portable forks, fork provenance, signed release snapshots, and VCS events.
- Patch stacks and reviews.
- Project spaces and rooms.
- Room events, voice/screen session metadata, project feeds, maintainer broadcasts, reputation events, and trust cards.
- Project charters, governance modes, maintainer council summaries, role grants, delegated authority summaries, governance proposals, governance signals, objections, decision records, sensitive action approvals, succession summaries, ownership transfer records, governance disputes/appeals, and public governance summaries.
- Task cards, task status, task links, task boards, group LLM sessions, session prompts, session proposals, consensus votes, project memory sources, agent citations, and published AI artifacts.
- Workflow specs, workflow runs, workflow steps, runners, runner leases, secret leases, environments, deployments, rollback proposals, artifacts, logs, caches, releases, attestations, release provenance, and runner health.
- Native package namespaces, packages, versions, artifacts, digests, dependencies, publish policies, install records, container images, image layers, SBOM documents, signatures, signing identities, transparency-log-style records, build/release provenance, supply-chain attestations, public advisories, affected ranges, vulnerability findings, license metadata, package retention/yank state, package mirror records, and supply-chain gate results.
- Node fleets, node operator profiles, node controller status, repo appliance health, resource samples, telemetry policy, telemetry sinks, metrics, logs, traces, alert rules, alert events, incidents, runbooks, remediation actions, automation policies, update channels, rollout plans, backup plans, backup snapshots, restore jobs, capacity plans, autoscale policies, placement decisions, quota pressure events, status pages, dependency status, SLO policies, error budgets, chaos drills, and ops audit events.
- Agents and tool permissions.
- Agent mentions, cited context records, and proposed tasks.
- Marketplace vendors, verification, listings, listing versions, plans, prices, orders, escrow holds, payment intents, refunds, disputes, payouts, tax profiles, invoices, vendor statements, entitlements, install grants, usage meters, usage records, revenue share, webhooks, bounties, and private catalog commerce policy.
- Moderation cases, reports, evidence metadata, decisions, labels, appeals, actions, audit events, blocks, allowlists, rate limits, defederation records, marketplace safety actions, trust lists, and transparency summaries.
- Enterprise root, node policy, and federation permissions.
- Enterprise identity links, SSO provider metadata, SCIM user/group metadata, enterprise group mappings, and identity boundary events.
- Customer root key metadata, node key metadata, rotation records, revocation records, and data-boundary events.
- Deployment custody modes, private mesh policy, AI endpoint policy, retention/legal hold state, discovery matter state, break-glass events, private catalog approvals, and trust evidence bundle manifests.
- Repo appliances, node controllers, resource budgets, endpoint hints, public pointer records, outage modes, marketplace capacity offers, capacity trust tiers, private mesh relay policy, and repo appliance events.

Federation modes:

- **Public:** Public projects and profiles are discoverable and followable through AT-compatible records, public app views, and signed repo appliance pointers.
- **Private Mesh:** Enterprise-controlled repo appliances exchange private data using AT-compatible repos, lexicons, and firehose-style sync inside enterprise-controlled relays with encrypted payload references and root policy.
- **Hosted Private:** Official hosted private tenants store private data inside the hosted service boundary.
- **Air-Gapped:** Nodes run without public federation and can import updates through controlled channels.

Records-plus-blobs rule:

- Public metadata, project identity, social events, moderation labels, feed records, and pointer records should be AT-compatible records where practical.
- Large VCS contents, package artifacts, release artifacts, container image layers, generated SBOMs, logs, encrypted chat payloads, private advisories, AI-context packages, and binaries should be content-addressed blobs referenced from records.
- Official cloud may store `PublicPointerRecord`, `RepoEndpointHint`, and public package/advisory metadata for public discovery, but it must not proxy private repo, package, or advisory payloads by default.
- Browser and CLI clients should resolve signed endpoint hints, then connect directly to the repo appliance or a customer-approved relay.

Repo appliance outage mode:

- `ApplianceOutageMode` identifies local, peer-direct, official-cloud-dependent, and marketplace-dependent capabilities.
- During official cloud outages, repo appliances should continue serving repo web UI, native VCS history, patch stacks, rooms, local search, releases, direct federation, and existing auth sessions.
- Features that depend on official global discovery, billing, public app views, or unavailable marketplace providers should degrade visibly in web and CLI.

## Repo Authority

Enterprise-root authority is the V1 model for regulated customers.

For public projects:

- A project has a home repo appliance supervised by a node controller.
- Maintainers define project governance.
- Maintainer councils and project charters define who can approve sensitive actions.
- Mirrors and followers can replicate authorized public data.
- Maintainers apply accepted patch stacks into signed canonical snapshots.
- Portable forks can diverge, preserve provenance, federate independently, and propose graph-level changes upstream.
- Repo appliance migration requires signed maintainer/root action and preserves owner-domain pointers, signed graph history, resource policy, federation state, and trust evidence.

For enterprise projects:

- Enterprise root decides authoritative node controller and repo appliance ownership.
- Project writes require root-approved identity and policy.
- `EnterpriseGovernancePolicy` governs private charters, maintainer council policy, sensitive approvals, succession, disputes, retention, and eDiscovery.
- Node or repo appliance migration requires root-approved key and policy transitions.

## Enterprise Trust Model

Enterprise trust is modeled as signed policy and evidence objects instead of a separate compliance spreadsheet.

Core object categories:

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

Deployment custody modes define where private data may be stored, decrypted, processed, relayed, indexed, exported, or sent to AI:

- Hosted private tenant.
- Customer-owned node.
- Enterprise private mesh.
- Marketplace node under enterprise approval.
- Air-gapped node.
- Hybrid public/private project.

Every private data movement should create a `DataBoundaryEvent` that can be linked to actor identity, node, project, room, task card, governance decision, package, advisory, artifact, runner, AI endpoint, key, policy, and custody mode. Enterprise app views can project those events into a searchable `DataMap` and signed `TrustEvidenceBundle` exports.

`PrivateCatalog` policy gates marketplace use for enterprises. Agents, runners, social bots, node operators, capacity offers, paid communities, integrations, native packages, and package-producing repo apps cannot touch enterprise-private data unless approved into the customer's catalog and allowed by project, room, runner, AI, commerce, payment-provider, supply-chain, license, and data-classification policy.

## Encryption And Key Management

Private data should be protected at multiple layers:

- Client-side or end-to-end protection where feasible.
- Node-side encryption at rest.
- Customer root keys as the top-level customer-controlled wrapping authority.
- Node keys governed by enterprise root and customer root key policy.
- Customer-chosen keys.
- Platform-provided wrapping keys where customers opt in.
- Separate keys for repos, rooms, artifacts, backups, AI-context packages, exports, secrets, and audit material where practical.
- Key rotation and revocation.
- Recovery procedures governed by customer policy.

Private payloads should not be visible to relays or unrelated app views.

## AI Boundary

AI processing follows customer trust choices.

Supported AI execution locations:

- Customer node-local model endpoint.
- Customer-approved external model endpoint.
- Official hosted AI only when explicitly enabled.
- Public-project hosted AI for public context.

AI context rules:

- Agents receive scoped context, not blanket node access.
- Private context access is allowed only through `AiEndpointPolicy`.
- Private context access creates `DataBoundaryEvent` records and audit records.
- Agents cite repo, room, run, or artifact sources.
- Write operations become proposed actions.
- Destructive or sensitive operations require policy approval.

## Runner Architecture

Runner types:

- Official hosted runners.
- Customer self-hosted runners.
- Marketplace runners.
- Air-gapped/private runners.
- Repo appliance local runners where policy and resource budget allow.

Runners must support:

- MicroVM-style isolation for hosted, marketplace, and untrusted jobs.
- Container or process isolation for trusted self-hosted and repo-appliance-local jobs when policy allows.
- Scoped `RunnerLease` allocation.
- Scoped `SecretLease` injection.
- Artifact upload.
- Log streaming.
- Cache records.
- Attestations.
- Workload class enforcement.
- Marketplace billing/usage accounting.
- Enterprise allowlists.
- Agent-assisted diagnosis.

Marketplace CPU/GPU/storage capacity is trust-tiered. Unverified offers are temporary and unsafe by default; verified, enterprise-approved, or private-catalog-approved capacity can be used more deeply only when workload class, attestation, policy, and data boundary rules allow it.

## Marketplace Payments And Vendor Model

The V1 marketplace supports agents, social bots, runners, node operators, trust-tiered capacity, paid project communities, bounties, and paid work with one vendor/payment model.

Core object categories:

- Vendor account, verification, and trust-tier objects.
- Listing, listing version, listing review, plan, price, and revenue-share objects.
- Order, payment intent, escrow hold, refund, dispute, payout, tax profile, invoice, and vendor statement objects.
- Entitlement, install grant, usage meter, and usage record objects.
- Private catalog commerce policy, marketplace webhook, and marketplace audit objects.

Public marketplace commerce uses platform-managed fiat payment providers, escrow, refunds, disputes, payout holds, and vendor statements. V1 does not support crypto, stablecoin, or custom custody.

Private and customer-operated nodes can use approved local fiat payment providers or disable commerce. When enterprise-private data is involved, marketplace orders, installs, usage records, runner leases, agent use, bot use, node-operator activity, and payout-relevant events should emit `DataBoundaryEvent` records as well as `MarketplaceAuditEvent` records.

Paid or installable public listings require completed `VendorVerification` before publication. Listings can exist as drafts or non-installable/unpaid public profiles while verification is pending.

`Entitlement` and `InstallGrant` checks must fail closed when order status, escrow state, payment provider, trust tier, private catalog approval, listing version, or commerce policy is invalid.

Usage-based products must emit signed `UsageRecord` events before invoice, statement, payout, or revenue-share calculation. Metered products include runner minutes, CPU/GPU/storage capacity, agent calls, bot usage, node hosting, artifact/cache usage, and paid community access.

## Event And Audit Model

All meaningful actions emit events:

- Identity events.
- Auth, session, device, CLI token, token revocation, signing key, organization, membership, capability grant, policy decision, service identity, SSO, SCIM, and identity boundary events.
- VCS events.
- Patch/review events.
- Room/chat events.
- Voice/screen session events.
- Project feed events.
- Docs authoring, revision, snapshot, publish request, review, knowledge source, citation, visibility, moderation, tombstone, and audit events.
- Notification, inbox, attention routing, digest, read, dismiss, mute, watch, delivery-failure, and notification audit events.
- Task card events.
- Group LLM session events.
- Consensus vote events.
- Governance proposal, signal, objection, decision, approval, succession, ownership transfer, dispute, appeal, summary, and audit events.
- Project memory events.
- Reputation events.
- Discovery index, embedding, query, result, ranking, saved search, watchlist, research collection, deletion, visibility-change, and audit events.
- CI/runner events.
- Agent/tool events.
- Agent mention events.
- Marketplace vendor, listing, order, escrow, payment, entitlement, usage, invoice, payout, tax, dispute, webhook, and audit events.
- Repo app manifest, package, install, update, permission, capability grant, UI contribution, full-UI grant, host API call, app storage, webhook delivery, SDK compatibility, and audit events.
- Native package, package version, package artifact, package digest, package install, container image, SBOM, signature, signing identity, transparency-log, provenance, attestation, advisory, vulnerability finding, remediation task, security exception, license, compliance review, supply-chain gate, package retention, package mirror, package boundary, and supply-chain audit events.
- Workflow spec and workflow run events.
- Workflow step, artifact, log, cache, attestation, release provenance, deployment, rollback, runner lease, secret lease, environment approval, and runner health events.
- Node fleet, controller status, repo appliance health, telemetry, alert, incident, runbook, remediation, update, backup, restore, autoscale, placement, quota pressure, status, SLO, error-budget, chaos drill, and ops audit events.
- Moderation events.
- Admin/policy events.
- Federation events.
- Repo appliance lifecycle, routing, quota, health, and outage events.
- Public pointer and endpoint hint events.
- Marketplace capacity offer, allocation, attestation, expiry, and trust-tier events.
- Data boundary events.
- Key rotation and revocation events.
- eDiscovery, retention, legal hold, export, and deletion-exception events.
- Break-glass grant, approval, access, alert, and expiry events.
- Private catalog approval and installation events.
- Sensitive action gate evaluation events.

Enterprise audit logs must be append-only or tamper-evident, exportable, queryable, and retention-aware.

## Data Flow Examples

### Public Identity And CLI Auth

1. User creates an `Account` and `PublicIdentity` with an `IdentityHandle`, stable ID, and initial `IdentityKey`.
2. Web auth registers a passkey and creates a `Session` and `Device` record.
3. CLI starts a `DeviceAuthorization` flow and receives a scoped `CliToken` bound to device, node, expiry, and capability scope.
4. User signs a VCS, room, governance, or marketplace action with the current identity key or token-bound signing flow.
5. Repo appliance verifies identity handle, stable ID, key state, token scope, capability grant, and revocation state.
6. Auth, key use, token issue, and policy decisions emit `AuthAuditEvent` and `PermissionAuditEvent` records.

### Public Patch Stack

1. Contributor creates local `ChangeObject` records and arranges a `PatchStack`, even while offline.
2. CLI verifies the contributor's current `IdentityKey`, `CliToken`, and capability grants.
3. Contributor resolves a signed `RepoEndpointHint` and connects directly to the home repo appliance or an approved relay.
4. Contributor syncs signed content objects and `VcsEvent` records to the repo appliance.
5. Contributor appliance signs and publishes stack metadata as AT-compatible records plus blob references where practical.
6. Home repo appliance receives the patch stack through federation.
7. Project room receives an activity update.
8. CI runs on approved runners or trust-tiered marketplace capacity for each patch and the stack.
9. Maintainers review and apply the stack into a signed `CanonicalSnapshot`.
10. Public app views index the accepted changes and release activity from public records.

### Portable Fork Contribution

1. Contributor creates a `PortableFork` with signed `ForkProvenance`.
2. Fork runs on its own repo appliance with its own resource budget and endpoint hints.
3. Fork diverges with its own change graph, patch stacks, rooms, and releases.
4. Fork federates public graph metadata according to visibility.
5. Contributor proposes graph-level changes upstream.
6. Upstream maintainers review the proposed patch stack and provenance.
7. Accepted changes become part of an upstream maintainer-signed snapshot.

### Repo Appliance Direct Access

1. User opens an official public project URL or CLI project reference.
2. Official discovery returns a signed `PublicPointerRecord` and `RepoEndpointHint`.
3. Browser or CLI verifies the hint and connects directly to the repo appliance or customer-approved relay.
4. Repo appliance serves web UI, VCS history, rooms, releases, and local search from its owner-controlled domain/subdomain.
5. Private payloads stay between client, repo appliance, and approved relays; official cloud is not in the private data path.

### Public Project Knowledge Search

1. A public repo appliance publishes permitted project metadata and project knowledge source records.
2. Public discovery app views validate visibility, source version, moderation state, and trust labels before indexing.
3. Official embedding jobs process only public `ProjectKnowledgeSource` and `DocsKnowledgeSource` records allowed by `EmbeddingPolicy`.
4. `SearchDocument` and `EmbeddingRecord` records store source, version, visibility, deletion/moderation state, and provenance.
5. User searches for a project, contribution opportunity, or project research answer.
6. Trust/work ranking combines accepted patch stacks, releases, bounties, broadcasts, reputation, trust labels, freshness, and moderation state.
7. Results return citations to source records and signed endpoint hints when repo access should route directly to a repo appliance.
8. If a source is hidden, deleted, restricted, moderated, or defederated, `IndexDeletionRecord` records remove or demote derived search documents and embeddings.

### Project Docs Publish

1. Contributor creates a `DocsDraft` in web or CLI and links it to a task card, room thread, patch stack, release, package, or governance proposal.
2. Repo appliance renders a preview and records `DocsRevision` history.
3. Reviewers comment or approve through `DocsReview`; important docs can require `SensitiveActionGate` approval.
4. Publishing creates or updates a living `DocsPage`, and may also create a signed `DocsSnapshot` linked to a release, package, patch stack, or canonical snapshot.
5. If visibility allows, the repo appliance publishes public docs metadata, `DocsKnowledgeSource` records, citations, endpoint hints, and tombstones as federated pointer records.
6. Search and AI memory consume only approved docs knowledge sources; private docs payloads stay under repo appliance, node, hosted tenant, private mesh, or enterprise-root custody.
7. Publish, review, visibility, citation, moderation, and tombstone changes emit `DocsAuditEvent` records and notification source events.

### Official Cloud Outage

1. Official discovery or global app views become unavailable.
2. Users open the owner-controlled repo appliance domain or use cached signed endpoint hints in CLI.
3. Repo appliance enters `ApplianceOutageMode`.
4. Repo-local core continues: web UI, VCS history, patch stacks, rooms, local search, releases, direct federation, and existing auth sessions.
5. Official-cloud-dependent discovery, billing, global app views, or unavailable marketplace features are shown as degraded.

### Repo App Install

1. Repo owner or node admin selects a private repo app or verified marketplace repo app.
2. Node verifies `RepoAppPackage` signatures, manifest compatibility, vendor/listing review state, and private catalog policy where applicable.
3. User approves declared permissions, UI contributions, resource budget, event subscriptions, and update policy.
4. Node creates `RepoAppInstall`, `RepoAppCapabilityGrant`, `AppStorageNamespace`, and `AppResourceBudget` records.
5. Repo appliance loads the signed `WasmAppModule` through the sandboxed host API boundary.
6. Web app renders approved tabs, panels, actions, scoped CSS/theme assets, or elevated full-UI control when a valid `FullUiControlGrant` exists.
7. App reads scoped data or requests writes through policy-gated host APIs.
8. Installs, access, writes, UI grants, webhook delivery, failures, and removal emit `RepoAppAuditEvent` records and `DataBoundaryEvent` records when private/enterprise data is involved.

### Private Enterprise AI Question

1. User asks an agent a question in a private project room.
2. The customer node checks identity, room access, repo access, and `AiEndpointPolicy`.
3. Context is decrypted inside the approved customer boundary.
4. The customer-approved LLM endpoint processes the request.
5. The answer cites scoped sources.
6. The node emits `DataBoundaryEvent` records for context access and model endpoint use.
7. The audit log records context access and model endpoint use.
8. Official cloud receives nothing unless the customer explicitly configured hosted private processing.

### Enterprise Boundary Proof

1. Admin opens the enterprise `DataMap` for a private project.
2. The app view shows authorized nodes, rooms, artifacts, relays, runners, AI endpoints, keys, regions, exports, and data flows.
3. Admin queries the `BoundaryLedger` for a time range, project, room, task card, artifact, runner, or AI endpoint.
4. Ledger results show signed `DataBoundaryEvent` records with actor, node, policy, key, custody mode, and approval metadata.
5. Admin exports a signed `TrustEvidenceBundle` for audit or discovery.
6. The evidence bundle includes ledger checkpoints, key metadata, AI endpoint policy records, runner records, relay records, retention/legal hold state, exports, break-glass grants, and policy exceptions.

### Mentioned Agent In A Public Room

1. User mentions a repo-aware agent in a project room.
2. Home node creates an `AgentMention` record with room, actor, project, allowed context, and policy.
3. Agent reads only permitted public room and project context.
4. Agent responds with cited context.
5. If code work is needed, the agent creates a proposed task or patch stack rather than applying changes.
6. Project feed records the agent activity when visibility allows.

### Shared LLM Session Around A Task Card

1. Room member creates a `TaskCard` and links it to a room.
2. A permitted room-role facilitator starts a `GroupLlmSession`.
3. Participants submit prompts; the facilitator queues or rejects them.
4. Agent reads only approved scoped context and curated project memory.
5. Agent returns cited answers and `SessionProposal` objects.
6. Room members vote through `ConsensusVote` records.
7. Approved proposals become `PublishedAiArtifact` records.
8. Room timeline records card creation, prompts, responses, votes, decisions, and follow-up tasks.
9. Public sessions federate only when visibility allows; private enterprise sessions stay inside authorized nodes.

### Project-First Feed Event

1. A maintainer publishes a release, accepts a patch stack, opens a bounty, starts a room session, posts a broadcast, starts a workflow run, creates a deployment record, or opens a rollback proposal.
2. Node emits a signed source event.
3. Feed app view indexes the event for followers that can see it.
4. Federated nodes receive only events allowed by project and node visibility.
5. Private enterprise feed events remain inside the customer boundary.

### Metadata-Minimal Notification

1. A source event occurs, such as a room mention, review request, CI failure, deploy approval, governance gate, marketplace dispute, moderation case, identity alert, or node incident.
2. The source node validates visibility, capability policy, notification preferences, mute rules, trust labels, rate limits, moderation state, and enterprise notification policy.
3. Node creates a derived `Notification` and signed `NotificationPointer` that reference the canonical source object.
4. Cross-node or official app-view records contain only pointer, event type, urgency, redacted summary, visibility, endpoint hints, and tombstone metadata.
5. User opens the notification from the unified inbox, project inbox, org inbox, or CLI.
6. Client verifies the signed pointer and endpoint hint, then fetches details directly from the authorized repo appliance, node, hosted tenant, private mesh, or enterprise app view.
7. Read, dismiss, mute, digest, escalation, and delivery-failure state emit signed `NotificationAuditEvent` records.

### Governed Sensitive Action

1. A maintainer or authorized contributor proposes a governed action such as release, package publish, domain change, bounty payout, marketplace install, moderation delegation, or maintainer role change.
2. Repo appliance creates a `GovernanceProposal` linked to the relevant room thread, task card, patch stack, release, bounty, marketplace listing, or domain record.
3. Maintainers record signals, objections, amendments, and final approval according to `GovernancePolicy`.
4. The approved proposal produces a maintainer-signed `DecisionRecord` and `GovernanceApproval`.
5. The downstream service evaluates `SensitiveActionGate` before executing the action.
6. Public projects federate only the permitted `GovernanceSummaryRecord`; private and enterprise evidence remains under root/custody policy.
7. Audit logs and boundary ledger records link the governed action to the decision and approvers.

### Marketplace Runner Use

1. Project selects a marketplace runner.
2. Node controller and repo appliance check runner `ServiceIdentity`, entitlement, install grant, enterprise allowlist, `PrivateCatalog` approval, `CapacityTrustTier`, runner trust metadata, and capability grants.
3. Scheduler issues a scoped `RunnerLease`.
4. Secret broker issues only approved `SecretLease` grants.
5. Workflow job is dispatched with declared permissions and workload class.
6. Runner streams `WorkflowLog` records and `BuildArtifact` objects back to the repo appliance.
7. Runner storage, secret access, artifact upload, and marketplace usage emit `DataBoundaryEvent` records when enterprise-private data is involved.
8. Signed `UsageRecord` events drive invoice, vendor statement, revenue share, and payout.
9. `BuildAttestation` and `ReleaseProvenance` records are linked to the patch stack or release.

### Marketplace Paid Install

1. Vendor submits a paid or installable listing and completes `VendorVerification`.
2. Marketplace reviews the listing version, permission manifest, pricing, trust tier, and safety status.
3. Project governance and enterprise/private catalog policy are evaluated when the project charter or customer policy requires approval.
4. Buyer selects a plan and creates an `Order`.
5. Public marketplace uses platform-managed fiat escrow; private/customer node commerce uses an approved local provider or fails closed if commerce is disabled.
6. Valid payment and policy create scoped `Entitlement` and `InstallGrant` records.
7. Repo appliance, node controller, or project space installs the agent, bot, repo app, runner, capacity offer, paid room tier, or node operator service only within the grant scope.
8. Usage-based products emit signed `UsageRecord` events.
9. Invoices, vendor statements, marketplace fees, refunds, disputes, payout holds, and payouts reconcile from orders, escrow, usage, governance approvals, and provider records.

### Task-Card Driven Deployment

1. Maintainer or trusted contributor creates a task card for deployment.
2. Task card references a signed `WorkflowSpec` and target `Environment`.
3. CI runs on the patch, stack, snapshot, or release candidate.
4. Environment policy checks required reviewers, task/room consensus settings, governance approval requirements, secret scopes, runner trust tier, and data residency.
5. Approved deployment executes through generic command, SSH/bare-metal, container, or Kubernetes executor.
6. Repo appliance records `DeploymentRecord`, artifacts, logs, approvals, attestations, and release provenance.
7. Rollback requires a `RollbackProposal` linked to the deployment record unless policy allows emergency break-glass workflow.

### Native Package Publish

1. Maintainer or release task card proposes publishing a native package version, release artifact, or container image.
2. Workflow execution resolves to a signed `WorkflowSpec` and runs from the approved patch stack or signed release snapshot.
3. `PackagePublishDecision` and `SensitiveActionGate` approval are checked if the project charter requires governance approval.
4. CI generates digests, SBOMs, signatures, provenance, attestations, vulnerability findings, and license metadata.
5. `SupplyChainGate` checks signatures, SBOM completeness, provenance, advisories, vulnerability policy, license policy, package publish policy, governance approval, and private catalog requirements.
6. If gates pass, the repo appliance stores and serves content-addressed package artifacts, container layers, SBOMs, signatures, provenance, and advisory metadata.
7. Official discovery receives only public package/advisory metadata and signed pointers unless hosted package storage was explicitly enabled.
8. Package publish, install, scan, advisory, exception, gate, governance, export, and private boundary events emit signed supply-chain audit records and boundary ledger records where required.
