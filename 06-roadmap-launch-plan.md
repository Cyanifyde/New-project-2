# Roadmap And Launch Plan

## Timeline

V1 launch horizon: 24 months.

The roadmap is intentionally staged. The product is too broad to build as one flat feature list. Each phase must prove a core thesis before the next expands the network.

## Phase 0: Foundation And Prototype

Target: Months 0-3.

Goals:

- Establish open-source repo structure, governance, contribution process, and licensing direction.
- Establish Rust as the single first-party production language, pin the stable toolchain, define crate boundaries, and document the no-polyglot rule.
- Draft identity/auth objects for accounts, public identities, handles, signing keys, verified links, sessions, devices, recovery methods, orgs, teams, memberships, roles, capability grants, service identities, CLI tokens, device authorization, SSO, SCIM, enterprise identity links, and identity boundary events.
- Draft the native VCS change graph, patch stack, content addressing, VCS event, local-first workspace, maintainer snapshot, portable fork, and release snapshot object models.
- Draft enterprise trust objects for customer root keys, node keys, data boundary events, boundary ledger, data map, AI endpoint policy, retention, legal hold, discovery matters, break-glass grants, private catalogs, and trust evidence bundles.
- Draft repo appliance federation objects for repo appliances, node controllers, resource budgets, endpoint hints, public pointer records, outage modes, marketplace capacity offers, capacity trust tiers, private mesh relay policy, and repo appliance events.
- Draft CI/CD objects for workflow specs, workflow runs, workflow steps, runners, runner leases, secret leases, environments, deployment records, rollback proposals, artifacts, logs, caches, build attestations, release provenance, and runner health events.
- Draft native package and supply-chain objects for package namespaces, native packages, package versions, artifacts, digests, dependencies, publish policies, install records, container images, image layers, signatures, signing identities, transparency-log-style records, provenance, attestations, SBOMs, dependency graphs, advisories, findings, remediation tasks, license policies, compliance reviews, supply-chain gates, audit events, and package boundary events.
- Draft discovery objects for discovery indexes, app views, search documents, project knowledge sources, embedding records/jobs/policies, ranking signals, contribution matches, saved searches, watchlists, research collections, visibility filters, discovery audit events, and index deletion records.
- Draft project docs objects for docs spaces, collections, pages, drafts, revisions, snapshots, navigation, assets, diagrams, publish requests, reviews, visibility policy, knowledge sources, API docs, citations, moderation actions, and audit events.
- Draft inbox and notification objects for notifications, threads, inbox views, preferences, watch rules, mute rules, attention routes, deliveries, sources, pointers, actions, priorities, digests, audit events, project/org inboxes, visibility, retention, and enterprise policy.
- Draft developer extensibility objects for repo apps, manifests, packages, versions, installs, permissions, capability grants, policies, WASM modules, host API bindings, app storage, resource budgets, event subscriptions, webhooks, UI contributions, full-UI grants, SDK packages, schema versions, compatibility reports, developer tokens, and test harnesses.
- Draft project governance objects for project charters, governance modes, maintainer councils, roles, delegated authority, proposals/RFCs, decision records, sensitive action gates, roadmap/release/package/domain/marketplace/bounty/moderation decisions, succession, ownership transfer, disputes, appeals, public summaries, and enterprise governance policy.
- Draft AT-compatible developer lexicons for public federation where practical.
- Draft package, advisory, SBOM, provenance, signature, license, supply-chain gate, and package-retention lexicons for public federation where practical.
- Build a minimal node controller capable of starting one repo appliance for a signed project.
- Build a CLI prototype for creating a project and patch stack.
- Build a web prototype for project spaces, patch review, live project rooms, project-first feed events, task cards, and shared LLM session mockups.
- Write initial threat model and privacy architecture.

Exit criteria:

- Native project can be created without Git.
- Patch stack can be created and displayed.
- Change graph and maintainer snapshot concepts are represented in the prototype.
- Signed objects can be verified.
- Project space exists in the web app.
- A project room and project feed prototype exists in the web app.
- A task card and shared LLM session prototype exists in the web app.
- A task card can mock a workflow run from a signed workflow spec.
- Repo appliance prototype can serve a project web UI on a local domain with a basic resource budget.
- Protocol drafts are public enough for early feedback.
- Rust workspace, stable toolchain policy, unsafe policy, and dependency policy are documented.
- Identity/auth, passkeys-first login, CLI device auth, signing key, organization, service identity, and capability policy object models are documented.
- Enterprise trust object model and custody-mode definitions are documented.
- Discovery object model, public embedding boundary, and visibility-safe indexing rules are documented.
- Project docs object model, hybrid living/versioned docs boundary, repo-appliance-first docs custody, and docs knowledge source policy are documented.
- Inbox notification model, metadata-minimal pointer boundary, in-app-only V1 delivery scope, and direct detail-fetch rules are documented.
- Repo app object model, WASM sandbox boundary, extension API stability policy, and full-UI grant rules are documented.
- Native package custody, supply-chain gate, SBOM/provenance/signing, advisory, vulnerability, and license compliance object models are documented.
- Project governance, maintainer council, sensitive action gate, succession, public summary, and enterprise governance policy models are documented.

## Phase 1: Native VCS And Project Spaces

Target: Months 4-8.

Goals:

- Implement native VCS storage and sync primitives.
- Implement initial repo appliance runtime for project web UI, VCS history, patch stacks, rooms, local feed/search, releases, and federation endpoints.
- Implement node controller lifecycle basics for creating, starting, stopping, and deleting repo appliances.
- Implement resource budget enforcement for RAM, CPU, storage, bandwidth, process count, and job count; GPU can be capability-detected and policy-gated if hardware is unavailable in early environments.
- Implement change graph storage, content addressing, signed VCS event log, local-first workspace state, patch stacks, review state, comments, conflict records, explicit patch updates/rebase, maintainer snapshots, and apply policy.
- Implement equal CLI/web coverage for core VCS flows.
- Implement project spaces with activity feed, maintainers, releases, contribution calls, and bounties.
- Prototype project charters, maintainer council records, governance proposals/RFCs, decision records, and sensitive action gates in project spaces.
- Implement live project rooms with realtime text, threads, presence, pinned context, search, and moderation.
- Implement project-first feeds, maintainer broadcasts, contributor onboarding panels, proof-of-work reputation events, trust cards, project search, contribution matching, and trust/work ranking.
- Implement public project knowledge source indexing and prototype semantic search over public docs, releases, maintainer broadcasts, accepted task outcomes, patch/review summaries, bounties, and curated memory.
- Implement universal task cards, task boards, and room timeline events for task work.
- Implement task-card links for workflow runs, deployments, rollback proposals, artifacts, logs, and release provenance.
- Implement V1 P0 identity basics for public identities, passkeys, sessions/devices, recovery, CLI device auth, signing keys, orgs/teams, project membership, service identities, capability grants, SSO/SCIM bridge, and identity audit events.
- Prototype enterprise admin surfaces for key inventory, boundary ledger query, and data map exploration.
- Implement CLI workflows for project sync, patch stack creation, review, and release.

Exit criteria:

- A real project can move from idea to patch stack to review to accepted snapshot.
- Public identity, passkeys, CLI auth, org/team membership, service identities, signing keys, and capability grants work in prototype form.
- Creating a repo starts one constrained repo appliance; deleting the repo stops it and preserves lifecycle records.
- Repo appliance serves repo web UI, native VCS history, patch stacks, rooms, local feed/search, and releases.
- Offline local work can create changes and patch stacks, then sync later.
- Explicit patch update/rebase preserves prior review history.
- Maintainers can apply accepted patch stacks into signed canonical snapshots.
- Project rooms link to patch stacks, releases, bounties, contribution calls, CI runs, and mentioned agents.
- Project-first feeds show releases, rooms, maintainer broadcasts, bounties, accepted patch stacks, agent activity, and contribution calls.
- Project search returns public project metadata, contribution opportunities, and cited public project knowledge without indexing private sources.
- Trust/work ranking can explain releases, accepted patch stacks, bounties, broadcasts, reputation, trust labels, freshness, and moderation signals.
- Proof-of-work reputation can be explained from signed source events.
- Universal task cards can link to rooms, bounties, patch stacks, releases, CI runs, incidents, broadcasts, reports, and docs.
- Universal task cards can create, approve, pause, retry, cancel, and discuss workflow runs in prototype form.
- Enterprise admins can inspect early key, node, project, room, and data-boundary records in a prototype data map.
- Maintainers can onboard contributors through project space workflows.
- Maintainers can create project charters, open governance proposals, record decisions, and preview sensitive action gates in prototype form.
- CLI and web app cover the same core project lifecycle.
- CLI and web app both support create project, create change, inspect graph, add dependency, build stack, reorder stack, run checks, request review, update/rebase, resolve conflict, apply stack, create snapshot, sync, and inspect history.

## Phase 2: Federation And Private Nodes

Target: Months 9-13.

Goals:

- Implement node registration and project federation.
- Implement public pointer registry, signed `RepoEndpointHint` records, and direct browser/CLI routing to repo appliances.
- Implement owner domain/subdomain binding for repo appliances.
- Implement repo-local outage mode and degraded feature matrix.
- Implement encrypted relay transport.
- Implement public project discovery across repo appliances using AT-compatible records where practical.
- Implement identity federation for handles, stable IDs, public keys, verified links, organizations, project authority, service identities, and revocations.
- Implement federation for public governance summaries while keeping private governance discussion and enterprise records inside customer/root boundaries.
- Implement open discovery app views, discovery lexicons, search record export rules, ranking-signal records, and index deletion/moderation propagation.
- Define stable core extension APIs and protocol schema versioning for projects, repo appliances, rooms, task cards, native VCS, patch stacks, CI/CD, releases, marketplace installs, auth, webhooks, and event streams.
- Implement records-plus-blobs federation for public metadata/events and large VCS/artifact/log/encrypted payload references.
- Implement records-plus-blobs federation for public package/advisory/SBOM/signature/provenance metadata, with large package artifacts, release files, container layers, generated SBOMs, and private advisories stored as content-addressed blobs under repo-appliance custody.
- Implement signed mirrors, portable forks, fork provenance, upstream graph proposals, and canonical snapshot verification across nodes.
- Federate room events, project feed events, reputation events, moderation actions, and agent mention records according to visibility.
- Federate task card, group LLM session, consensus vote, citation, and project memory records according to visibility.
- Implement enterprise root authority for private meshes.
- Implement customer-owned node mode.
- Implement private payload routing rules.
- Implement deployment custody modes for hosted private, customer node, private mesh, marketplace node, air-gapped, and hybrid public/private projects.
- Implement customer root key and node key hierarchy.
- Implement boundary ledger events for storage, access, relay, export, AI, runner, federation, key, and marketplace activity.
- Implement searchable enterprise data map indexes for authorized private app views.
- Implement audit logs for node, federation, and project actions.
- Implement node operator console foundation with controller status, repo appliance health, resource samples, endpoint hints, quota pressure, outage mode, and coarse status.
- Implement telemetry policy modes: local-only, official aggregation, and approved third-party sinks.
- Implement backup plans, backup snapshots, restore jobs, signed update channels, staged rollouts, canaries, rollback, and air-gapped update import.

