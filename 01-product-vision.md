# Product Vision

## One-Line Positioning

Build the first federated, AI-native developer network: a fully open-source platform where code, project communities, patch stacks, CI, agents, bounties, and enterprise nodes operate as one portable network rather than a centralized forge.

## Why This Exists

GitHub, GitLab, and similar forges organize software around repositories and pull requests. That model is useful, but it leaves several important problems only partly solved:

- Open-source work is social, but forge products still treat conversation, contributor onboarding, maintainer updates, chat, sponsorships, and bounties as secondary systems.
- Enterprise code collaboration is increasingly constrained by data residency, AI privacy, auditability, and supplier risk, yet most hosted development platforms assume central control.
- AI agents are becoming real contributors, but current platforms treat them as integrations rather than scoped participants with identity, permissions, audit trails, and policy gates.
- AI collaboration is still mostly single-user. Developer teams need shared AI sessions where multiple people can steer work together, vote on proposals, and preserve decisions in project history.
- Git is powerful but old. Its collaboration layer is mostly external metadata, which makes federation, patch stacks, encrypted project state, and portable social context difficult to model cleanly.
- Branches, commits, pull requests, tags, and forks force the product to inherit Git's mental model. This platform should instead make changes, patch stacks, snapshots, releases, and portable forks native objects.

This product starts from a different premise: the core unit is not only a repo. It is a project space with code, people, agents, conversations, operations, money, governance, and history.

## Product Thesis

The winning developer platform after GitHub will look less like a centralized code host and more like a federated developer network.

It should let a project live on an official cloud node, an enterprise node, a public community node, a personal node, or an air-gapped private node. Users should still be able to follow projects, submit patch stacks, join rooms, run agents, fund work, and participate in public or private software communities across the network.

The platform should be AT-compatible for public federation where practical, while defining developer-specific lexicons and services for identity, version control, project spaces, project governance, patch stacks, runners, agents, bounties, releases, moderation, and enterprise governance.

## Target Users

### Public Open-Source Communities

Public projects need more than issues and pull requests. They need a place where contributors can understand what is happening, join conversation rooms, follow maintainer intent, claim work, submit patches, earn bounties, and collaborate with human and AI contributors.

For them, the product must feel like a social network built for software work:

- Project spaces with live text rooms, optional voice/screen sessions, announcements, releases, contribution queues, and social updates.
- Public profiles, follows, mentions, proof-of-work reputation, trust/work-ranked project discovery, public project knowledge search, contribution matching, trust cards, and contributor history.
- Bug bounties, paid work, sponsorship-like project funding, and marketplace monetization.
- Moderation and trust systems suitable for public, federated communities.

### Regulated Enterprises

Enterprises need private code collaboration that can still benefit from AI, CI, marketplace tooling, and federation without sending sensitive data through a vendor-controlled cloud.

For them, the product must support:

- Self-hosted nodes, private meshes, air-gapped deployments, and hosted private tenants.
- End-to-end protection where feasible, customer-controlled keys, node encryption, audit logs, retention, export, legal hold, and data residency.
- BYO LLM endpoints and customer-approved AI processing boundaries.
- Policy-gated agent actions for code, CI, deployment, incident, and node operations.
- Private project governance with enterprise-root policy, retention, eDiscovery, boundary ledger evidence, and customer-controlled visibility.

### AI-Native Development Teams

Teams increasingly expect AI agents to read code, discuss architecture, propose patches, diagnose failures, run checks, and operate infrastructure.

For them, the product should make agents first-class:

- Named participants in rooms and project spaces.
- Universal task cards and facilitated group LLM sessions that rooms can control together.
- Scoped access to repos, chats, workflows, and environments.
- Auditable actions tied to identity, permission, policy, and approval.
- Marketplace distribution for specialized agents, social bots, runners, and automations.

## Differentiation

### Not A GitHub Clone

The product does not try to copy GitHub's object model. V1 deliberately avoids Git compatibility, GitHub-compatible APIs, and Git bridge behavior. This is a strategic choice: it creates room for a native VCS built around signed project history, patch stacks, federation, encrypted metadata, portable identities, and social context.

### Native Change Graph

The VCS is built around a change graph rather than branches, commits, and pull requests. Developers create typed changes, arrange them into patch stacks, review each patch, explicitly update or rebase conflicts, and let maintainers apply accepted stacks into signed canonical snapshots.

The same VCS workflows must work in the native CLI and web app. Users should be able to work locally while offline, sync later, verify signed history, create portable forks, and publish signed release snapshots without Git.

### Portable Identity And Capability Policy

Public identity is portable and AT-style: users get handles, stable IDs, signing keys, profiles, optional verified links, and pseudonymous participation. Authentication should be passkeys-first with recovery, session/device management, CLI device auth, and step-up checks for sensitive actions.

Permissions are capability-based. Roles, attributes, signed capability grants, object-scoped policy, expiry, delegation, and denial reasons define what humans, agents, repo apps, runners, node controllers, and marketplace tools can do.

### Native Social Open Source

