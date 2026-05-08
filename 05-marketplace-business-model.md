# Marketplace And Business Model

## Business Thesis

The platform is fully open source and dual licensed. Revenue should come primarily from network value rather than locking up the core developer experience.

The marketplace is the business engine:

- Bounties and paid project work.
- AI agents and repo-aware social bots.
- Collaborative AI task workflows built around universal task cards and shared LLM sessions.
- Workflow runners.
- Native package, supply-chain, advisory, scanning, signing, and license-compliance tools.
- Node operators.
- Paid project communities and subscriptions.
- Trust cards and proof-of-work reputation that make paid contribution and marketplace decisions easier.
- Hosted services, certification, enterprise licensing, and support.

This aligns the company with the ecosystem: more projects, nodes, agents, runners, and contributors make the network more useful.

## Source Strategy

### Fully Open Source Core

The open-source core should include:

- Server/node implementation.
- Native VCS core.
- CLI.
- Federation protocol and lexicons.
- Web app core.
- SDKs.
- Runner protocol.
- Agent protocol.
- Native package, advisory, SBOM, provenance, signing, and supply-chain gate protocols.
- Task card, group LLM session, citation, consensus, and project memory protocols.
- Moderation interfaces.
- Marketplace integration APIs.

The reference implementation should be Rust across all first-party production runtime code. Third-party marketplace vendors may build agents, runners, bots, and node integrations in other languages, but the official platform should not depend on a polyglot service stack.

### Dual License

Use dual licensing to preserve openness while supporting enterprise adoption.

Recommended posture:

- Community license for open collaboration and self-hosted use.
- Commercial license for customers who need different legal terms, warranties, indemnity, certified builds, support, or embedded distribution rights.

The exact license family should be decided with counsel, but the intent is clear: the commons should be useful on its own, and commercial terms should sell trust, support, certification, and operational value.

## Revenue Lines

### Marketplace Fees

Take a percentage of marketplace transactions:

- Bug bounties.
- Paid tasks.
- Agent installs or usage.
- Social bot installs or usage.
- Runner minutes.
- Native package and supply-chain tool installs or usage.
- Trust-tiered CPU/GPU/storage capacity usage.
- Node operator hosting.
- Paid project/community subscriptions.

### Hosted Services

Offer official hosting for:

- Public projects.
- Private tenants.
- Enterprise-managed private tenants.
- Hosted runners.
- Hosted agents.
- Public app views and discovery.
- Marketplace services.

### Enterprise Commercial Terms

Sell:

- Commercial license.
- Certified enterprise builds.
- Support SLAs.
- Compliance packages.
- Private marketplace catalogs.
- Boundary proof reports and trust evidence bundles.
- Enterprise data map and policy simulation packages.
- Deployment assistance.
- Security reviews.
- Training.
- Premium admin tooling where compatible with the open-source strategy.

### Certification And Trust

Charge for trust programs:

- Verified runner provider.
- Verified node operator.
- Verified agent vendor.
- Verified social bot.
- Security-reviewed marketplace listing.
- Enterprise-approved catalog programs.
- Boundary proof and custody evidence review.
- Vendor verification and security review programs.

## Marketplace Categories

### Bounties And Paid Work

Bounties are native project-space objects, not external links.

Required capabilities:

- Bounty creation.
- Funding and escrow.
- Acceptance criteria.
- Claiming or open competition.
- Patch stack linkage.
- Maintainer approval.
- Governance approval when the project charter requires it.
- Payout.
- Dispute process.
- Public or private visibility.
- Reputation effects.
- Feed and room events for creation, funding, claiming, completion, payout, and disputes.

### Agents

Agents are paid or free AI workers with scoped permissions.

Categories:

- Collaborative task agents.
- Group facilitation agents.
- Citation-checking agents.
- Project memory agents.
- Code review agents.
- Test generation agents.
- Security remediation agents.
- Documentation agents.
- CI diagnosis agents.
- Release note agents.
- Triage agents.
- Ops agents.