Exit criteria:

- One project federates across at least three nodes.
- One project federates across at least three repo appliances.
- Official discovery returns signed endpoint hints and browser/CLI clients connect directly.
- Owner-domain repo appliance access works without official cloud in the payload path.
- Repo-local core works during official cloud outage.
- Private customer-node payloads do not route through official servers by default.
- Encrypted relays cannot decrypt private payloads.
- Enterprise root can authorize nodes and project authority.
- Nodes can verify remote actor identity, signing key state, service identity scope, and capability grants.
- Public project discovery works across nodes.
- Official embedding jobs process only public project knowledge sources; private semantic search remains disabled unless a private node configures local or BYO embedding policy.
- Third-party discovery app views can query permitted public records while enforcing visibility filters and deletion/moderation state.
- Extension API schemas, compatibility checks, and manifest validation are defined for V1-stable repo apps.
- Portable forks can diverge, federate, preserve provenance, and propose graph-level changes upstream.
- Canonical maintainer snapshots verify from another node.
- Private enterprise room/feed/reputation events do not leak to public discovery.
- Public governance summaries federate across nodes without leaking private discussions, private disputes, security details, or enterprise records.
- Private task cards, sessions, prompts, citations, votes, and memory sources do not leak to public discovery.
- Customer root keys protect private project, room, artifact, backup, AI-context, and export data.
- Boundary ledger and data map show private custody accurately without exposing private data to public app views.
- Public package/advisory metadata can federate without private package payloads or private advisories leaking to public discovery.
- Controller reports only public pointer metadata, version, and coarse health to official servers.
- Node operator console shows controller, repo appliance, relay, runner, telemetry, backup, update, quota, and outage-mode status.
- Local-only telemetry prevents private payload leakage; official aggregation and third-party sinks require explicit policy approval.
- Backup/restore and signed rollout/rollback work for repo appliances.

## Phase 3: AI Agents, Ops Swarm, And CI/CD

Target: Months 14-18.

Goals:

- Implement scoped agent identity and permissions.
- Implement service identity and capability enforcement for agents, runners, workflow actors, and deployment actions.
- Implement mentioned repo-aware LLM participants in project rooms.
- Implement optional voice and screen rooms with recording, retention, export, and enterprise disablement policies.
- Support BYO LLM endpoints.
- Implement AI endpoint allowlists per org, project, room, task, and data classification.
- Implement group LLM session orchestration, room-role facilitation, citation enforcement, curated project memory, proposal-only output enforcement, and room-consensus publishing.
- Implement agent context citation and access logs.
- Implement signed versioned workflow specs, task-card workflow orchestration, patch-stack CI, permissioned command steps, runner scheduler, runner leases, secret leases, artifacts, logs, caches, release pipelines, SBOM, attestations, release provenance, and runner fleet views.
- Integrate sensitive action gate checks into protected releases, production deployments, package publishing, marketplace installs, and bounty/fund actions.
- Implement native package publish pipelines, container artifact metadata, package publish policy checks, supply-chain gate results, vulnerability finding task routing, and license policy gates in CI/release/deployment flows.
- Implement full CD core for generic command deploys, SSH/bare-metal, containers, and Kubernetes.
- Implement trust-tiered marketplace CPU/GPU/storage capacity offers for CI/cache/public mirror/encrypted blob/opt-in LLM workloads.
- Implement environment policies, required reviewers, optional task/room consensus, signed deployment records, and rollback proposals.
- Implement ops swarm workflows for CI diagnosis, runner health, node health, and deployment task proposals.
- Implement alerts, incidents, task-card incident linkage, policy-gated runbooks, status pages, SLOs, error budgets, autoscaling, placement decisions, and chaos drills for node operations.
- Implement policy gates for merge/apply, deploy, secret operations, exports, and payouts.

Exit criteria:

- Agent can answer from scoped repo and room context with citations.
- Agents and runners act through service identities and cannot exceed capability grants.
- Private AI context can be sent only to allowed endpoints, and every private context access is ledgered.
- Agent can propose a patch stack but cannot apply it without approval.
- Shared LLM sessions can draft plans, summaries, docs, comments, task updates, and proposed patch stacks, but cannot publish/apply without room consensus.
- Curated project memory excludes raw room history by default.
- Voice/screen rooms work for live review, pairing, office hours, release sessions, and incident coordination under project and enterprise policy.
- Signed release snapshots include artifacts, changelog, attestations, SBOM, and linked accepted patch stacks.
- Native package versions, release artifacts, and container images can be produced from signed release snapshots with digests, signatures, SBOMs, provenance, and attestations.
- CI runs per patch, per stack, per maintainer snapshot, and per release snapshot.
- Failed stack CI identifies the patch, step, runner, secret lease, cache, or environment gate involved.
- Runner logs, artifacts, cache records, secret leases, and attestations link to task cards, patch stacks, snapshots, and releases.
- Runner, node, relay, appliance, queue, storage, and marketplace-capacity failures create alerts, incidents, SLO impact, status updates, and task-card links.
- Policy-gated remediation can restart, drain, throttle, retry backups, clean caches, and reschedule runners while high-risk actions require approval.
- Generic command, SSH/bare-metal, container, and Kubernetes deploys produce signed deployment records and rollback proposals.
- Supply-chain gates can block patch-stack CI, package publish, release snapshots, deployments, and marketplace installs when signatures, SBOMs, provenance, advisories, vulnerability findings, license policy, or boundary policy fail.
- Governance gates can block protected release, package publish, deploy, bounty/fund, marketplace install, domain, moderation delegation, and maintainer-change actions when project approval is missing.
- Marketplace capacity workloads obey trust tier, workload class, attestation, expiry, and private catalog policy.
- Production deploys require policy gates, required reviewers, optional task/room consensus, and signed final approver records.
- Ops swarm can diagnose failed workflows and propose remediation.