Open-source participation is treated as a primary surface, not a tab attached to a repo. Every major project has a project space containing:

- Code and patch stacks.
- Realtime text rooms, threaded chat, optional voice/screen sessions, and pinned project context.
- Maintainer announcements.
- Contribution calls and proposal discussions.
- Bounty and funding opportunities.
- Releases, roadmap updates, and live activity.
- Mentioned repo-aware agents and social bots.
- Proof-of-work reputation, trust cards, and project-first feeds.

### Native Project Governance

Project authority is treated as product state, not a wiki page. Public and private projects can define charters, maintainer councils, delegated roles, RFC/proposal workflows, signed decision records, sensitive action gates, and succession rules.

Governance approvals can be required before releases, package publishing, domain changes, bounty/fund use, marketplace installs, moderation delegation, maintainer changes, and ownership transfer. Public projects federate governance summaries for discovery and trust; private governance records stay inside customer/root boundaries unless explicitly exported.

### Trust-Aware Discovery

Discovery should reward useful project work rather than raw attention. V1 search should help users find public projects, public project knowledge, contribution opportunities, marketplace tools, node operators, and capacity offers through trust/work ranking, citations, visibility-safe indexing, and public-only official embeddings.

### Federation And Node Ownership

Users can rely on official hosting, but the platform does not require central hosting. Enterprises and communities can run their own nodes. Each repo runs as its own constrained repo appliance process, supervised by a node controller, so a project can keep serving its web UI, VCS history, rooms, releases, and local search from an owner-controlled domain even if the main official site is unavailable.

Official services coordinate public discovery through signed pointer records and endpoint hints. Private federated repo payloads do not route through official servers by default; browser and CLI clients connect directly to the repo appliance or to a customer-approved relay.

### Enterprise Trust And Boundary Proof

Regulated customers need proof, not promises. V1 should expose a data boundary ledger, customer root keys, AI endpoint allowlists, enterprise data map, eDiscovery workflows, break-glass controls, and private marketplace catalogs so admins can see where private data went, which keys protected it, which endpoints processed it, and which policy allowed the action.

### AI With Permission Boundaries

LLMs do not get ambient access to everything. They join project spaces and rooms as named scoped participants. They see only permitted context, cite their sources, and propose changes or operations through policy-gated workflows.

### Collaborative AI Workspaces

Rooms can create universal task cards and run facilitated multiuser LLM sessions around them. Maintainers, moderators, and trusted contributors can facilitate these sessions; the group can use room consensus to approve AI proposals into visible project artifacts. This makes AI a shared project workflow rather than a private chatbot.

### Task-Card Driven CI/CD

CI/CD is coordinated from universal task cards, but execution resolves to signed versioned workflow specs in the project graph. This keeps build, test, deploy, rollback, and release work social and auditable at the same time. V1 should support patch-stack CI, scoped secret leases, isolated runners, artifacts, logs, attestations, signed release provenance, and full CD core for generic commands, SSH/bare-metal, containers, and Kubernetes.

### Native Supply Chain

Packages and artifacts should inherit the same custody model as repos. Repo appliances serve native packages, release artifacts, container images, SBOMs, signatures, provenance, and advisories; official services index public metadata and pointers unless hosted storage is explicitly selected. V1 P1 focuses on native packages, platform-produced release/container artifacts, vulnerability workflows, supply-chain gates, and license compliance rather than broad external registry parity.

### Marketplace-Native Economy

The product is fully open source with dual licensing, but revenue is centered on network value:

- Bounties and paid project work.
- Agent and social bot marketplace.
- Repo app and UI extension marketplace for custom project tools.
- Native package, supply-chain, advisory, scanning, signing, and license-compliance tools.
- Runner marketplace.
- Trust-tiered marketplace capacity for temporary CPU, GPU, and storage.
- Node operator marketplace.
- Hosted services, support, certification, and enterprise licensing where needed.

## Product Principles

