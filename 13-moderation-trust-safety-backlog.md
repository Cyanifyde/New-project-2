# V1 Moderation, Trust, And Safety Backlog

## Summary

The V1 moderation, trust, and safety layer makes public federation, live rooms, discovery, project governance, bounties, agents, repo apps, native packages/advisories, marketplace capacity, and repo appliances launchable without centralizing private data.

Moderation is layered by authority. Project maintainers govern project spaces and rooms. Node admins govern node policy and federation relationships. Users and organizations subscribe to labelers, allowlists, blocklists, and trust filters. Enterprises enforce private-root policy. Official services govern public discovery, official-hosted infrastructure, and marketplace listings without becoming the private payload path for customer nodes.

## Backlog

| Priority | Feature | User Value | Acceptance Criteria |
| --- | --- | --- | --- |
| P0 | Layered Moderation Control Plane | Abuse controls match federation ownership | Project, node, enterprise, marketplace, and official-discovery policies are separate, auditable, and enforced in the correct boundary |
| P0 | Report And Case Queue | Moderators can process abuse consistently | Reports support target type, evidence, severity, routing, status, reviewer assignment, decision, appeal link, and audit trail |
| P0 | Room And Project Enforcement | Live project spaces can be managed in real time | Moderators can hide/delete messages, lock rooms, slow rooms, timeout users, ban users, restrict project access, and pin project rules |
| P0 | Federation Trust Labels | Users and nodes can filter unsafe actors/content | Labelers, blocklists, allowlists, trust filters, node reputation, and defederation records work across public nodes |
| P0 | Identity-Aware Enforcement | Abuse actions target the right actor scope | Reports and actions understand accounts, public identities, service identities, orgs, teams, projects, nodes, devices, tokens, and capability grants |
| P0 | Anti-Spam And Rate Limits | Public rooms and feeds resist low-effort abuse | Per-user, per-node, per-room, agent, bounty, marketplace, and signup limits exist with transparent moderator overrides |
| P0 | Discovery Safety Controls | Search and recommendations do not amplify abuse | Labelers, blocklists, allowlists, trust filters, rate limits, moderation actions, package/advisory yanks, defederation records, index deletion records, and reputation-abuse signals affect indexing and ranking |
| P0 | Private Evidence Boundaries | Moderation does not leak private customer data | Private reports share only user-selected evidence outside the customer boundary; private enterprise cases remain under enterprise/root policy |
| P0 | Marketplace Safety Actions | Paid ecosystem abuse can be stopped quickly | Operators can suspend listings, installs, agents, bots, repo apps, native package/supply-chain tools, runners, node operators, capacity offers, payouts, escrow releases, and bounty participation with appeal records |
| P0 | Reputation Abuse Defense | Proof-of-work reputation stays meaningful | System detects bounty farming, review rings, sybil patterns, fake endorsements, marketplace manipulation, and low-quality moderation farming |
| P0 | Appeals And Auditability | Enforcement has accountability | Every action has actor, scope, reason, expiry if temporary, evidence pointer, policy basis, appeal status, and signed audit event |
| P1 | Moderator Workspaces | High-volume projects and nodes can operate efficiently | Dashboards show queues, repeat offenders, policy conflicts, federation risk, marketplace risk, and unresolved appeals |
| P1 | Moderation Inbox Routing | Moderators and affected users see safety work without watching every queue | Reports, case assignments, decisions, appeals, enforcement actions, payout holds, defederations, and transparency tasks create in-app notifications with private evidence boundaries |
| P1 | Governed Moderation Delegation | Moderation authority is granted intentionally | Projects can require governance approval for moderator grants, delegated scopes, expiry, revocation, dispute handling, and appeal paths |
| P1 | Safety Automations | Routine abuse can be reduced without opaque decisions | Rules can auto-label, quarantine, slow, or escalate; destructive actions require human approval unless enterprise policy explicitly allows them |
| P1 | Transparency Reports | Public network trust is inspectable | Nodes and official services can publish aggregate reports for reports, actions, appeals, defederations, marketplace suspensions, and policy changes |

## Platform Objects

V1 platform model additions:

