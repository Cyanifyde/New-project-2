# Feature Specification

## Product Shape

V1 is a federated developer network with these primary surfaces:

- Native VCS and patch stacks.
- Identity, authentication, organizations, signing keys, and capability policy.
- Repo appliance federation and node controllers.
- Project spaces and full community chat.
- Project docs, knowledge authoring, API docs, runbooks, RFCs, and published knowledge sources.
- Project governance, RFCs, maintainer councils, sensitive action gates, and succession.
- Repo-aware LLM agents and ops swarm.
- Task-card driven CI/CD, runners, deployment, and release workflows.
- Native packages, release/container artifact security, advisories, SBOMs, provenance, and license compliance.
- Enterprise control plane and private nodes.
- Marketplace for bounties, agents, bots, runners, node operators, and trust-tiered capacity.
- Unified in-app inbox, notifications, and attention routing.
- Public discovery, social graph, reputation, and moderation.

V1 has a 24-month build horizon. V2 expands depth, scale, automation, and ecosystem maturity after the core network proves itself.

## V1 Feature Matrix

| Area | V1 Features | Exclusions In V1 |
| --- | --- | --- |
| Native VCS | Change graph, content-addressed objects, signed VCS events, local-first work, explicit patch updates/rebase, maintainer snapshots, portable forks, signed release snapshots | Git bridge, GitHub-compatible API, Git import/export unless strategy changes |
| Identity, Auth, Organizations, And Permissions | V1 P0 portable public identity, passkeys-first auth, CLI/device auth, actor signing keys, orgs/teams, project membership, service identities, capability grants, enterprise SSO bridge, SCIM, identity federation, and auth/boundary audit events | Password-first public auth, mandatory real-name identity, or role-only authorization as the core model |
| Patch Stacks | First-class ordered patch stacks, dependencies, review status per patch, CI status per patch/stack, explicit updates, maintainer apply into snapshots | Full Gerrit/Graphite parity |
| Project Spaces | Project home, project-first feed, maintainers, roadmap, releases, contribution calls, bounty board, linked rooms, contributor onboarding, trust cards | Generic marketing-site builder |
| Project Docs And Knowledge Authoring | V1 P1 docs spaces, hybrid living/versioned docs, web/CLI authoring, task-card review publishing, project knowledge sources, API/package docs, RFCs, ADRs, runbooks, docs assets, federated public docs, private docs boundaries, moderation/governance, and docs notifications | General-purpose CMS, external docs-hosting parity, or official-cloud default custody for private docs payloads |
| Project Governance | V1 P1 project charters, maintainer councils, delegated authority, RFC/proposal workflow, maintainer-signed decision records, sensitive action gates, succession, ownership transfer, disputes, appeals, public summaries, and enterprise governance policy | Network-wide protocol governance, binding vote democracy as the default, or treating external governance docs as the source of truth |
| Community Chat | Realtime rooms, channels, threads, presence, pins, mentions, reactions, searchable history, moderation tools, optional voice/screen rooms, project-linked context | Consumer chat parity such as stickers, games, or broad lifestyle features |
| Collaborative AI Tasks | Universal task cards, group LLM sessions, room-role facilitation, citation-required answers, proposal-only outputs, room-consensus publishing, curated project memory | Generic chatbot threads, unapproved autonomous publishing, or personal memory as default |
| Repo-Aware LLMs | Mentioned scoped agents, context citations, Q&A, patch proposals, task proposals, CI diagnosis, room summarization, policy-gated writes | Always-listening room assistants or unrestricted autonomous merge/deploy |
| Ops Swarm | Runner health, workflow triage, node health, incident tasks, deployment tasks, patch work, approval workflows | Fully autonomous production operations without approval |
| Node Ops, Observability, And SRE | Node operator console, repo appliance health, metrics/logs/traces, telemetry policy, alerts, incidents, policy-gated runbooks, updates/rollouts, backups/restores, capacity planning, autoscaling, status pages, SLOs, chaos drills, and fleet optimization | Always-on official telemetry for private nodes or high-risk remediation without approval |
| Federation | Repo appliance per repo, node controller per node, AT-compatible public records where practical, records plus blobs, signed endpoint hints, direct browser/CLI routing, owner domains, encrypted relays, public/private modes, enterprise-root authority | ActivityPub/ForgeFed compatibility, Git federation, or official-server proxying of private repo/package/advisory payloads |
| Enterprise | SSO/OIDC/SAML, SCIM, RBAC/ABAC, data boundary ledger, customer root keys, enterprise data map, audit logs, retention, eDiscovery, legal hold, break-glass, AI endpoint allowlists, private marketplace catalogs, data residency, compliance reporting | Formal certification completion as a launch blocker |
| CI/CD | Task-card driven workflow runs, signed versioned workflow specs, patch-stack CI, permissioned command steps, isolated runners, scoped secret leases, artifacts, logs, cache, full CD core, environments, deployment records, rollback proposals, attestations, release provenance | Full first-party cloud-provider deployment suite or automatic production deploys by default |
| Native Packages And Supply Chain | V1 P1 native package registry, repo-appliance package custody, release/container artifact security, SBOM generation/import, dependency graphs, public/private advisories, vulnerability findings, license compliance, provenance, signatures, supply-chain gates, and package boundary events | Full npm/crates/Maven/NuGet/PyPI parity, proxying every external package ecosystem, or official-cloud default custody for private package payloads |
| Marketplace | Bounties, paid project work, agents, social bots, repo apps, runners, node operators, trust-tiered CPU/GPU/storage capacity, paid communities, vendor verification, fiat-only hybrid escrow, pricing/plans, entitlements, usage metering, payouts, tax profiles, private catalog commerce, trust-aware marketplace discovery, reviews, trust verification, disputes, and vendor analytics | Broad app-store parity, crypto/stablecoin payments, custom custody, or treating unverified marketplace capacity as canonical private storage |
| Inbox And Notifications | V1 P1 unified in-app inbox, notification preferences, actionable notifications, project/org inbox views, metadata-minimal federation, repo-appliance detail fetch, notification audit events, attention routing, digests, abuse controls, and enterprise notification policy | Email, mobile push, SMS, desktop notifications, or notification records that duplicate canonical business truth |
| Search, Reputation, And Discovery | Project-first feeds, project follows, project search, semantic public project knowledge search, contribution matching, trust/work ranking, proof-of-work reputation, maintainer endorsements, contribution history, trust cards, saved searches, research collections, open discovery app views, and discovery analytics | People-first or topic-first social network as the primary V1 discovery model, raw-popularity ranking, generic web-scale search, or official embeddings for private content by default |
| Moderation, Trust, And Safety | Layered moderation control plane, report/case queue, room/project enforcement, federation trust labels, anti-spam/rate limits, private evidence boundaries, marketplace safety actions, reputation-abuse defense, appeals, auditability, moderator workspaces, safety automations, and transparency reports | Solving all public-network abuse at launch or centralizing private customer-node moderation payloads |
| Developer Extensibility | Sandboxed WASM repo apps, signed manifests, capability grants, scoped UI contributions, elevated full-UI grants, policy-gated writes, stable core extension APIs, webhooks/event streams, Rust reference SDK, CLI developer tooling, test harnesses, and private/verified marketplace distribution | Native node plugins, unrestricted global UI/script injection, unreviewed public full-UI apps, or unstable core APIs as the only V1 integration path |
| Clients | Web app and native CLI | IDE plugins, mobile app, desktop sync app |
| Implementation Language | Rust for all first-party production runtime code, including node services, native VCS, CLI, relays, runners, agents, web backend, and WebAssembly web client logic | Mixed-language services, TypeScript/Node services, Python services, JVM services, Go services, or nightly-only Rust features |