## Phase 4: Marketplace, Moderation, And Enterprise Readiness

Target: Months 19-22.

Goals:

- Implement bounty workflows with escrow, acceptance, payout, and disputes.
- Implement project governance workflows for charters, maintainer councils, proposals/RFCs, signed decisions, sensitive action gates, succession, ownership transfer, disputes, appeals, public summaries, and enterprise governance policy.
- Implement social bounty moments in project feeds and rooms.
- Implement marketplace listings for agents, social bots, runners, and node operators.
- Implement sandboxed WASM repo apps, signed manifests/packages, capability grants, app storage, resource budgets, host APIs, event subscriptions, webhooks, scoped UI contributions, elevated full-UI grants, and policy-gated writes.
- Implement Rust reference SDK, generated schema clients where practical, CLI developer tooling, local extension test harness, manifest validation, permission simulation, event replay, and API compatibility reports.
- Implement trust-aware marketplace discovery by category, trust tier, verification, permissions, price model, region, workload class, and private catalog eligibility.
- Implement trust-aware package/advisory discovery for public native packages, versions, advisories, SBOM metadata, provenance, signatures, license metadata, yanked state, and moderation state.
- Implement project docs spaces, hybrid living/versioned docs, web/CLI authoring, task-card review publishing, docs knowledge sources, API/package docs, RFCs, ADRs, runbooks, docs assets, federated public docs, private docs boundaries, docs moderation/governance, and docs notifications.
- Implement vendor accounts, verification before paid/installable public listing publication, listing versions, permission review, install grants, billing, escrow, payouts, reviews, trust badges, and vendor analytics.
- Implement repo app marketplace/private catalog review for manifests, packages, UI scope, full-UI requests, host APIs, webhooks, resource budgets, update policy, and compatibility.
- Implement fiat-only public payment-provider integration, hybrid escrow, refunds, disputes, payout holds, tax profiles, invoices, vendor statements, and revenue share.
- Implement private/customer-node commerce policy: approved local fiat payment providers or disabled money flows.
- Implement entitlements and signed usage metering for agents, bots, runners, node operators, capacity, artifacts/cache, and paid communities.
- Implement marketplace and private-catalog supply-chain install gates for package/supply-chain tools, repo apps, agents, bots, runners, node operators, and capacity offers where policy requires signatures, SBOMs, provenance, advisories, vulnerability status, license status, and package custody proof.
- Implement unified in-app inbox, project/org inbox views, notification preferences, actionable notifications, metadata-minimal federation, repo-appliance detail fetch, notification audit events, attention routing, digest views, abuse controls, and enterprise notification policy.
- Implement layered moderation for projects, rooms, users, nodes, agents, bots, marketplace listings, bounties, payouts, runners, node operators, and capacity offers.
- Implement report/case queues, selected evidence boundaries, room/project enforcement, trust labels, blocklists, allowlists, rate limits, defederation, appeals, signed moderation audit events, and aggregate transparency reports.
- Implement marketplace safety actions and reputation-abuse defenses for bounty farming, review rings, sybil patterns, fake endorsements, marketplace manipulation, and low-quality moderation farming.
- Implement SSO/OIDC/SAML, SCIM, RBAC/ABAC, retention, export, legal hold, eDiscovery matters, customer-managed keys, customer root keys, break-glass access, private marketplace catalogs, boundary proof reports, policy simulation, and compliance reports.
- Implement license compliance workflows for license metadata, obligations, notice generation, allow/deny policies, compliance reviews, exceptions, and evidence bundle export.
- Integrate governance approvals with marketplace installs, bounty payouts, moderation delegation, package publishing, release operations, owner-domain changes, repo appliance mobility, and maintainer role changes.
- Run security reviews and enterprise pilot hardening.

Exit criteria:

- Marketplace supports bounties, agents, bots, runners, node operators, capacity sellers, paid communities, vendor verification, entitlements, install grants, usage metering, payouts, and tax profiles.
- Repo apps support private/custom node installs and verified marketplace installs with sandboxing, scoped UI surfaces, elevated full-UI approval, policy-gated writes, webhooks, SDK tooling, and audit events.
- Public fiat escrow supports authorization, capture, release, refund, dispute, payout hold, payout, invoice, vendor statement, and audit flows.
- Private catalog commerce supports approved local payment providers and disabled-commerce policy.
- Marketplace supports trust-tiered CPU/GPU/storage capacity and blocks use above the offer's trust tier.
- Marketplace discovery filters and ranks listings by trust, verification, permissions, pricing, region, workload class, incident history, and safety state.
- Public package/advisory discovery filters and ranks by package provenance, valid signatures, SBOM completeness, advisory state, license review state, yanked state, retention state, moderation state, and repo-appliance pointers.
- Enterprise admins can prove access, key, AI, runner, marketplace, export, and federation boundaries through `BoundaryLedger`, `DataMap`, and `TrustEvidenceBundle` workflows.
- Moderation workflows handle reporting, case routing, selected evidence, labels, blocks, room/project actions, node-level policy, marketplace safety actions, defederation, appeals, audit events, and transparency summaries.
- Trust cards display contribution history, reputation sources, endorsements, marketplace trust, moderation status, and verified identity links.
- Enterprise pilot customers can run private nodes and BYO LLM endpoints.
- eDiscovery, legal hold, break-glass, private catalog approval, and policy simulation workflows pass pilot acceptance.
- Supply-chain evidence bundles include package access, advisories, SBOMs, signatures, provenance, scans, license reviews, exceptions, gate decisions, and private package boundary crossings.
- Project governance supports charters, maintainer councils, proposals/RFCs, signed decisions, sensitive action gates, succession, disputes, appeals, public summaries, and enterprise/root-governed private records.
- In-app inboxes route mentions, reviews, CI failures, deploy approvals, governance approvals, marketplace disputes, moderation cases, identity/security events, and node incidents without leaking private payloads.
- Project docs support living pages, signed docs snapshots, task-card review publishing, public docs knowledge sources, API/package docs, and private docs custody.

## Phase 5: V1 Launch

Target: Months 23-24.

Goals:

- Launch public network beta to V1.
- Launch enterprise private-node product.
- Launch marketplace with selected trusted providers.
- Publish protocol, security, privacy, marketplace, and moderation documentation.
- Complete penetration testing and launch readiness review.
- Finalize support, incident response, and vulnerability disclosure process.

V1 launch criteria:

- Native project lifecycle works end to end without Git.
- Repo appliance per repo and node controller per node are production usable.
- Node operator SRE suite is production usable: console, health, telemetry policy, alerts, incidents, runbooks, updates, backups, restore, autoscaling, status pages, SLOs, and chaos drills.
- Owner-domain direct access and signed endpoint hints are production usable.
- Change graph, local-first work, explicit patch updates, maintainer snapshots, portable forks, equal CLI/web workflows, and signed release snapshots are production usable.
- Public project spaces are active and usable.
- Full community chat supports rooms, moderation, and agent participants.
- Moderation, trust, and safety controls are production usable for case routing, private evidence boundaries, room/project enforcement, federation trust labels, marketplace safety actions, appeals, and audit events.
- Optional voice/screen rooms support enterprise controls.
- Project-first feeds and proof-of-work reputation are production usable.
- Project search, public project knowledge search, contribution matching, trust/work ranking, official public embeddings, open discovery app views, saved searches, research collections, and discovery analytics are production usable.
- V1 P1 project docs and knowledge authoring are production usable for docs spaces, hybrid living/versioned docs, web/CLI authoring, task-card publishing, public docs knowledge sources, API/package docs, docs assets, federation pointers, private boundaries, moderation/governance, and notifications.
- V1 P1 developer extensibility is production usable for sandboxed repo apps, stable core extension APIs, scoped UI contributions, elevated full-UI grants, webhooks/event streams, Rust reference SDK, CLI developer tooling, and private/verified distribution.
- V1 P1 native packages and supply-chain security are production usable for native package publishing, release/container artifact security, SBOMs, provenance, signatures, advisories, vulnerability findings, license compliance, supply-chain gates, package discovery, and package boundary evidence.
- V1 P1 project governance is production usable for charters, maintainer councils, proposals/RFCs, decision records, sensitive action gates, succession, ownership transfer, disputes, appeals, public federation summaries, and enterprise governance policy.
- V1 P1 inbox and notification routing is production usable for unified inboxes, project/org inboxes, preferences, actionable notifications, metadata-minimal federation, direct detail fetch, audit events, digests, abuse controls, and enterprise policy.
- V1 P0 identity/auth is production usable for portable public identity, passkeys, CLI/device auth, sessions/devices, orgs/teams, project roles, service identities, signing keys, capability policy, enterprise SSO/SCIM bridge, and identity audit/boundary events.
- Universal task cards, shared LLM sessions, citations, consensus publishing, and curated project memory are production usable.
- Task-card driven CI/CD, signed workflow specs, runner leases, secret leases, artifacts, logs, caches, deployments, rollbacks, attestations, and release provenance are production usable.
- Repo-aware LLMs obey scope and policy.
- Federation works across three or more production nodes.
- Federation works across three or more production repo appliances.
- Repo local core survives official cloud outage.
- Private customer-node data boundary is verified.
- CI/CD core is production usable.
- Marketplace money flows are tested.
- Vendor marketplace flows are tested for verification, listing publication, entitlements, usage records, invoices, vendor statements, disputes, refunds, payout holds, payouts, and private catalog commerce.
- Enterprise controls pass pilot acceptance.
- Data boundary proof, customer root keys, AI endpoint allowlists, enterprise data map, eDiscovery, break-glass, and private marketplace catalogs are production usable.
- Package custody, private advisories, supply-chain gates, and license compliance evidence respect customer/root boundaries.
- Governance summaries, private governance records, sensitive action approvals, succession, and dispute evidence respect project, node, and customer/root boundaries.

## Alpha, Beta, And V1 Definitions

### Alpha

Alpha proves technical feasibility:

- Native VCS works for small projects.
- Identity, passkeys, CLI auth, and signing keys work for small projects.
- Patch stacks and project spaces exist.
- Project charters and governance proposal prototypes exist.
- Early federation works in controlled environments.
- Initial agents can answer from public project context.

### Beta

Beta proves real usage:

- Public projects can accept contributors.
- Project-first feeds, contributor onboarding, and proof-of-work reputation support public collaboration.
- Task cards and shared LLM sessions support real collaborative project work.
- Governance proposals, decision records, and sensitive action gate previews support real maintainer workflows.
- Early in-app inboxes route mentions, review requests, CI failures, governance approvals, moderation cases, marketplace disputes, identity/security events, and node incidents with pointer-only federation.
- Private nodes can run in pilot environments.
- Enterprise pilots can query boundary ledgers, rotate customer root keys, configure AI endpoint allowlists, and use early data map views.
- CI/CD and agents support real workflows.
- Moderation and marketplace flows exist with limited scale.
- Voice/screen rooms work under controlled beta policy.

### V1

V1 proves trust:

- Enterprises can rely on the privacy and control model.
- Enterprise admins can prove custody and policy decisions through boundary ledgers, data maps, trust evidence bundles, eDiscovery exports, and break-glass history.
- Public projects can build communities.
- Marketplace transactions are safe enough for broader rollout.
- Native package and supply-chain workflows are safe enough for public package publishing and enterprise pilots.
- Projects can prove who approved sensitive actions and how succession works.
- Federation and node operations are documented and supportable.

## Risk Register

| Risk | Severity | Mitigation |
| --- | --- | --- |
| New VCS slows adoption | High | Target greenfield, AI-native, and protocol-purist communities first; make web/CLI excellent |
| Native VCS model is too novel for developers | High | Make change graph, patch stacks, snapshots, forks, and releases inspectable in both CLI and web with strong docs and examples |
| Identity/auth foundation is too weak for federation | High | Ship passkeys-first auth, signing key rotation/revocation, CLI device auth, service identities, capability grants, and identity federation before broad public federation |
| Capability policy becomes hard to reason about | High | Keep roles as convenience mappings, require explicit denial reasons, expose grant chains in UI/CLI, and test policy decisions across users, orgs, agents, repo apps, runners, and nodes |
| Federation complexity delays launch | High | Start with constrained node/project federation before broad protocol scope |
| Repo-per-appliance model increases operational overhead | High | Build node controller lifecycle, resource budgets, health checks, updates, and degraded feature reporting before broad federation |
| Node operators cannot run appliance fleets reliably | High | Ship full node operator console, telemetry policy, alerts, incidents, runbooks, backups, restore, rollouts, SLOs, chaos drills, and capacity planning in V1 |
| Telemetry leaks private customer data | High | Default private/enterprise detailed telemetry to local-only, require explicit sink policy, redaction, and boundary evidence for aggregation |
| Automation remediates the wrong thing | High | Permit only policy-gated low-risk remediation by default and require approval for migration, deletion, keys, federation, and boundary changes |
| Direct routing fails behind NAT, firewalls, or bad domain setup | High | Support signed endpoint hints, owner-domain validation, cached CLI hints, and customer-approved relays |
| Official discovery outage is mistaken for repo outage | Medium | Make owner-domain access and cached endpoint hints first-class, with clear outage mode in web and CLI |
| Search or embeddings leak private data | High | Limit official embeddings to public project knowledge, require visibility-safe indexing, local/BYO private embedding policy, deletion propagation, and discovery audit events |
| Docs leak private knowledge or stale citations | High | Keep docs repo-appliance-first, enforce visibility before publish/index/embed/cite/federate, propagate tombstones, and require task-card review or governance gates for sensitive docs |
| Notifications leak private data or become spam | High | Use metadata-minimal signed pointers, direct repo-appliance detail fetch, visibility checks before routing, tombstone propagation, mutes, rate limits, trust labels, moderation state, and defederation filtering |
| Discovery ranking gets gamed | Medium | Rank by signed trust/work signals, labels, moderation state, freshness, abuse detection, and explainable ranking blockers instead of raw popularity |
| Repo app sandbox or UI control is abused | High | Require WASM sandboxing, manifest/package signatures, host API allowlists, scoped UI by default, elevated full-UI grants, resource budgets, app audit events, and private catalog review |
| Project governance is treated as documentation instead of enforceable authority | High | Model charters, councils, proposals, decision records, sensitive action gates, succession, disputes, and appeals as signed platform objects consumed by VCS, CI/CD, packages, marketplace, moderation, domains, and repo mobility |
| Maintainer capture, inactivity, or succession disputes damage public projects | High | Require chartered maintainer councils, delegated authority records, inactivity windows, backup maintainers, emergency stewards, ownership transfer workflows, disputes, appeals, and public governance summaries |
| Governance summaries leak private or sensitive records | High | Federate summaries only, apply redaction and visibility checks, keep private/enterprise governance under root policy, and add boundary ledger/eDiscovery integration |
| Moderation burden grows faster than product maturity | High | Build layered moderation from Phase 2 onward, then add report/case queues, trust labels, rate limits, defederation, marketplace safety actions, and transparency reporting before public launch |
| Live rooms increase abuse and privacy risk | High | Ship room moderation, retention, recording, and enterprise disablement before broad public launch |
| AI privacy promises are hard to verify | High | Make AI boundary tests part of launch criteria and enterprise demos |
| Data boundary proof is incomplete | High | Treat boundary ledger, customer root keys, data map, AI endpoint allowlists, and evidence bundles as V1 platform primitives |
| Break-glass or eDiscovery is weak | High | Build dual-approval emergency access, legal holds, discovery matters, exports, and post-access review into enterprise pilots |
| Private marketplace catalog bypass exposes regulated data | High | Require catalog approval and boundary ledger records before enterprise-private marketplace access |
| Collaborative AI publishes untrusted output | High | Enforce proposal-only outputs, required citations, room-consensus publishing, and audit trails |
| Marketplace fraud or malicious runners damage trust | High | Start with curated marketplace, strong verification, escrow, and enterprise allowlists |
| Marketplace payment compliance overwhelms V1 | High | Keep V1 fiat-only through established payment providers; avoid crypto, stablecoins, and custom custody |
| Vendor payouts do not reconcile with usage | High | Require signed usage records, invoices, vendor statements, payout status, and provider reconciliation before launch |
| Marketplace capacity is treated as safer than it is | High | Label capacity as temporary/untrusted by default; enforce trust tiers, workload classes, attestations, expiry, and private catalog approval |
| Full CD scope overwhelms V1 | High | Limit first-party deploy executors to generic commands, SSH/bare-metal, containers, and Kubernetes; push cloud-specific adapters to later or marketplace paths |
| Workflow specs drift from task-card decisions | High | Make task cards coordinate runs while execution always resolves to signed versioned workflow specs in project history |
| Runner isolation or secret leases are weak | High | Require microVM isolation for hosted/marketplace/untrusted jobs and short-lived scoped secret leases for sensitive access |
| Production deploys happen without explicit approval | High | Require environment policy gates, required reviewers, optional task/room consensus, and signed final approver records |
| Package custody leaks private artifacts | High | Keep package/artifact custody repo-appliance-first, store official public metadata/pointers only by default, and require package boundary ledger events for private movement |
| Supply-chain gates block legitimate work or miss real risk | High | Make gates policy-scoped, explainable, auditable, exception-capable, and backed by signed SBOM/provenance/signature/finding/license inputs |
| External package ecosystem parity overwhelms V1 | Medium | Limit V1 P1 to native packages, platform-produced release/container artifacts, and imported SBOM components |
| Public advisories or package search leak private security data | High | Federate public advisories only, keep private advisories inside customer/root boundaries, and propagate deletion/yank/moderation state to discovery |
| Enterprise scope overwhelms team | High | Pilot with a small number of regulated customers and cut nonessential parity features |
| No Git bridge blocks mainstream migration | Medium | Position V1 around new projects and revisit migration after V1 evidence |
| Local-first sync creates confusing conflicts | Medium | Require explicit patch update/rebase operations and preserve old/new review history |
| Rust-only implementation slows some frontend or integration work | Medium | Use Rust/Wasm for first-party web logic, keep schemas open for third-party integrations, and avoid exceptions unless they protect the product |
| Dual-license confusion hurts community trust | Medium | Publish clear governance, license rationale, and contributor terms early |
| Public network lacks critical mass | Medium | Seed flagship projects, bounties, agents, and community node operators |
| Reputation gets gamed | Medium | Base reputation on signed source events, maintainer endorsements, anti-spam controls, and auditability |
| Air-gapped and any-infrastructure support increases operational complexity | Medium | Define certified deployment profiles and support tiers |