- `ModerationCase`: routed abuse/safety case with target, severity, status, reviewer assignment, decision, appeal, and audit trail.
- `PublicIdentity`, `ServiceIdentity`, `Organization`, `Team`, `ProjectMembership`, `Device`, `CliToken`, `CapabilityGrant`, and `PolicyDecision`: identity and permission records used for routing, enforcement scope, and appeal review.
- `Report`: user-submitted or automated report against a user, room event, project, node, agent, bot, repo app, package, advisory, runner, marketplace listing, bounty, payout, or capacity offer.
- `ModerationEvidence`: selected evidence pointer with visibility, redaction, retention, custody, and export policy.
- `ModerationDecision`: decision record with policy basis, reviewer, outcome, affected scope, and appeal eligibility.
- `ModerationAction`: signed enforcement action such as hide, delete, lock, slow mode, timeout, ban, restrict, label, block, suspend, delist, payout hold, or defederate.
- `Appeal`: challenge workflow for moderation and marketplace safety actions.
- `ProjectRule`: project-space rule shown in rooms, reports, and enforcement decisions.
- `NodePolicy`: node-level federation, content, rate-limit, and trust policy.
- `TrustLabel`: signed label applied by a project, node, labeler, enterprise root, or official service.
- `LabelerSubscription`: user, org, project, or node subscription to a labeler or trust filter.
- `Blocklist`: deny list for actors, projects, nodes, labels, domains, agents, runners, listings, or capacity offers.
- `Allowlist`: explicit allow list for trusted actors, nodes, agents, runners, listings, or enterprise-private marketplace use.
- `RateLimitRule`: anti-spam rule scoped by actor, room, project, node, agent, bounty, marketplace action, or signup flow.
- `DefederationRecord`: signed record describing node/project federation restriction, reason, scope, expiry, and appeal path.
- `MarketplaceSafetyAction`: safety action against a listing, vendor, agent, bot, repo app, native package/supply-chain tool, runner, node operator, capacity offer, bounty, escrow hold, payout, entitlement, install, or private catalog approval.
- `DisputeCase`: marketplace payment or delivery dispute that can trigger moderation review, escrow hold, refund, payout hold, partial release, or marketplace safety action.
- `MarketplaceAuditEvent`: signed marketplace audit event that links listing, order, escrow, payment, entitlement, usage, payout, dispute, and safety decisions.
- `DiscoveryFilter`: trust, visibility, topic, marketplace, region, language/runtime, contribution, moderation, and node/operator search filter.
- `IndexDeletionRecord`: signed tombstone or removal record for deleted, hidden, moderated, expired, or visibility-changed indexed content.
- `DiscoveryAuditEvent`: signed audit event for indexing, embedding, query, result return, deletion, moderation propagation, export, and policy changes.
- `ModerationAuditEvent`: append-only signed audit event for case routing, evidence access, action, appeal, transparency reporting, and policy changes.
- `ModerationDelegationDecision`, `GovernanceApproval`, `GovernanceDispute`, and `GovernanceAppeal`: governance records used when project moderation authority, revocation, or appeal policy requires maintainer-council approval.
- `NotificationSource`, `NotificationPointer`, `AttentionRoute`, `NotificationAction`, and `NotificationAuditEvent`: derived records for reports, case assignments, decisions, appeals, enforcement actions, defederations, payout holds, and transparency tasks.

## Moderation Model

V1 behavior:

- Project maintainers can enforce project and room rules without gaining node-wide authority.
- Project governance can define who may delegate moderation authority, what scopes expire, and which moderation changes require signed approval.
- Node admins can enforce local policy, rate limits, trust labels, and federation relationships without inspecting private enterprise payloads outside their custody.
- Enterprise roots can block nodes, actors, marketplace categories, AI agents, and capacity classes inside private meshes.
- Official services can delist public pointer records, suspend marketplace listings, and enforce official-hosting rules, but they cannot inspect customer-node private payloads unless explicitly shared as evidence.
- Report routing chooses the narrowest authority that can act: project first, then node, then enterprise or marketplace authority, then official public-discovery authority where relevant.
- Report routing creates in-app notifications for responsible moderators, marketplace operators, enterprise admins, affected users, and appeal reviewers, while private evidence remains pointer-based and redacted.
- Enforcement scope can target account, public identity, service identity, organization, team, project membership, device, token, node, listing, or capability grant depending on policy.
- Evidence from private rooms, enterprise meshes, customer nodes, private task cards, or private bounties must be selected, redacted, and governed by customer boundary policy before leaving that boundary.
- Public labels, blocklists, allowlists, and defederation records federate as AT-compatible records where practical.
- Discovery indexes and embeddings must consume labels, blocklists, allowlists, rate limits, moderation actions, package/advisory yanks, defederation records, and `IndexDeletionRecord` records before ranking or returning results.
- Destructive safety automations can quarantine, label, slow, or escalate by default; deletion, escrow release blocks, payout holds, marketplace suspensions, and defederation require human approval unless enterprise policy explicitly permits automation.
- Moderation delegation changes can require `SensitiveActionGate` approval and produce `ModerationDelegationDecision` records.
- Reputation abuse detection consumes signed source events and flags bounty farming, review rings, sybil patterns, fake endorsements, marketplace manipulation, and low-quality moderation farming.
- Transparency reports publish aggregate counts and policy changes without exposing private evidence, private room names, customer identities, or enterprise activity.