## Language Standard

V1 should standardize on Rust as the single first-party production language.

Rust is the right default for this product because the hardest parts are systems problems: native VCS storage, signed object integrity, encryption, relay transport, runner isolation, CLI behavior, node services, policy enforcement, and long-lived enterprise infrastructure.

Language rules:

- Use stable Rust only.
- Pin the toolchain in the repo and update it intentionally at release boundaries.
- Use one Rust workspace for first-party runtime components.
- Keep unsafe Rust forbidden by default and require explicit security review for any exception.
- Prefer small, boring Rust crates with stable maintenance records.
- Treat generated JavaScript or WebAssembly glue as build output, not a hand-authored product language.
- Treat third-party WASM repo apps as sandboxed extension packages, not first-party runtime code or a reason to add polyglot services.
- Allow Markdown, TOML, YAML, SQL migrations, protocol schemas, and CSS as data/configuration assets, not separate application stacks.
- Do not introduce TypeScript, Node, Python, JVM, Go, Ruby, or other production services in V1.
- Test tooling may use shell scripts only when they wrap Rust binaries or standard system tools; any substantial test harness should be Rust.

## Identity, Auth, Organizations, And Permissions

V1 identity is a P0 platform layer. VCS signatures, federation, governance, CI/CD, marketplace installs, moderation, repo apps, node operations, and enterprise controls all depend on it.

Core objects:

- `Account`, `PublicIdentity`, `IdentityHandle`, `IdentityKey`, `VerifiedLink`, `Session`, `Device`, `RecoveryMethod`, and `AuthAuditEvent`.
- `Organization`, `Team`, `Membership`, `Invitation`, `ProjectMembership`, `Role`, `CapabilityGrant`, `PolicyDecision`, and `PermissionAuditEvent`.
- `ServiceIdentity`, `AgentIdentity`, `RepoAppIdentity`, `RunnerIdentity`, `NodeIdentity`, `CliToken`, `DeviceAuthorization`, and `TokenRevocation`.
- `EnterpriseIdentityLink`, `SsoProvider`, `ScimUser`, `ScimGroup`, `EnterpriseGroupMapping`, and `IdentityBoundaryEvent`.

V1 behavior:

- Public users have AT-style portable handles, stable IDs, profile metadata, public signing keys, optional verified links, and pseudonymous participation.
- Web authentication is passkeys-first with recovery methods, session/device management, lockout, and step-up auth for sensitive actions.
- Native CLI authentication uses device authorization, scoped tokens, token binding, expiry, revocation, and node switching.
- Users, orgs, agents, repo apps, runners, nodes, and marketplace tools sign actions with scoped keys that support rotation and revocation.
- Organizations support members, teams, invitations, project membership, ownership, and audit logs.
- Capability policy combines roles, attributes, object-scoped policy, signed grants, expiry, delegation, and denial reasons.
- Project roles such as maintainer, contributor, moderator, auditor, bot, agent, app, runner, and guest map to capability grants.
- Enterprise identity supports OIDC/SAML SSO, SCIM lifecycle, group mapping, and optional public/private identity linking without merging private activity into public profiles.
- Login, token, key, grant, SSO, SCIM, revocation, and enterprise boundary events emit signed audit records.

## Native VCS

The native VCS is designed for signed, federated, social software history rather than Git compatibility. It replaces branches, commits, and pull requests with a change graph, patch stacks, explicit patch updates, and maintainer-signed snapshots.

Core objects:

- **Project:** The root object containing code history, project space, identity, policy, releases, and federation metadata.
- **ProjectGraph:** Signed graph of project changes, snapshots, forks, and provenance.
- **ChangeObject:** A typed content change with author identity, signatures, dependencies, and review state.
- **ChangeDependency:** Explicit dependency from one change to another.
- **PatchStack:** An ordered set of dependent changes intended to be reviewed and applied together or progressively.
- **StackOrder:** Signed ordering metadata for a patch stack.
- **StackReview:** Review record attached to a patch or stack.
- **StackCheck:** CI/check record attached to a patch or stack.
- **PatchUpdate:** Explicit update/rebase operation that supersedes a prior patch version without erasing history.
- **ConflictRecord:** Structured conflict requiring user resolution before review/apply can continue.
- **CanonicalSnapshot:** Maintainer-signed project state on the project home node.
- **PortableFork:** Federated project copy that can diverge, preserve provenance, and propose graph-level changes upstream.
- **ForkProvenance:** Signed relationship between a fork and its source graph.
- **ReleaseSnapshot:** Signed release state containing a snapshot, artifacts, changelog, attestations, SBOM, and linked accepted patch stacks.
- **VcsEvent:** Signed append-only event for review, CI, social, policy, sync, fork, release, and apply history.
- **Snapshot:** A reproducible project state assembled from accepted changes.
- **Artifact:** A build, release asset, attestation, SBOM, package, container image, notice file, or generated output tied to a snapshot.
- **Conversation Link:** A signed reference from code history to room threads, proposals, reviews, or maintainer decisions.
- **Federation Record:** Signed metadata describing which nodes hold, mirror, relay, or govern the project.
- **Actor Reference:** Signed reference to a user, organization, service identity, agent, runner, repo app, or node identity with verified signing key state.

V1 behavior:

- Create projects natively from the web or CLI.
- Support the same P0 VCS flows in both CLI and web: create project, create change, inspect graph, add dependency, build stack, reorder stack, run checks, request review, update/rebase, resolve conflict, apply stack, create snapshot, sync, and inspect history.
- Let users edit, create changes, arrange stacks, and run local checks offline, then sync later.
- Store content, changes, snapshots, and artifacts as content-addressed objects.
- Store review, social, policy, sync, fork, release, and apply history as signed append-only VCS events.
- Sync project state between authorized nodes.
- Verify actor identity and signing key state before accepting signed VCS events.
- Create, amend, split, reorder, and retire patch stacks.
- Preserve review history through explicit patch update/rebase operations.
- Review individual patches and entire stacks.
- Run CI against patches, stacks, and snapshots.
- Apply accepted stacks into maintainer-signed canonical snapshots.
- Support portable forks that can diverge, preserve provenance, federate independently, and propose graph-level changes upstream.
- Create signed release snapshots with artifacts, changelog, attestations, SBOM, and linked accepted patch stacks.
- Preserve social and review context as linked project history.

## Repo Appliance Federation