Agent listings must show:

- Service identity, signing key state, and install owner.
- Permissions requested.
- Model/provider requirements.
- Data access behavior.
- Whether the agent supports task cards, shared LLM sessions, citations, consensus workflows, and curated project memory.
- AI endpoint policy compatibility.
- Private catalog approval status.
- Pricing.
- Vendor identity.
- Reviews.
- Verification status.
- Enterprise compatibility.

### Social Bots

Social bots participate in project spaces and rooms.

Examples:

- Welcome bot.
- Triage bot.
- Release announcement bot.
- Meeting summary bot.
- Contributor mentor bot.
- Moderation assistant.
- Bounty matching bot.
- FAQ bot.

Bots must declare room and project permissions clearly.

### Repo Apps And UI Extensions

Repo apps extend a repo appliance or project space with custom hosted-node features and verified marketplace tools.

Examples:

- Custom project tabs and dashboards.
- Docs tools, diagrams, forms, analytics, and workflow editors.
- Linter/check apps and project-specific quality gates.
- Task-card, room, CI/release, and admin actions.
- Scoped CSS/theme assets.
- Elevated full-UI customizations for private/custom nodes or specially reviewed verified apps.

Repo app listings must include:

- Signed manifest and package version.
- Repo app service identity, signing key state, install owner, and capability grants.
- WASM sandbox/runtime requirements.
- UI contributions and requested `UiControlScope`.
- Whether full UI control is requested.
- Host APIs and data permissions.
- Event subscriptions and webhook endpoints.
- App resource budget.
- App storage, retention, backup, and export behavior.
- Policy-gated write behavior.
- Compatibility report for stable V1 extension APIs.
- Vendor verification and private catalog approval status.

### Native Packages And Supply-Chain Tools

Native package and supply-chain marketplace support is V1 P1 and must remain repo-appliance-first. Marketplace listings can help projects publish, scan, verify, and consume native packages, release artifacts, container images, SBOMs, provenance, advisories, and license evidence, but broad external registry parity is not V1 scope.

Allowed marketplace surfaces:

- Native package helper apps.
- SBOM generation, import, validation, and evidence tools.
- Vulnerability and container scan tools.
- License compliance review and notice-generation tools.
- Supply-chain policy templates and gates.
- Advisory workflow tools.
- Provenance, signing, and attestation helpers.

Listings must disclose:

- Package, artifact, advisory, SBOM, provenance, signature, license, and vulnerability data accessed.
- Whether package artifacts stay on repo appliances or use explicit hosted storage.
- Supply-chain gate behavior and policy-gated writes.
- Private catalog and enterprise boundary compatibility.
- Supported open standards such as SPDX, CycloneDX, SLSA-style provenance, in-toto-style attestations, and Sigstore-compatible signing/log concepts.

### Paid Project Communities

Paid project communities attach monetization to the project space instead of sending maintainers to external community tools.

Required capabilities:

- Free and paid follower tiers.
- Maintainer broadcasts by tier.
- Private or supporter-only rooms.
- Public previews for releases, bounties, and contribution calls.
- Enterprise controls to block paid community features where policy requires.
- Clear separation between paid access and open-source license rights.

### Runners

Runner marketplace lets projects buy compute for workflows.

Runner listings should include:

- Runtime type.
- Isolation model.
- MicroVM/container/process support.
- Regions.
- Performance tier.
- Security verification.
- Pricing.
- Supported workload types.
- Supported workflow and deployment classes.
- Attestation support.
- Secret lease compatibility.
- Enterprise allowlist status.
- Private catalog approval status.

### Trust-Tiered Capacity

Users and organizations can sell unused CPU, GPU, and storage capacity for CI, cache, public mirrors, encrypted blobs, and opt-in LLM inference.

Capacity offers must be treated as temporary and potentially unsafe unless verified:

- Unverified capacity is limited to low-trust temporary workloads.
- Verified capacity can run broader CI/cache workloads with attestation and reputation.
- Enterprise-approved capacity requires contracts, stronger verification, and policy controls.
- Private-catalog-approved capacity is required before touching enterprise-private data.
- No untrusted marketplace capacity can be the sole canonical private repo store.

V1 workload classes:

- Public CI.
- Public cache.
- Public mirror.
- Encrypted blob storage.
- Opt-in LLM inference.
- Generic deploy support.
- Container/Kubernetes deploy support.
- Enterprise-private workloads with private catalog approval only.

Capacity listings should include:

- CPU, GPU, RAM, storage, bandwidth, and region.
- Workload classes allowed.
- Trust tier.
- Isolation model.
- Attestation support.
- SLOs, status, incident history, autoscaling/placement behavior, quota pressure behavior, and telemetry policy.
- Workflow log, artifact, and cache retention behavior.
- Secret lease and deploy support.
- Expiry and revocation behavior.
- Pricing.
- Reputation and incident history.

### Node Operators

Node operators provide hosted nodes for communities, regions, industries, or enterprises.

Node operator listings should include:

- Jurisdiction and regions.
- Data residency posture.
- Repo appliance capacity and per-repo resource budget limits.
- Owner-domain/subdomain support.
- Uptime targets.
- Published SLOs, status page, incident history, backup/restore posture, telemetry policy, and support response targets.
- Update channel, rollout, rollback, and maintenance-window policy.
- Relay support.
- Supported deployment modes.
- Supported custody modes.
- Moderation policy.
- Private catalog approval status.
- Pricing.
- Trust/certification status.

### Private Marketplace Catalogs

Private catalogs let enterprises use the public ecosystem without giving every marketplace listing a path into regulated environments.

Required capabilities:

- Admin approval for agents, runners, social bots, repo apps, native package/supply-chain tools, node operators, and integrations.
- Permission, data access, custody mode, AI endpoint, runner, package/advisory custody, supply-chain gate, license, and key-use review before approval.
- Repo app manifest, host API, UI control, full-UI grant, event subscription, webhook, app storage, and resource-budget review before approval.
- Catalog scope by enterprise, org, project, room, environment, and data classification.
- Boundary ledger records for installs, updates, removals, repo app data access, full-UI grants, webhook delivery, runner use, agent use, bot use, package/advisory access, supply-chain gate decisions, and node operator activity.
- Trust evidence export showing approved listings, policy exceptions, usage, and blocked install attempts.

### Trust-Aware Marketplace Discovery

Marketplace discovery must help buyers find safe ecosystem tools without treating every open listing as equally trustworthy.

Searchable marketplace fields:

- Category: agent, social bot, repo app, native package/supply-chain tool, runner, node operator, capacity offer, paid community, bounty, or paid work.
- Trust tier and verification state.
- Permissions, host APIs, UI control scope, full-UI request, and data access requested.
- SBOM, signature, provenance, advisory, vulnerability, license, and supply-chain gate requirements where relevant.
- Price model and plan type.
- Region, jurisdiction, and data residency posture.
- Workload class, runner isolation, capacity limits, and deployment support.
- Private catalog eligibility and enterprise approval state.
- Incident history, SLOs, support posture, reviews, usage signals, and marketplace safety state.

Ranking must use trust/work signals rather than raw popularity alone. Verified vendors, successful installs, compatibility reports, completed bounties, reliable runner/capacity usage, signed package provenance, valid signatures, SBOM completeness, advisory status, license review state, incident history, dispute rate, trust labels, moderation state, and private catalog approvals should affect ranking and filters. Hidden, suspended, disputed, defederated, vulnerable, license-blocked, yanked, or blocked listings must be removed or demoted through discovery deletion/moderation propagation.

## Vendor Marketplace Operations

V1 marketplace operations are vendor-first and cover all seller categories: agents, social bots, repo apps, runners, node operators, capacity sellers, paid project communities, and paid work/bounty participants.

Vendor onboarding:

- Vendors create `VendorAccount` profiles.
- Paid or installable public listings require `VendorVerification` before publication.
- Verification covers identity, business status, payout account, tax profile, security posture, support contact, and category-specific checks.
- Open listings are allowed with tiers: unverified vendors can draft listings or publish non-installable/unpaid profiles; verified vendors can publish paid or installable listings subject to trust tier.

Payment model:

- V1 uses fiat-only payment rails through established payment providers.
- Public marketplace transactions use platform-managed escrow, capture, release, refund, dispute, payout hold, and payout flows.
- Private/customer nodes can use approved local fiat payment providers or disable commerce entirely.
- V1 does not support crypto, stablecoins, or custom custody.

Pricing and entitlement:

- Plans support free, one-time, subscription, usage-based, bounty escrow, runner minutes, capacity usage, node hosting, and paid community tiers.
- Purchases create `Order`, `Entitlement`, and `InstallGrant` records scoped to project, org, room, environment, runner, agent, bot, or private catalog.
- Usage-based products emit signed `UsageRecord` records before invoice, vendor statement, revenue-share, or payout calculation.
- Entitlements and installs fail closed when payment state, escrow state, trust tier, listing version, private catalog approval, or commerce policy is invalid.
- Supply-chain-sensitive installs also fail closed when required signatures, SBOMs, provenance, advisories, vulnerability findings, license policy, package custody, or supply-chain gate results are missing or failing.
- Governance-sensitive installs, bounties/fund use, paid community changes, full-UI grants, and payout exceptions also fail closed when the project charter requires approval and no valid `GovernanceApproval` exists.

Vendor operations:

- Vendors receive dashboards for installs, usage, gross volume, platform fees, refunds, disputes, payout status, trust tier, incidents, reviews, API compatibility, webhook health, and private catalog approvals.
- Vendors, buyers, maintainers, marketplace operators, and enterprise admins receive in-app notifications for installs, entitlement changes, usage anomalies, invoices, payout holds, disputes, refunds, listing reviews, suspensions, trust-tier changes, and private catalog approvals.
- Vendors receive invoices/statements and payout records for every settlement cycle.
- P1 marketplace webhooks notify vendor systems about install, uninstall, entitlement, usage, invoice, payout, dispute, refund, review, suspension, and trust-tier changes. These webhooks are vendor integrations, not user notification delivery.

## Pricing Strategy

### Marketplace

Use transaction-based fees:

- Bounty payout percentage.
- Runner usage percentage.
- Capacity usage percentage for CPU/GPU/storage offers.
- Agent/bot subscription percentage.
- Node operator revenue share.
- Paid community/project subscription percentage.

### Hosted Cloud

Use simple hosted pricing:

- Free public projects with fair-use limits.
- Paid private hosted tenants.
- Hosted runner usage.
- Hosted deployment and environment usage where enabled.
- Hosted AI usage where enabled.
- Storage and artifact usage.
- Premium support.

### Enterprise

Enterprise pricing should combine:

- Commercial license.
- Support tier.
- Certified builds.
- Compliance package.
- Boundary proof and evidence bundle package.
- Data map and policy simulation package.
- Optional hosted private tenant.
- Optional marketplace governance package.
- Optional deployment/professional services.

Avoid making ordinary open-source collaboration depend on paid seats.

## Ecosystem Incentives

The platform should make ecosystem participants successful:

- Maintainers earn through bounties, paid communities, and project funding.
- Contributors earn through bounties and reputation.
- Agent vendors earn through installs and usage.
- Runner providers earn through compute usage.
- Node operators earn through hosting.
- Enterprises get private control without losing access to the ecosystem.
- Public users get a richer social open-source network.

## Trust And Safety For Commerce

Marketplace trust controls:

- Vendor verification before paid or installable public listings publish.
- Vendor identity, service identity, signing key, and capability grant checks for installable tools.
- Listing review.
- Permission manifests.
- Security scan results.
- Reviews and ratings.
- Proof-of-work reputation and trust-card signals.
- Abuse reporting.
- Refund/dispute process.
- Escrow for bounties.
- Escrow holds for paid work, risky usage, disputes, payout timing, and marketplace safety actions.
- Trust-tier limits for install scope, workload classes, enterprise visibility, private catalog eligibility, and payout timing.
- Enterprise allowlists.
- Private marketplace catalogs.
- Data boundary ledger records for enterprise-private marketplace access.
- Customer root key and custody-mode compatibility.
- Marketplace safety actions for listings, vendors, agents, bots, runners, node operators, capacity offers, bounties, payouts, and installs.
- Supply-chain safety actions for package/supply-chain listings, package-helper apps, advisory tools, scan tools, signing helpers, license tools, and installs that violate package custody or gate policy.
- Suspension, delisting, payout hold, bounty participation restriction, install block, and takedown.
- Appeal records and signed moderation audit events for marketplace enforcement.
- Reputation-abuse detection for bounty farming, review rings, fake endorsements, capacity manipulation, and low-quality moderation farming.

High-risk categories such as runners, agents, node operators, and payout-enabled listings need stronger review than simple project templates or bots.

Marketplace safety must follow the same layered moderation model as the public network. Official marketplace operators can suspend or delist marketplace objects, but enterprise-private catalog decisions remain governed by enterprise root policy and private customer-node evidence boundaries.

## Go-To-Market

### Phase 1: Protocol And Community Credibility

Audience:

- Open-source maintainers.
- Federation advocates.
- AI-native developer teams.
- Developer tool builders.

Motion:

- Publish protocol drafts.
- Build in public.
- Run flagship public projects on official nodes.
- Invite agent, runner, and bot developers early.

### Phase 2: Enterprise Pilots

Audience:

- Regulated engineering teams.
- AI-constrained enterprises.
- Organizations with data residency concerns.
- Companies experimenting with internal developer platforms.

Motion:

- Private node pilots.
- BYO LLM demonstrations.
- Data boundary ledger, enterprise data map, and customer root key demos.
- eDiscovery, break-glass, and trust evidence bundle demos.
- Policy-gated agent workflows.
- Private marketplace catalogs.

### Phase 3: Public Network Launch

Audience:

- Open-source projects.
- Contributors.
- Agent vendors.
- Runner providers.
- Public node operators.

Motion:

- Bounties and paid contribution campaigns.
- Featured project spaces.
- Marketplace launch partners.
- Public federation demonstration.
- Community moderation program.

## Key Metrics

Product metrics:

- Active project spaces.
- Active rooms.
- Voice/screen sessions started.
- Task cards created and completed.
- Shared LLM sessions started.
- AI proposals accepted through room consensus.
- Citation coverage for substantive AI answers.
- Project feed events consumed.
- Change objects created.
- Patch stacks created and accepted.
- Patch stack update/rebase rate.
- Local-first sync success rate.
- Portable forks created and upstream proposals accepted.
- Signed release snapshots published.
- Repo appliances created, running, stopped, migrated, and restored.
- Direct endpoint hint resolutions.
- Repo-local outage sessions served.
- Time from patch proposal to accepted release.
- Proof-of-work reputation events.
- Contributor onboarding conversion.
- CI runs and runner utilization.
- Workflow specs created and reviewed.
- Workflow runs created from task cards.
- Deployment records and rollback proposals.
- Build attestations and release provenance records.
- Secret leases issued and denied.
- Agent actions and approval rates.
- Federated node count.
- Public project follows and contribution events.

Marketplace metrics:

- Vendor accounts created and verified.
- Paid/installable listing approval rate.
- Marketplace search impressions, result clicks, trust/ranking blockers, and install conversion from discovery.
- Entitlements and install grants issued.
- Bounty volume.
- Bounty claim-to-completion rate.
- Agent installs and usage.
- Repo app installs, active versions, UI contribution usage, webhook delivery health, compatibility failures, and policy-gated write approvals.
- Collaborative task-agent installs and usage.
- Runner marketplace gross volume.
- Marketplace capacity gross volume.
- Capacity utilization by trust tier.
- Marketplace CI/CD workload volume by workload class.
- Marketplace deployment workload volume.
- Node operator gross volume.
- Node operator uptime, SLO burn, incidents, restore success rate, and status-page accuracy.
- Marketplace capacity SLO burn, quota pressure, placement success, and incident rate.
- Paid community subscriptions.
- Signed usage records emitted.
- Invoice and vendor statement accuracy.
- Escrow release/refund/hold volume.
- Payout success rate.
- Dispute rate.

Enterprise metrics:

- Private nodes deployed.
- Customer root keys configured and rotated.
- Boundary ledger events generated and queried.
- Enterprise data map coverage.
- BYO LLM endpoints configured.
- AI endpoint allowlist block/allow decisions.
- Audit log export usage.
- Discovery matters and legal holds created.
- Break-glass grants exercised and reviewed.
- Private catalog approvals and blocked installs.
- Private catalog repo app approvals, full-UI grants, blocked host APIs, and blocked webhook destinations.
- Trust evidence bundles generated.
- Policy-gated action volume.
- Security/compliance pilot conversion.

## Business Risks

- No Git bridge may slow adoption.
- New VCS must earn trust quickly.
- Equal CLI/web VCS parity can expand implementation scope.
- Local-first sync and portable forks can create confusing conflict/provenance cases if not designed clearly.
- Marketplace trust failures could damage the public network.
- Trust-tiered capacity could be misunderstood as safe canonical hosting if the product does not label it clearly.
- Marketplace runners or capacity could exfiltrate secrets if runner leases and secret leases are weak.
- Full CD expands liability if deploy approvals, rollback records, and provenance are unclear.
- Repo-per-appliance hosting may increase operational overhead for small node operators.
- Federation moderation is difficult and must be funded early.
- Voice/screen rooms create privacy, recording, and moderation risk.
- Group LLM sessions can create trust issues if citations, consensus, and proposal-only controls are weak.
- Reputation systems can be gamed if source events are weak.
- Enterprise privacy promises require disciplined architecture and provable boundary ledgers.
- Private marketplace catalog failures could let unapproved agents, runners, bots, or node operators touch regulated data.
- Break-glass and eDiscovery workflows can become enterprise blockers if they are bolted on late.
- Fully open-source core requires strong commercial packaging without undermining trust.

## Risk Mitigations

- Start with greenfield and AI-native projects.
- Build excellent equal web and CLI VCS workflows before broad launch.
- Make the change graph, patch updates, maintainer snapshots, portable fork provenance, and signed release snapshots easy to inspect.
- Make project spaces and bounties valuable even before massive network scale.
- Make proof-of-work reputation explainable from signed source events.
- Ship voice/screen rooms with enterprise disablement, retention controls, and moderation hooks.
- Make shared LLM sessions citation-required, proposal-only, and consensus-published from V1.
- Treat runners, agents, and node operators as high-trust marketplace categories.
- Label marketplace capacity as temporary/untrusted by default and require trust tiers, attestations, expiry, and workload class limits.
- Require scoped runner leases, scoped secret leases, isolation metadata, and signed attestations for marketplace CI/CD work.
- Make protected deployments policy-gated and rollback-proposal based before broad marketplace deployment support.
- Make marketplace installs, bounty/fund use, paid community changes, full-UI grants, and payout exceptions governance-gated when project charters require it.
- Make repo appliance resource budgets visible to node operators before a repo is hosted or migrated.
- Keep private customer-node data boundaries testable, ledgered, and demonstrable through trust evidence bundles.
- Make private catalogs mandatory for enterprise marketplace access.
- Build eDiscovery, break-glass, customer root keys, AI endpoint allowlists, and data map UX before broad enterprise pilots.
- Publish clear protocol, security, and governance documentation.