## Rust Architecture Additions

Add first-party Rust crates or modules for:

- Layered moderation policy evaluation.
- Identity-aware enforcement scope, service identity moderation, device/token suspension, and capability grant restriction.
- Report routing and moderation case queues.
- Evidence selection, redaction, retention, and boundary checks.
- Project, room, node, enterprise, marketplace, and official-discovery action enforcement.
- Moderation delegation decision enforcement and governance approval checks.
- Trust label, labeler subscription, blocklist, allowlist, and defederation sync.
- Actor, room, project, node, agent, bounty, marketplace, and signup rate limiting.
- Discovery safety enforcement for labels, filters, ranking demotion, index deletion, embedding removal, and moderation propagation.
- Reputation abuse detection over signed source events.
- Marketplace safety action enforcement for listings, vendors, repo apps, installs, entitlements, escrow holds, payouts, disputes, and private catalog approvals.
- Appeal workflow and reviewer assignment.
- Moderation notification source adapters, attention routing, private evidence redaction, action links, digest grouping, and suppression for blocked or defederated actors.
- Signed moderation audit events and transparency report aggregation.

These crates must follow the stable Rust, no-polyglot, and no-default-unsafe policy.

## Acceptance Tests

- Create abuse reports against a user, room event, project, node, agent, repo app, runner, marketplace listing, bounty, and capacity offer; verify routing, reviewer assignment, evidence, status, decision, appeal link, and signed audit records.
- Apply hide, delete, lock, slow mode, timeout, ban, project restriction, marketplace suspension, entitlement/install block, escrow release block, payout hold, and defederation; verify scope, expiry, policy basis, and appeal eligibility.
- Suspend a device, token, service identity, or capability grant and verify the action limits abuse without over-blocking unrelated project access.
- Require governance approval for a moderation delegation or revocation and verify signed decision, scope, expiry, dispute, appeal, and audit records.
- Open disputes for bounty completion, runner failure, agent misuse, capacity outage, and paid community access; verify safety routing, escrow hold, refund or release decision, payout impact, and appeal linkage.
- Federate trust labels, blocklists, allowlists, and defederation records across three nodes without leaking private room content.
- Apply moderation actions, blocklists, allowlists, labels, rate limits, and defederation records to search indexes and verify unsafe content is filtered, demoted, or tombstoned without leaking private evidence.
- Submit a private enterprise-room report and verify only selected/redacted evidence leaves the enterprise boundary.
- Trigger spam, sybil, review-ring, bounty-farming, fake-endorsement, marketplace-manipulation, and low-quality moderation-farming patterns; verify quarantine or escalation without corrupting legitimate reputation.
- Appeal a moderation action and verify reviewer workflow, final decision, notification, and signed audit history.
- Create report, case assignment, decision, appeal, enforcement, payout hold, defederation, and transparency-task notifications; verify private evidence is not embedded and affected users only see authorized details.
- Simulate official cloud outage and verify repo-local moderation state, project rules, local case history, and room enforcement still work from the repo appliance.
- Publish an aggregate transparency report and verify it excludes private evidence, private room names, customer identities, and enterprise-only activity.

## Assumptions

- V1 defaults to safety-first public federation, not maximum reach at any cost.
- Official services can delist public pointers and marketplace listings, but cannot inspect or moderate private customer-node payloads unless explicitly shared.
- Moderation actions are signed append-only records and integrate with the boundary ledger where enterprise/private data is involved.
- Real-name identity is not required in V1; trust comes from signed actions, proof-of-work reputation, labels, and verified optional identity links.
- Transparency reporting is aggregate in V1, not a full public moderation archive.