V1 federation is built around one isolated repo appliance process per repo, supervised by one node controller per node. Official hosted repos use the same appliance model with managed defaults.

Core objects:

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
- `NodeControllerStatus`: controller version, health, update state, queue state, resource state, policy state, and connectivity.
- `RepoApplianceHealth`: appliance lifecycle, process, resource, routing, federation, storage, queue, room, VCS, CI/CD, and outage-mode status.
- `TelemetryPolicy`: operator policy for local-only telemetry, official aggregation, or approved third-party sinks.
- `Incident`: reliability case linked to alerts, appliances, endpoints, relays, runners, workflows, status pages, and task cards.
- `RemediationAction`: proposed or executed operational action governed by automation policy.
- `BackupSnapshot`: backup instance covering repo graph, blobs, rooms, tasks, CI/CD records, package records, package artifacts, marketplace records, audit logs, key metadata, and appliance config.
- `PlacementDecision`: signed decision to place, move, drain, or reject a workload.
- `StatusPage`: public, private, or enterprise status surface for node, repo, relay, runner, official-cloud, marketplace, and private-mesh dependencies.

P0 behavior:

- Creating a repo starts one constrained repo appliance; deleting a repo stops it and preserves required lifecycle/audit records.
- Each repo appliance serves web UI, native VCS history, patch stacks, rooms/chat, local feed/search, releases, native packages, release artifacts, container images, SBOMs, signatures, provenance, advisories, federation endpoints, and repo-local core workflows.
- One node controller per node starts/stops appliances, enforces resource budgets, signs endpoint hints, manages updates, checks health, and reports approved public pointer metadata.
- Node operator console shows controllers, repo appliances, domains, relays, runners, capacity, incidents, alerts, backups, updates, degraded features, SLOs, and status pages.
- Metrics, logs, and traces are queryable by node, repo appliance, route, workflow, runner, relay, marketplace capacity, and incident.
- Detailed telemetry is operator-choice: local-only, official aggregation, or approved third-party sink, with redaction and policy enforcement.
- Policy-gated runbooks can restart, drain, throttle, retry backups, clean caches, and reschedule runners; migration, deletion, key, and federation actions require explicit approval.
- Updates support signed channels, staged rollouts, canaries, compatibility checks, rollback, and air-gapped bundles.
- Backups and restores cover repo graph, blobs, rooms, tasks, CI/CD records, package records, package artifacts, marketplace records, audit logs, key metadata, and appliance config.
- Autoscaling and placement use resource budgets, trust tier, region, custody, policy, and cost.
- SLOs, error budgets, chaos drills, and fleet optimization are V1 node-operator capabilities.
- Repo appliances can bind to owner-controlled domains or subdomains.
- Official discovery stores signed public pointers, endpoint hints, and public package/advisory metadata, not private repo/package/advisory payloads.
- Browser and CLI clients connect directly to repo appliances or customer-approved relays after resolving signed endpoint hints.
- Repo local core remains available during official cloud outages: web UI, VCS history, patch stacks, rooms, local search, releases, direct federation, and existing auth sessions.
- Public federation uses AT-compatible records, lexicons, app views, relays, and firehose-style streams where practical.
- Large VCS data, package artifacts, release artifacts, container images, SBOMs, logs, encrypted chat payloads, media, and binaries use content-addressed blob/object storage referenced from records.
- Private enterprise meshes use AT-compatible repos, lexicons, and firehose-style sync inside enterprise-controlled relays with encrypted payload references and root policy.
- Marketplace CPU/GPU/storage capacity is trust-tiered and temporary unless verified and explicitly approved.
- Untrusted marketplace capacity cannot become the sole canonical private repo store.

## V1 Social Layer

The V1 social layer is project-first. Users follow projects, not a generic global timeline, and project spaces surface the work that matters: live rooms, releases, patch stacks, maintainer broadcasts, bounties, contribution calls, and agent activity.

Core social objects:

- `ProjectRoom`: realtime project room with visibility, permissions, retention, federation, moderation, and agent policy.
- `RoomThread`: threaded discussion inside a room.
- `RoomEvent`: message, edit, reaction, pin, moderation event, join/leave, agent response, or system event.
- `VoiceSession`: optional voice session attached to a room.
- `ScreenShareSession`: optional screen share session attached to a room.
- `ProjectFeedEvent`: project-first social activity event.
- `MaintainerBroadcast`: authoritative maintainer update that can be pinned and federated.
- `ReputationEvent`: auditable proof-of-work contribution signal.
- `TaskCard`: universal project work object.
- `GroupLlmSession`: facilitated multiuser LLM session attached to a room and task card.
- `ModerationAction`: signed action such as hide, lock, timeout, ban, label, block, or defederate.
- `Report`: abuse report for a user, project, room, node, marketplace listing, or agent.
- `Appeal`: moderation appeal with status and audit history.
- `AgentMention`: scoped request for an agent to answer or propose work inside a room.

P0 social features:

- Live project rooms with realtime text, threads, presence, pinned context, search, and links to patch stacks, bounties, releases, CI runs, and agents.
- Optional voice and screen rooms for live reviews, pairing, office hours, release sessions, and incident coordination.
- Mentioned repo-aware agents that respond only when invoked, cite scoped repo/room context, and propose tasks or patch stacks without applying changes.
- Universal task cards and shared LLM sessions for collaborative AI work.
- Project-first feeds for followed projects.
- Proof-of-work reputation from accepted patches, reviews, triage, docs, completed bounties, maintainer endorsements, and trusted moderation actions.
- Strong moderation with layered authority, reports/cases, room and project enforcement, anti-spam/rate limits, trust labels, blocklists, private evidence boundaries, marketplace safety actions, appeals, and signed auditability.

P1 social features:

- Contributor onboarding panel with beginner rooms, contribution calls, claimed work, open bounties, maintainer guidance, and agent-assisted project explanation.
- Maintainer broadcasts to followers and rooms with attached patch stacks, releases, bounties, and pinned project context.
- Social bounty moments in project feeds and rooms for bounty creation, funding, claiming, completion, payout, and disputes.
- Trust cards for contributors, agents, runners, and node operators.

## Collaborative AI Tasks

Collaborative AI tasks make rooms shared workspaces. A room can create a task card, attach a facilitated group LLM session, gather prompts from participants, generate cited proposals, vote on publication, and preserve the result in project history.

Core objects:

- `TaskCard`: universal work object for code, docs, research, triage, bounties, reviews, incidents, releases, moderation, and community work.
- `TaskCardStatus`: task state such as proposed, active, blocked, in review, consensus pending, accepted, published, closed, or archived.
- `TaskCardLink`: typed link from a card to a room, bounty, patch stack, release, workflow run, deployment, incident, broadcast, report, or docs page.
- `GroupLlmSession`: facilitated multiuser LLM session attached to a task card and room.
- `SessionPrompt`: user or facilitator prompt submitted to a shared session.
- `SessionProposal`: LLM-produced proposal for a plan, summary, doc, comment, task update, or patch stack.
- `SessionFacilitator`: room-role actor currently allowed to queue prompts, approve agent steps, pause sessions, and hand off control.
- `ConsensusVote`: explicit room-consensus vote on whether to publish a proposal.
- `ProjectMemorySource`: approved source available to project-aware AI.
- `AgentCitation`: citation to an approved repo, doc, room pin, broadcast, release, patch stack, bounty, or memory source.
- `PublishedAiArtifact`: approved AI-originated artifact published after room consensus.