- **Own your node:** Users and organizations can choose official cloud, private hosting, or independent nodes.
- **Own your identity:** Public users should have portable handles, stable IDs, signing keys, and optional verified links that survive node movement.
- **Own your repo runtime:** Each repo should be portable as a constrained appliance with its own web server, federation endpoints, resource budget, and owner-domain pointer.
- **Public by choice, private by default:** Private customer-node data should not route through official servers unless explicitly configured.
- **Direct by default:** Official servers can help users find public repos and public package metadata, but private repo payloads, private package/advisory payloads, room traffic, and CLI sync should use direct browser/CLI connections or customer-approved relays.
- **Trust must be provable:** Enterprise customers should be able to inspect data boundary events, customer root keys, AI endpoint use, runner access, marketplace installs, exports, and break-glass access from one administrative model.
- **Authority must be explicit:** Project charters, maintainer councils, signed decisions, sensitive action gates, and succession rules should define who can act for a project.
- **Agents are accountable:** AI actions require identity, scope, logs, and policy.
- **Tools are actors:** Agents, bots, repo apps, runners, node controllers, and marketplace tools need service identities, scoped keys, capability grants, and audit trails.
- **Agents are invited into rooms:** Repo-aware agents should respond when mentioned, cite scoped context, and propose tasks or patch stacks without ambient access.
- **AI work is collaborative:** Shared LLM sessions should attach to task cards, expose room timeline history, require citations, and publish outputs only through consensus.
- **Delivery is collaborative and signed:** CI/CD should be coordinated through task cards, executed from signed workflow specs, and gated by environment policy, required reviewers, and task consensus for protected deploys.
- **Supply-chain trust is part of delivery:** Native packages, release artifacts, container images, SBOMs, signatures, provenance, advisories, vulnerability findings, and license gates should be linked to the same task cards, patch stacks, release snapshots, and boundary ledgers as code work.
- **History is a graph of work:** Changes, patch stacks, snapshots, forks, releases, reviews, and VCS events should be explicit signed objects rather than hidden branch metadata.
- **Conversation is part of software history:** Key project decisions, rooms, proposals, and patch discussions are linked to project state.
- **Governance is enforceable:** Roadmap decisions, releases, package publishes, domain changes, bounty/fund use, marketplace installs, moderation delegation, and maintainer changes can require signed project approval before execution.
- **Reputation follows work:** Public trust should come from accepted patches, reviews, triage, docs, completed bounties, maintainer endorsements, and trusted moderation actions.
- **Discovery follows work:** Search and recommendations should rank releases, accepted patch stacks, contribution calls, bounties, maintainer broadcasts, proof-of-work reputation, trust labels, freshness, and moderation state rather than raw popularity.
- **Federation requires governance:** Layered moderation, case queues, trust labels, allowlists, blocklists, rate limits, appeals, transparency reports, and private evidence boundaries are core architecture, not later community features.
- **Open source is the growth engine:** Protocols, server, CLI, SDKs, and public network behavior should be inspectable, forkable, and extensible.
- **Extensibility must be bounded:** Custom repo apps should run through signed WASM packages, scoped permissions, policy-gated writes, and reviewed UI control rather than native node plugins.
- **One stable implementation language:** First-party production code should be Rust on the stable toolchain. The project should avoid a mixed-language service architecture because the platform needs a small, auditable, memory-safe engineering surface.

## Success Criteria

V1 is successful when the platform can prove these outcomes:

- A native project can move from idea to patch stack to review to CI to release without Git.
- Public identities, passkeys, CLI device auth, organizations, project roles, service identities, signing keys, and capability policy work across nodes.
- A developer can work offline, create a change graph and patch stack, sync later, resolve conflicts through explicit patch updates, and use the same flow in CLI and web.
- A public project can build an active project space with live rooms, voice/screen sessions, contributors, bounties, mentioned agents, releases, and project-first feed activity.
- A project can define a charter, maintainer council, governance proposals, signed decision records, sensitive action gates, and succession rules that remain enforceable from the repo appliance.
- Users can find projects, contribution opportunities, public project knowledge, and trusted marketplace tools through visibility-safe search, contribution matching, and trust/work ranking.
- Contributor trust can be explained through proof-of-work reputation and trust cards.
- Public federation can handle reports, room/project enforcement, trust labels, anti-spam controls, marketplace safety actions, appeals, and aggregate transparency without routing private customer-node evidence through official services by default.
- A private enterprise can run its own node while keeping private payloads outside official infrastructure.
- A repo appliance can keep repo-local core features available during an official cloud outage.
- A node operator can run many repo appliances with health, telemetry policy, incidents, policy-gated runbooks, updates, backups, restore, autoscaling, status pages, SLOs, and chaos drills.
- Official discovery can return signed endpoint hints while browser and CLI clients connect directly to repo appliances.
- Enterprise admins can prove custody through `BoundaryLedger` events, `CustomerRootKey` hierarchy, searchable `DataMap` views, AI endpoint allowlists, eDiscovery exports, break-glass records, and private marketplace catalog approvals.
- A repo-aware LLM can participate in a room, answer from scoped context, propose a patch, and stay inside policy limits.
- A room can create a universal task card, run a facilitated group LLM session, vote on an AI proposal, and publish the accepted output with citations and audit history.
- A task card can drive CI/CD from a signed workflow spec, run checks per patch and stack, deploy through approved environments, and produce artifacts, logs, SBOM, attestations, deployment records, rollback proposals, and release provenance.
- A project can publish native packages, release artifacts, and container images from signed release snapshots with digest, signature, SBOM, provenance, advisory, vulnerability, license, and supply-chain gate evidence.
- A project can federate across at least three repo appliances with signed history, owner-domain pointers, encrypted relays, and enterprise-root authority.
- Marketplace flows work for bounties, agents, social bots, runners, node operators, capacity sellers, paid communities, vendor verification, fiat escrow, entitlements, usage metering, payouts, disputes, and trust verification.
- Custom hosted nodes and verified vendors can extend repo spaces through sandboxed repo apps, stable APIs, scoped UI contributions, policy-gated writes, and SDK tooling.