## Launch Readiness Checklist

- Native VCS object integrity tested.
- Change graph, content addressing, signed VCS events, local-first sync, explicit rebase/update, maintainer snapshots, portable forks, and signed release snapshots tested.
- Stable Rust toolchain, dependency policy, unsafe policy, and no-polyglot rule verified in CI.
- Public identity, handle resolution, verified links, signing key rotation/revocation, passkeys, recovery, sessions/devices, step-up auth, CLI device auth, scoped tokens, token revocation, orgs/teams, project memberships, service identities, capability grants, policy decisions, SSO/SCIM, and identity boundary events tested.
- Patch stack workflow tested from CLI and web.
- Project charter, maintainer council, role grant, delegated authority, proposal/RFC, decision record, sensitive action gate, succession, dispute, and appeal workflows tested.
- Sensitive action gates tested for releases, package publishing, domain changes, bounty/fund actions, marketplace installs, moderation delegation, maintainer role changes, and ownership transfer.
- Public governance summary federation tested without leaking private discussions, private disputes, security details, or enterprise records.
- Enterprise governance policy tested with retention, legal hold, eDiscovery, data map, and boundary ledger integration.
- CLI/web VCS parity verified for all P0 flows.
- Three-node federation tested.
- Three-repo-appliance federation tested.
- Repo appliance lifecycle tested for create, start, stop, delete, export, import, and migration.
- Resource budget enforcement tested for CPU, GPU, RAM, storage, bandwidth, process count, and job count.
- Node operator console tested for controller status, repo appliance health, resource pressure, telemetry, alerts, incidents, backups, updates, capacity, status pages, SLOs, and outage mode.
- Telemetry policy tested for local-only, official aggregation, and approved third-party sinks with redaction and no private payload leakage.
- Policy-gated runbook remediation tested for restart, drain, throttle, backup retry, cache cleanup, and runner reschedule; high-risk migration, deletion, key, and federation actions require approval.
- Signed update channels, staged rollouts, canaries, rollback, and air-gapped update import tested.
- Backup and restore tested for repo graph, blobs, rooms, tasks, CI/CD records, package records, package artifacts, marketplace records, audit logs, key metadata, and appliance config.
- Autoscaling, placement decisions, quota pressure, SLO/error-budget reports, status pages, and chaos drills tested.
- Owner-domain/subdomain binding and signed endpoint hint verification tested.
- Direct browser/CLI routing tested without official cloud in the private payload path.
- Official cloud outage mode tested for repo web UI, VCS history, patch stacks, rooms, local search, releases, direct federation, and existing auth sessions.
- Project docs tested for collections, pages, navigation, web/CLI authoring, previews, task-card review publishing, signed docs snapshots, API/package docs, docs assets, docs knowledge sources, federation pointers, tombstones, and private custody.
- Live project rooms, voice/screen rooms, project-first feeds, proof-of-work reputation, and trust cards tested.
- Unified inbox, project/org inboxes, notification preferences, actionable notifications, metadata-minimal federation, direct detail fetch, notification audit events, digests, and enterprise notification policy tested.
- Trust-aware project search, public project knowledge search, contribution matching, saved searches, watchlists, research collections, discovery analytics, and open discovery app views tested.
- Official public embedding jobs tested to exclude private repo, room, task, bounty, package, advisory, CI/CD, marketplace, and enterprise content by default.
- Search index and embedding deletion/removal tested for deleted, hidden, moderated, expired, defederated, and visibility-changed sources.
- Discovery ranking tested against trust/work signals, labels, blocklists, allowlists, rate limits, moderation actions, reputation-abuse signals, and raw-popularity manipulation.
- Sandboxed repo apps tested for manifest/package signatures, WASM host API boundaries, capability grants, scoped UI surfaces, elevated full-UI approval, policy-gated writes, app storage, webhooks, SDK compatibility, local test harness behavior, update rollback, and audit events.
- Universal task cards, group LLM sessions, citation enforcement, room-consensus publishing, and curated project memory tested.
- Encrypted relay behavior tested.
- Private customer-node boundary tested.
- Customer root key and node key hierarchy tested.
- Boundary ledger records verified for storage, access, relay, export, AI, runner, federation, key, marketplace, package, advisory, and supply-chain gate events.
- Enterprise data map tested for projects, rooms, nodes, keys, regions, relays, runners, AI endpoints, package/advisory custody, and data flows.
- Repo-aware LLM scope tested.
- AI endpoint allowlists tested for approved and blocked endpoints.
- Shared LLM sessions verified not to publish/apply without consensus.
- Policy-gated agent action tests passing.
- CI/CD runner isolation tested.
- Task-card driven workflow run lifecycle tested: create, approve, pause, retry, cancel, diagnose, deploy, and roll back.
- Signed versioned workflow specs tested as project graph objects and patch-stack reviewed files.
- Patch-stack CI failure attribution tested for patch, step, runner, secret lease, cache, and environment gate.
- Permissioned command steps tested for undeclared secret, network, cache, artifact, deploy, and marketplace capacity access.
- Scoped runner leases and secret leases tested.
- Generic command, SSH/bare-metal, container, and Kubernetes deploys tested with environment policy gates.
- Deployment records, rollback proposals, build attestations, SBOM, and release provenance tested.
- Native package, release artifact, and container image publishing from signed release snapshots tested with digest, signature, SBOM, provenance, and attestation verification.
- Repo-appliance package custody tested so official discovery stores only public package/advisory metadata and signed pointers unless hosted storage is explicitly enabled.
- SPDX/CycloneDX SBOM generation, import, export, signing, and dependency graph indexing tested for native dependencies plus imported components.
- Public advisory federation and private enterprise advisory boundary tests passing.
- Vulnerability finding lifecycle tested for task cards, room/feed events, CI annotations, remediation tasks, patch-stack links, bounties, exceptions, and release blockers.
- Supply-chain gates tested for patch-stack CI, package publish, release snapshots, deployments, and marketplace installs.
- License metadata, obligations, notice generation, allow/deny policy, compliance reviews, exceptions, and evidence bundle export tested.
- Package/advisory discovery deletion, yanking, hiding, moderation, retention expiry, and visibility-change propagation tested.
- Trust-tiered marketplace capacity tested for allowed and blocked workload classes.
- Untrusted marketplace capacity verified not to be the sole canonical private repo store.
- Vendor account verification and paid/installable listing publication gates tested.
- Marketplace fiat escrow, payment authorization/capture, release, refund, dispute, payout hold, payout, tax profile, invoice, vendor statement, and revenue-share tests passing.
- Marketplace entitlement, install grant, and signed usage metering tests passing for agents, bots, runners, node operators, capacity, artifacts/cache, and paid communities.
- Private catalog commerce tested for approved local payment providers and disabled money flows.
- Moderation report/case routing, selected evidence, room/project enforcement, trust labels, blocklists, allowlists, rate limits, defederation, marketplace safety actions, appeals, audit events, reputation-abuse detection, and transparency report tests passing.
- Private room/feed/reputation events verified not to leak to public app views.
- SSO, SCIM, RBAC/ABAC tested.
- Audit export, retention, legal hold, backup, and restore tested.
- eDiscovery matters, legal holds, reviewer workflow, exports, and deletion exceptions tested.
- Break-glass dual approval, reason capture, scoped expiry, alerts, and post-access review tested.
- Private marketplace catalog approvals, supply-chain policy approvals, and blocked installs tested.
- Trust evidence bundle signatures, ledger checkpoints, package/advisory evidence, SBOM/provenance/signature evidence, license review evidence, and policy exceptions verified.
- Policy simulation tested before rollout.
- Security review and penetration test complete.
- Public documentation published.
- Incident response and vulnerability disclosure processes live.

## First Public Narrative

The launch message should be direct:

This is not another GitHub clone. It is an open, federated developer network where each project can run as its own repo appliance, code has signed portable history, communities live with the project, AI agents have accountable identities, private nodes keep private data private, and contributors can fund and perform work inside the same network where the software lives.