P0 behavior:

- Universal task cards support code, docs, research, triage, bounties, reviews, incidents, releases, moderation, and community work.
- Task cards can create, approve, pause, retry, cancel, discuss, diagnose, deploy, and roll back workflow runs.
- A task card can start a visible shared LLM session with prompts, participants, facilitator, citations, proposals, and session history.
- Maintainers, moderators, and trusted contributors can facilitate sessions.
- Facilitators can queue prompts, approve agent steps, pause sessions, and hand off control.
- LLMs can draft plans, summaries, docs, comments, task updates, and proposed patch stacks.
- LLMs cannot publish, apply, merge, deploy, or mutate project artifacts without approval.
- Proposals become visible project artifacts only after room consensus, with vote record and final approval audit trail.
- Every substantive answer requires citations.
- Curated project memory can include docs, releases, room pins, maintainer broadcasts, accepted answers, accepted patches, and approved task-card outcomes.

P1 behavior:

- Project spaces expose task cards by status, owner, room, bounty, patch stack, release, and agent session.
- Room timelines show card creation, prompts, LLM responses, proposals, votes, decisions, and follow-up tasks.
- AI work templates exist for bug triage, architecture research, bounty scoping, release planning, review prep, incident recap, and contributor onboarding.

## Project Spaces

Project spaces are the main open-source social unit.

V1 project spaces include:

- Overview, maintainers, project charter, governance mode, license, and contribution status.
- Maintainer council, delegated roles, active proposals/RFCs, public decision records, and sensitive action status.
- Project-first feed with releases, accepted patch stacks, live rooms, bounties, contribution calls, maintainer broadcasts, and agent activity.
- Rooms for general discussion, help, triage, release work, incident work, design, contributor coordination, office hours, and live review.
- Universal task cards and task boards for shared project work.
- Contribution calls for work maintainers want help with.
- Contributor onboarding panel with beginner rooms, claimed work, maintainer guidance, and agent-assisted project explanation.
- Bounty board with funding, status, acceptance criteria, and payout history.
- Public roadmap and proposal area.
- Governance summaries for public federation and discovery.
- Proof-of-work reputation and trust cards.
- Project-specific moderation settings.
- Linked agents and bots.
- CI/CD views for workflow runs, runner health, deployment timeline, rollback proposals, artifacts, logs, and release provenance.

Project spaces must make it obvious what a newcomer can do next:

- Join a room.
- Ask a repo-aware agent a question.
- Claim or fund a bounty.
- Submit a patch stack.
- Follow releases and maintainer updates.
- Search public project knowledge before joining.
- Find contribution matches, beginner work, and relevant rooms.
- Watch agent or runner activity.
- Join or review a shared LLM session attached to a task card.
- Review open governance proposals or sensitive action approvals.

## Project Governance And Maintainer Operations

V1 P1 governance makes project authority a native platform layer rather than text on a page. The default model is a maintainer council with proposal/RFC discussion and maintainer-signed final decisions.

Core objects:

- `ProjectCharter`, `GovernanceMode`, `MaintainerCouncil`, `MaintainerRole`, `RoleGrant`, `DelegatedAuthority`, and `GovernancePolicy`.
- `GovernanceProposal`, `ProposalStatus`, `ProposalLink`, `GovernanceSignal`, `GovernanceObjection`, `DecisionRecord`, and `DecisionAuditEvent`.
- `SensitiveActionGate`, `GovernedAction`, `GovernanceApproval`, and `ApprovalRequirement`.
- `RoadmapDecision`, `ReleaseDecision`, `PackagePublishDecision`, `DomainAuthorityChange`, `MarketplaceInstallDecision`, `BountyFundDecision`, and `ModerationDelegationDecision`.
- `SuccessionRule`, `InactivityWindow`, `BackupMaintainer`, `EmergencySteward`, `OwnershipTransfer`, `GovernanceDispute`, and `GovernanceAppeal`.
- `GovernanceSummaryRecord` for public federation and discovery.
- `EnterpriseGovernancePolicy` for private/root-governed projects.

V1 P1 behavior:

- Projects can define charters, governance modes, maintainer councils, roles, delegated permissions, term metadata, and sensitive action policies.
- Proposals/RFCs can link to room threads, task cards, patch stacks, roadmap items, releases, bounties, maintainer broadcasts, votes/signals, objections, final decisions, and audit trails.
- Releases, package publishing, domain/owner changes, bounty/fund use, marketplace installs, moderation delegation, and maintainer role changes can require `SensitiveActionGate` approval.
- Succession rules cover inactivity windows, backup maintainers, emergency stewards, ownership transfer, disputes, and appeals.
- Public projects federate governance summaries, not raw private discussions or sensitive evidence.
- Enterprise/private governance records stay inside customer/root boundaries and follow retention, eDiscovery, legal hold, data map, and boundary ledger policy.

## Community Chat

V1 chat is not a lightweight comment system. It is a full community surface connected to project work.

Required features:

- Project rooms and channels.
- Realtime text, threads, replies, mentions, reactions, presence, pinned messages, and room search.
- Optional voice sessions and screen share sessions.
- Role-based room permissions.
- Recording, retention, export, and enterprise disablement policies for voice/screen rooms.
- Moderation actions: hide, delete, lock, timeout, ban, report, escalate, appeal, rate-limit, label, and block.
- Mentioned agent participants.
- Task card creation and group LLM session timeline events.
- Links to patch stacks, releases, bounties, workflow runs, deployments, rollback proposals, incidents, and proposals.
- Retention and export controls for enterprise rooms.
- Federation-aware room membership and visibility.

LLM agents in rooms must:

- Have explicit identity and scope.
- Respond only when mentioned or assigned by a permitted workflow.
- Show what context they used.
- Cite approved sources for every substantive answer.
- Avoid accessing private code or chat outside their permissions.
- Create proposed actions rather than silently mutating project state.
- Leave audit events for meaningful actions.

## Search, Reputation, And Discovery

V1 discovery is project-first and trust/work ranked. Users follow projects and receive project feed events for releases, live rooms, maintainer broadcasts, bounties, accepted patch stacks, agent activity, and contribution calls. They can also search public project metadata, research public project knowledge, find contribution opportunities, and discover trusted marketplace tools without the product becoming a generic search platform.

Proof-of-work reputation is calculated from auditable source events:

- Accepted patch stacks.
- Reviews.
- Triage.
- Documentation.
- Completed bounties.
- Maintainer endorsements.
- Trusted moderation actions.

Trust cards summarize visible reputation sources, verified identity links, marketplace trust, moderation status, and role history for contributors, agents, runners, and node operators.

Discovery objects:

- `DiscoveryIndex`: index scope for public official discovery, node-local discovery, private enterprise discovery, or third-party app views.
- `DiscoveryAppView`: app view exposing search, discovery, ranking, filters, and export rules with visibility enforcement.
- `SearchDocument` and `ProjectSearchDocument`: indexed documents for public project metadata and derived search state.
- `ProjectKnowledgeSource`: source used for project research, including docs, project pages, releases, broadcasts, accepted task outcomes, patch/review summaries, bounties, and curated memory.
- `DocsKnowledgeSource`, `DocsPage`, `DocsSnapshot`, `DocsCitation`, and `ApiDocSource`: project docs sources and citations used by search, AI, onboarding, and curated memory when visibility allows.
- `EmbeddingRecord`, `EmbeddingJob`, and `EmbeddingPolicy`: public embedding metadata, job state, and policy boundary objects.
- `SearchQuery` and `SearchResult`: query and ranked-result objects with filters, citations, labels, safety state, and score explanations.
- `RankingSignal` and `TrustRankSignal`: signed ranking inputs derived from work, freshness, trust, reputation, marketplace, and moderation state.
- `ContributionMatch`: matched work opportunity linked to beginner tasks, contribution calls, open bounties, good-first patch stacks, rooms, and maintainer guidance.
- `TopicTag`, `SavedSearch`, `Watchlist`, `ResearchCollection`, `DiscoveryFilter`, `VisibilityFilter`, `DiscoveryAuditEvent`, and `IndexDeletionRecord`.
- Package discovery also indexes public `PackageNamespace`, `NativePackage`, `PackageVersion`, `VulnerabilityAdvisory`, `SbomDocument`, `ArtifactSignature`, `ReleaseProvenance`, and `LicenseMetadata` records when visibility allows.

P0 discovery behavior:

- Rank search and discovery by trust and useful work: releases, accepted patch stacks, bounties, contribution calls, maintainer broadcasts, proof-of-work reputation, trust labels, freshness, and moderation state.
- Index public project metadata, descriptions, topics, maintainers, releases, contribution calls, bounties, language/runtime metadata, and owner-domain pointers.
- Provide semantic project knowledge search over public docs, project pages, releases, maintainer broadcasts, accepted task outcomes, patch/review summaries, bounties, and curated memory.
- Treat approved published docs, API docs, runbooks, RFCs, ADRs, and docs snapshots as searchable project knowledge sources.
- Match contributors to beginner tasks, contribution calls, open bounties, claimed work, good-first patch stacks, rooms, and maintainer guidance.
- Let users search marketplace agents, bots, runners, node operators, and capacity offers by category, trust tier, verification, permissions, price model, region, workload class, and private catalog eligibility.
- Let users search public native packages, package versions, public advisories, SBOM metadata, provenance, signatures, license metadata, and yanked/moderated state.
- Enforce visibility before indexing, embedding, ranking, or returning project, room, task, bounty, package, advisory, marketplace, node, and enterprise results.
- Run official embedding jobs only for public project knowledge sources. Private semantic search is disabled by default unless a private node configures an approved local or BYO embedding path.
- Publish discovery lexicons, query APIs, index record formats, ranking-signal records, label/filter interfaces, and app-view export rules.
- Apply labelers, blocklists, allowlists, trust filters, rate limits, moderation actions, defederation records, and reputation-abuse signals to indexing and ranking.
- Support P1 saved searches, watchlists, research collections, and discovery analytics for maintainers and vendors.

## Moderation, Trust, And Safety

V1 moderation is a layered control plane, not a single central admin queue. Project maintainers govern project spaces and rooms. Node admins govern local node policy and federation relationships. Users and organizations subscribe to labelers, allowlists, blocklists, and trust filters. Enterprises enforce private-root policy. Official services govern public discovery, official-hosted infrastructure, and marketplace listings without becoming the private payload path for customer nodes.

Core objects:

- `ModerationCase`: routed abuse/safety case with target, severity, reviewer assignment, decision, appeal, and audit trail.
- `Report`: report against a user, room event, project, node, agent, bot, runner, marketplace listing, bounty, payout, or capacity offer.
- `ModerationEvidence`: selected evidence pointer with visibility, redaction, retention, custody, and export policy.
- `ModerationDecision`: decision record with policy basis, reviewer, outcome, affected scope, and appeal eligibility.
- `ModerationAction`: signed enforcement action such as hide, delete, lock, slow mode, timeout, ban, restrict, label, block, suspend, delist, payout hold, or defederate.
- `Appeal`: challenge workflow for moderation and marketplace safety actions.
- `ProjectRule`: project-space rule shown in rooms, reports, and enforcement decisions.
- `NodePolicy`: node-level federation, content, rate-limit, and trust policy.
- `TrustLabel`, `LabelerSubscription`, `Blocklist`, and `Allowlist`: federated trust/filtering primitives.
- `RateLimitRule`: anti-spam rule scoped by actor, room, project, node, agent, bounty, marketplace action, or signup flow.
- `DefederationRecord`: signed node/project federation restriction with reason, scope, expiry, and appeal path.
- `MarketplaceSafetyAction`: action against a listing, vendor, agent, bot, runner, node operator, capacity offer, bounty, payout, or install.
- `ModerationAuditEvent`: append-only signed event for routing, evidence access, action, appeal, transparency reporting, and policy changes.

P0 behavior:

- Report routing chooses the narrowest authority that can act: project, node, enterprise, marketplace, or official public-discovery authority.
- Room and project moderators can hide/delete messages, lock rooms, slow rooms, timeout users, ban users, restrict project access, and pin project rules.
- Public trust labels, blocklists, allowlists, and defederation records federate where visibility allows.
- Anti-spam limits apply to users, nodes, rooms, agents, bounties, marketplace actions, and signup flows.
- Private reports share only selected/redacted evidence outside the customer boundary; enterprise-private cases remain under enterprise/root policy.
- Marketplace operators can suspend listings, agents, bots, runners, node operators, capacity offers, payouts, and bounty participation with appeal records.
- Reputation abuse defenses detect bounty farming, review rings, sybil patterns, fake endorsements, marketplace manipulation, and low-quality moderation farming.
- Every action records actor, scope, reason, expiry when temporary, evidence pointer, policy basis, appeal status, and signed audit event.
- P1 moderator workspaces, safety automations, and aggregate transparency reports support high-volume public network operations.

## AI Agents And Ops Swarm

Agents are first-class actors with identity, permissions, logs, and policies.

V1 agent capabilities:

- Answer questions about permitted repo and room context.
- Participate in shared LLM sessions attached to universal task cards.
- Summarize rooms, patches, releases, and CI failures.
- Propose patch stacks.
- Draft cited plans, task updates, documentation, comments, and follow-up tasks.
- Draft tests, docs, release notes, and remediation plans.
- Diagnose failed workflows.
- Monitor runner and node health.
- Open incident/remediation tasks.
- Recommend deployments or rollbacks.

Policy-gated actions:

- Applying patch stacks.
- Merging or publishing releases.
- Deploying to environments.
- Rotating secrets.
- Changing node configuration.
- Deleting or exporting sensitive data.
- Spending marketplace funds or paying bounties.

Every agent action must capture:

- Actor identity.
- Task card and shared session context when applicable.
- Human owner or installing organization.
- Permission scope.
- Context accessed.
- Citations used.
- Tool calls or operations performed.
- Outputs and proposed changes.
- Approval state.

## CI/CD Core

V1 CI/CD is task-card driven and native to patch stacks. Task cards coordinate runs, approvals, diagnosis, deploys, and rollbacks, but execution always resolves to signed versioned workflow specs in project history.

Core objects:

- `WorkflowSpec`: signed versioned workflow definition stored in the project graph and editable through task cards, web, and CLI.
- `WorkflowRun`: execution instance linked to task card, patch, stack, snapshot, release, actor, and policy.
- `WorkflowStep`: permissioned command step with declared secrets, network, cache, artifact, and deploy scopes.
- `Runner`: hosted, self-hosted, marketplace, air-gapped, or repo-appliance-local executor.
- `RunnerLease`: scoped runner allocation with trust tier, isolation mode, workload class, expiry, and billing metadata.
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
- `SupplyChainGate`: policy gate applied to patch-stack CI, package publish, release snapshot, deployment, or marketplace install.
- `PolicyGateResult`: signed result for supply-chain, license, advisory, vulnerability, signature, provenance, or marketplace install policy.
- `GovernanceApproval`: project-level approval record required when an environment, release, package publish, or marketplace install is governed by `SensitiveActionGate`.

Required behavior:

- Workflow specs use TOML as the default human-editable repo file format.
- Task cards can create, approve, pause, retry, cancel, and discuss workflow runs.
- CI runs per patch, whole stack, maintainer snapshot, and signed release snapshot.
- Failed stack CI identifies the patch, step, runner, secret lease, cache, or environment gate involved.
- Permissioned command steps declare access to commands, secrets, network, cache, artifacts, deploy scopes, and marketplace capacity.
- Hosted, marketplace, and untrusted jobs use microVM-style isolation.
- Trusted self-hosted and repo-appliance-local jobs may use container or process isolation by policy.
- Secret leases are short-lived and scoped to workflow, patch/stack, environment, runner trust tier, and approval state.
- Full CD core supports generic command deploys, SSH/bare-metal, containers, and Kubernetes.
- Environments require policy gates, required reviewers, optional room/task consensus, and signed final approver records.
- Protected releases, production deployments, package publishes, and marketplace-backed workflow changes can require governance approval in addition to environment and enterprise policy.
- Rollbacks are proposed through task cards before applying to protected environments.
- Release pipelines produce signed release snapshots, artifacts, SBOM, provenance, and build attestations.
- Release and package pipelines can produce native package versions, release artifacts, container images, SBOMs, signatures, provenance, and supply-chain attestations.
- Supply-chain gates can block patch-stack CI, package publishing, release snapshots, deployments, and marketplace installs when signatures, SBOMs, provenance, advisories, vulnerability findings, license policy, or boundary policy fail.
- Runner fleet views show health, queue depth, usage, billing, trust tier, failure rate, and policy blocks.
- Agents can diagnose failed CI/CD runs with citations and create proposed fixes or rollback tasks, but cannot deploy without approval.

## Native Packages, Supply Chain, And Security

V1 P1 package and supply-chain support is native to repo appliances, task cards, patch stacks, CI/CD, release snapshots, enterprise boundary proof, marketplace installs, search, and moderation. It is intentionally scoped to native platform packages plus release artifacts and container images produced by the platform.

Core objects:

- `PackageNamespace`: project or organization package namespace with ownership, visibility, signing, retention, and publish policy.
- `NativePackage`, `PackageVersion`, `PackageArtifact`, `PackageDigest`, `PackageDependency`, `PackagePublishPolicy`, and `PackageInstallRecord`.
- `ContainerImage` and `ImageLayer`.
- `ArtifactSignature`, `SigningIdentity`, `TransparencyLogRecord`, `BuildProvenance`, `ReleaseProvenance`, `SupplyChainAttestation`, and `SbomDocument`.
- `DependencyGraph` and `ImportedSbomComponent`.
- `VulnerabilityAdvisory`, `PrivateAdvisory`, `VulnerabilityFinding`, `AffectedPackageRange`, `RemediationTask`, and `SecurityException`.
- `LicenseMetadata`, `LicensePolicy`, `LicenseObligation`, `NoticeFile`, `ComplianceReview`, `ComplianceEvidenceBundle`, and `PolicyGateResult`.
- `SupplyChainGate`, `SupplyChainAuditEvent`, `PackageMirrorRecord`, `PackageRetentionPolicy`, and `PackageBoundaryEvent`.

Required behavior:

- Repo appliances publish and serve native packages, release artifacts, container images, SBOMs, signatures, provenance, advisories, package metadata, yanked state, and retention state.
- Official services store public package/advisory metadata and signed pointers only unless hosted storage is explicitly chosen.
- Native packages, release artifacts, and container images are content-addressed and tied to signed workflow runs, signed release snapshots, and package publish policy.
- Package publishing can be governed by project charter policy and require a `PackagePublishDecision` before release automation executes.
- SBOM support covers SPDX and CycloneDX generation, import, export, signing, and dependency graph indexing.
- Dependency intelligence covers native package dependencies plus imported SBOM components, not a proxy of every external ecosystem registry.
- Public advisories federate; private enterprise advisories stay inside customer/root boundaries unless exported through authorized evidence workflows.
- Vulnerability findings, dependency changes, license issues, advisory drafts, remediation work, bounties, and release blockers create task cards, room/feed events, CI annotations, and patch-stack links.
- Supply-chain gates apply to patch-stack CI, package publishing, release snapshots, deployment, and marketplace installs.
- License compliance supports metadata, obligations, notices, allow/deny policy, review exceptions, evidence export, and CI/release gates.
- Deletion, retention expiry, yanked packages, hidden advisories, and moderated package records update search, discovery, and federation views.
- Package access, publish, signature, advisory, scan, exception, gate decision, export, and private boundary crossing emit signed audit or boundary ledger events.

## Project Docs, Knowledge Authoring, And Publishing

V1 P1 makes project documentation a native product surface instead of an external wiki or static site. Docs are repo-appliance-first and use a hybrid model: living docs pages for fast collaboration plus signed docs snapshots for important published states.

Core docs objects:

- `DocsSpace`, `DocsCollection`, `DocsPage`, `DocsDraft`, `DocsRevision`, `DocsSnapshot`, `DocsNav`, `DocsAsset`, and `DiagramAsset`.
- `DocsPublishRequest`, `DocsReview`, `DocsVisibilityPolicy`, `DocsKnowledgeSource`, `ApiDocSource`, `DocsCitation`, `DocsModerationAction`, and `DocsAuditEvent`.

V1 P1 behavior:

- Project spaces expose docs homes, collections, navigation, landing pages, onboarding guides, runbooks, RFCs, ADRs, release notes, API/package docs, diagrams, and examples.
- Users can author, preview, link, review, and publish docs from first-party web and CLI workflows.
- Living docs support fast updates, while important docs can publish signed snapshots tied to patch stacks, releases, native packages, canonical snapshots, and governance decisions.
- Docs drafts can route through task cards, room discussion, docs review, and optional governance gates before publication.
- Published docs can become approved project knowledge sources for search, AI citations, onboarding panels, contributor guidance, and curated project memory.
- API and package docs can link to native packages, releases, changelogs, examples, SBOMs, signatures, provenance, and advisories.
- Docs assets and diagrams have content-addressed storage, visibility policy, retention, citation metadata, and audit events.
- Public docs metadata, published docs records, knowledge source records, tombstones, and source endpoint hints can federate as pointer records.
- Private docs payloads stay under repo appliance, node, hosted tenant, private mesh, or enterprise-root custody.
- Docs can be hidden, locked, reviewed, disputed, governance-gated, tombstoned, or restored with signed audit events.
- Docs publish requests, review requests, comments, approvals, stale-doc warnings, broken-link findings, and release-doc tasks create in-app notifications.

## Enterprise Features

V1 enterprise requirements:

- SSO through OIDC and SAML.
- SCIM provisioning and deprovisioning.
- Passkeys-first public auth, CLI device auth, service identities, signing key rotation/revocation, and capability policy.
- RBAC and ABAC.
- Enterprise root authority for identity, node policy, repo authority, and federation permissions.
- Enterprise governance policy for private projects, including charter records, maintainer council policy, sensitive action approval rules, retention, eDiscovery, and boundary ledger integration.
- Data boundary ledger for storage, access, relay, export, AI, runner, federation, key, marketplace, package, advisory, and supply-chain gate events.
- Customer root keys that wrap node, project, room, artifact, backup, AI-context, and export keys.
- Searchable enterprise data map for projects, rooms, nodes, keys, regions, relays, runners, AI endpoints, and data flows.
- Deployment custody modes for hosted private, customer nodes, private mesh, marketplace nodes, air-gapped, and hybrid public/private use.
- Audit logs for auth, access, policy, repo, agent, runner, marketplace, break-glass, and admin actions.
- Retention, export, legal hold, discovery matters, and eDiscovery workflows.
- Customer-managed keys, node encryption, key rotation, and key revocation.
- Data residency and region controls.
- Backup and restore.
- Compliance reporting dashboard.
- Private meshes and allowlisted federation.
- BYO LLM endpoint policy and AI endpoint allowlists per org, project, room, and task.
- AI access logs and data-boundary controls.
- Break-glass workflow with dual approval, scoped expiry, alerts, and full ledger logging.
- Private marketplace catalogs for approved agents, runners, social bots, node operators, integrations, packages, and supply-chain policies.
- Boundary proof reports and signed trust evidence bundles.
- Policy simulation before rollout.

Enterprise admins must be able to answer:

- Who accessed this repo, room, model, runner, secret, or artifact?
- Which account, service identity, device, session, token, signing key, role, or capability grant authorized the action?
- Which node stored or processed this payload?
- Which key protected it?
- Which agents saw it?
- Which policy approved this action?
- Which data crossed node or relay boundaries?
- Which AI endpoint processed private context?
- Which marketplace listing, runner, bot, or node operator was approved to touch this data?
- Which package, advisory, SBOM, signature, provenance, license exception, or supply-chain gate affected this release or install?
- Which governance proposal, decision record, or sensitive action gate approved this release, publish, domain, bounty, moderation delegation, or marketplace install?
- Which notification, inbox route, delivery, read, dismissal, mute, digest, or escalation affected the user or role responsible for this work?
- Which retention, legal hold, discovery matter, export, or break-glass workflow affected it?

Enterprise trust objects:

- `EnterpriseRoot`: regulated-customer authority for identity, node membership, policy, key hierarchy, custody mode, private federation, and marketplace governance.
- `EnterpriseIdentityLink`, `SsoProvider`, `ScimUser`, `ScimGroup`, and `EnterpriseGroupMapping`: enterprise identity records for SSO, SCIM, group mapping, lifecycle, and optional public identity linking.
- `CustomerRootKey`: top-level customer-controlled key that wraps node, project, room, artifact, backup, AI-context, and export keys.
- `NodeKey`: node-level key governed by enterprise root and customer root key policy.
- `DataBoundaryEvent`: signed event recording storage, access, relay, export, AI, runner, federation, key, marketplace, package, advisory, or supply-chain data movement.
- `BoundaryLedger`: tamper-evident ledger of data-boundary events.
- `DataMap`: searchable administrative index of projects, rooms, nodes, keys, regions, relays, runners, AI endpoints, and data flows.
- `AiEndpointPolicy`: allowlist and scope policy for model endpoints per organization, project, room, task card, and data classification.
- `RetentionPolicy`: policy governing retention, deletion, export, recording, and history.
- `LegalHold`: hold object that preserves scoped data despite normal deletion or retention rules.
- `DiscoveryMatter`: eDiscovery case with custodians, holds, search, reviewer workflow, export, and audit trail.
- `BreakGlassGrant`: time-limited emergency access grant with reason, dual approval, scope, alerts, expiry, and ledger linkage.
- `PrivateCatalog`: enterprise-approved marketplace catalog for agents, runners, bots, node operators, and integrations.
- `EnterpriseGovernancePolicy`: enterprise/root-governed project governance policy for private charters, councils, approvals, succession, disputes, retention, and eDiscovery.
- `TrustEvidenceBundle`: portable evidence package summarizing keys, access, AI endpoint use, relays, runners, package/advisory custody, SBOMs, signatures, provenance, license reviews, exports, retention, legal holds, break-glass activity, and policy exceptions.

## Marketplace

The marketplace exists to fund and extend the network.

V1 categories:

- Bounties and paid project work.
- Repo-aware AI agents.
- Social bots for project spaces and rooms.
- Repo apps and UI extensions.
- Workflow runners.
- Node operators.
- Trust-tiered CPU/GPU/storage capacity offers.
- Project/community subscriptions.

Required marketplace capabilities:

- Vendor accounts and verification before paid or installable public listings publish.
- Listing lifecycle, listing versions, install, permission review, and uninstall.
- Repo app manifest/package review, UI scope review, full-UI grant review, host API compatibility checks, and policy-gated write disclosure.
- Trust badges, trust tiers, and verification.
- Fiat-only payment-provider integration.
- Platform-managed public escrow, capture, release, refund, dispute, payout hold, and audit events.
- Private/customer-node commerce through approved local payment providers or disabled money flows.
- Pricing and plans for free, one-time, subscription, usage-based, bounty escrow, runner minutes, capacity usage, node hosting, and paid community tiers.
- Entitlements and install grants scoped to projects, orgs, rooms, environments, runners, agents, bots, or private catalogs.
- Project governance approval for marketplace installs, repo app full-UI grants, bounty fund use, private catalog exceptions, and paid community changes where the project charter requires it.
- Usage metering for runner minutes, CPU/GPU/storage capacity, agent calls, bot usage, node hosting, artifact/cache usage, and paid community access.
- Reviews and usage metrics.
- Trust-aware marketplace discovery by category, trust tier, verification, permissions, price model, region, workload class, and private catalog eligibility.
- Supply-chain install gates for marketplace agents, bots, repo apps, runners, node operators, capacity offers, and packages where policy requires signatures, SBOMs, provenance, advisories, license status, and private catalog approval.
- Revenue share.
- Payout accounts, payout schedules, tax profiles, invoices, vendor statements, and provider reconciliation.
- Bounty escrow and acceptance workflows.
- Capacity trust tiers, workload classes, expiry, and policy enforcement.
- Disputes, refunds, holds, abuse reporting, suspension, and marketplace safety actions.
- Enterprise allowlists, private marketplace catalogs, and `PrivateCatalogCommercePolicy`.

Marketplace platform objects include:

- `VendorAccount`, `VendorVerification`, and `VendorTrustTier`.
- `MarketplaceListing`, `ListingVersion`, `ListingReview`, `MarketplacePlan`, and `Price`.
- `Order`, `EscrowHold`, `PaymentProvider`, `PaymentIntent`, `Refund`, and `DisputeCase`.
- `PayoutAccount`, `Payout`, `TaxProfile`, `Invoice`, `VendorStatement`, and `RevenueShare`.
- `Entitlement`, `InstallGrant`, `UsageMeter`, and `UsageRecord`.
- `PrivateCatalogCommercePolicy`, `MarketplaceWebhookEvent`, and `MarketplaceAuditEvent`.
- Marketplace discovery also uses `SearchDocument`, `RankingSignal`, `TrustRankSignal`, `DiscoveryFilter`, `VisibilityFilter`, `DiscoveryAuditEvent`, and `IndexDeletionRecord`.
- Marketplace supply-chain decisions also use `SupplyChainGate`, `PolicyGateResult`, `ArtifactSignature`, `SbomDocument`, `VulnerabilityFinding`, `LicensePolicy`, and `ComplianceReview` where install or private catalog policy requires them.
- Marketplace project-authority decisions also use `MarketplaceInstallDecision`, `BountyFundDecision`, `SensitiveActionGate`, and `GovernanceApproval` where project governance requires them.

## Inbox, Notifications, And Attention Routing

V1 P1 adds a unified in-app inbox so users, maintainers, vendors, operators, moderators, and enterprise admins can track actionable work without watching every room, feed, dashboard, or queue.

Core notification objects:

- `Notification`, `NotificationThread`, `InboxView`, `NotificationPreference`, `WatchRule`, `MuteRule`, `AttentionRoute`, and `NotificationDelivery`.
- `NotificationSource`, `NotificationPointer`, `NotificationAction`, `NotificationPriority`, `NotificationDigest`, and `NotificationAuditEvent`.
- `ProjectInbox`, `OrgInbox`, `EnterpriseInboxPolicy`, `NotificationVisibility`, and `NotificationRetentionPolicy`.

V1 P1 behavior:

- Deliver notifications only inside the authenticated web/CLI product. Email, mobile push, SMS, and desktop notifications are future expansion.
- Aggregate project, room, VCS, review, CI/CD, governance, marketplace, moderation, identity, enterprise, and node-ops events into a unified inbox.
- Provide project and org inbox views for maintainers, moderators, vendors, node operators, and enterprise admins.
- Route notifications by actor, project role, team, maintainer council, moderator, vendor, node operator, enterprise admin, and capability policy.
- Include direct action links for mentions, room replies, task assignments, review requests, CI failures, deploy approvals, governance approvals, bounty events, marketplace disputes, moderation cases, identity/security events, and node incidents.
- Support watch rules, mute rules, event filters, priority settings, paused delivery, digest grouping, read state, dismiss state, and delivery failure records.
- Use metadata-minimal federation: cross-node and official-service records contain signed pointers, visibility, event type, urgency, redacted summaries, source endpoint hints, and tombstones only.
- Fetch private details directly from the authorized repo appliance, node, hosted tenant, private mesh, or enterprise app view when the user opens a notification.
- Treat notification records as derived state. Room events, task cards, patch stacks, workflow runs, governance gates, marketplace records, moderation cases, identity events, and node incidents remain the source of truth.
- Enforce visibility before notification creation, routing, indexing, digesting, read-state sync, or detail fetch.
- Apply rate limits, blocklists, trust labels, moderation state, muted actors/projects, and defederation records to suppress or demote abusive notifications.
- Let enterprise policy control notification detail, retention, admin visibility, audit export, and private app-view routing.

## Developer Extensibility, Repo Apps, And SDKs

V1 P1 extensibility lets custom hosted nodes and verified vendors extend project spaces without changing first-party runtime language policy.

Core extensibility objects:

- `RepoApp`, `RepoAppManifest`, `RepoAppPackage`, `RepoAppVersion`, and `RepoAppInstall`.
- `RepoAppPermission`, `RepoAppCapabilityGrant`, `RepoAppPolicy`, and `RepoAppAuditEvent`.
- `WasmAppModule`, `HostApiBinding`, `AppStorageNamespace`, `AppResourceBudget`, `AppEventSubscription`, `WebhookEndpoint`, and `WebhookDelivery`.
- `UiContribution`, `UiControlScope`, `RepoTabContribution`, `ProjectPanelContribution`, `ActionContribution`, `ThemeAsset`, `CssAsset`, and `FullUiControlGrant`.
- `SdkPackage`, `ProtocolSchemaVersion`, `ApiCompatibilityReport`, `DeveloperToken`, and `ExtensionTestHarness`.

V1 P1 behavior:

- Run third-party repo apps as signed sandboxed WASM packages with manifests, capability grants, resource budgets, scoped storage, host APIs, event subscriptions, and audit events.
- Let apps add repo/project tabs, panels, toolbar actions, task-card actions, room actions, CI/release views, admin views, dashboards, docs tools, workflow editors, forms, diagrams, analytics, linters, and CSS/theme assets.
- Allow full UI control only for elevated apps: private/custom node apps or specially reviewed verified apps with explicit repo/node approval. Ordinary public apps get scoped UI surfaces.
- Allow repo apps to read scoped data and propose or perform writes only through install grants, capability checks, and policy gates.
- Support private/custom-node app installs and verified public marketplace distribution with vendor verification, listing review, permission disclosure, trust-tier policy, and private catalog approval where needed.
- Freeze stable V1 core extension APIs for projects, project governance, repo appliances, rooms, task cards, native VCS change graph, patch stacks, CI/CD, releases, marketplace installs, auth, webhooks, and event streams.
- Provide a Rust reference SDK, generated schema clients where practical, CLI developer tools, local app test harnesses, manifest validation, permission simulation, and API compatibility checks.

## V2 Expansion

V2 should deepen rather than change the product model:

- IDE plugins and mobile social app.
- More advanced public discovery and recommendation systems.
- Richer protocol tooling and independent app views.
- Stronger formal verification for federation and VCS integrity.
- More autonomous ops policies.
- Larger marketplace categories.
- Expanded compliance certifications.
- Optional migration tooling if market feedback demands it.
