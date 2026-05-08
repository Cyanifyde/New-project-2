# V1 Project Governance And Maintainer Operations Backlog

## Summary
Add a V1 P1 governance layer so project spaces can manage authority, roadmap decisions, RFCs, maintainer councils, ownership transfer, succession, sensitive actions, and enterprise/private project policy without falling back to ad hoc chat or external documents. Governance depends on the V1 identity layer for maintainer identity, signing keys, roles, capability grants, and auditability.

The default governance model is a maintainer council. The default decision flow is proposal/RFC discussion followed by a maintainer-signed final decision. The scope covers public OSS projects and enterprise/private projects. Sensitive controls include releases, package publishing, domains, bounties/funds, marketplace installs, moderation delegation, and maintainer changes. Succession is governed by chartered inactivity and transfer rules. Public projects federate public summaries; private records stay inside customer/root boundaries.

## Feature Backlog
| Priority | Feature | User Value | Acceptance Criteria |
| --- | --- | --- | --- |
| P1 | Project Charters And Governance Modes | Projects can define authority and decision rules in platform-native form | Each project can publish a charter, choose a governance mode, define proposal requirements, define sensitive actions, and expose public/private visibility rules |
| P1 | Maintainer Councils And Roles | Authority is clear without relying on informal status | Projects can define councils, maintainer seats, role grants, delegated authority, term metadata, backup maintainers, and role expiry |
| P1 | Identity-Backed Authority | Governance decisions verify actual actor authority | Maintainer signatures, roles, delegated authority, capability grants, key revocation, and service identities are checked before decisions become active |
| P1 | Governance Proposals And RFCs | Roadmap and technical direction are discussed as durable project work | Proposals link to room threads, task cards, patch stacks, releases, bounties, maintainer broadcasts, votes/signals, objections, and final decisions |
| P1 | Maintainer-Signed Decision Records | Important decisions are auditable and portable | Decisions record scope, rationale, proposal links, approvers, signatures, objections, final state, effective date, and audit events |
| P1 | Governance Docs And RFC Publishing | Decisions become durable project knowledge | RFCs, ADRs, charters, decision records, and governance summaries can publish as docs pages, docs snapshots, and approved docs knowledge sources |
| P1 | Sensitive Action Gates | High-impact actions require project authority before execution | Releases, package publishing, domain changes, bounty/fund use, marketplace installs, moderation delegation, and maintainer changes can require governance approval |
| P1 | Roadmap And Technical Direction Decisions | Projects can steer long-term work inside the project space | Roadmap items and technical direction changes can be proposed, discussed, approved, rejected, superseded, and summarized for discovery |
| P1 | Release And Package Publish Governance | Shipping and publishing are controlled by project policy | Release snapshots and package publish operations can require approval requirements, maintainer signatures, CI/supply-chain evidence, and linked decision records |
| P1 | Domain And Ownership Authority | Project identity cannot be changed casually | Owner domain bindings, subdomain changes, project transfers, and canonical home-node changes require scoped governance approval and signed audit events |
| P1 | Bounty And Fund Governance | Project money decisions are accountable | Bounty creation, fund allocation, payout exceptions, dispute settlements, and community fund changes can require proposal records and approval gates |
| P1 | Marketplace Install Governance | Third-party tools do not gain project access by accident | Agent, bot, runner, repo app, node operator, and integration installs can require project governance approval plus enterprise/private catalog policy where applicable |
| P1 | Moderation Delegation Governance | Public project safety roles are granted intentionally | Projects can propose and approve moderation delegates, scopes, expiry, appeal path, and revocation rules |
| P1 | Chartered Succession | Projects can survive inactive or unavailable maintainers | Inactivity windows, backup maintainers, emergency stewards, ownership transfer, dispute handling, and appeal paths are defined in the charter and enforced by policy |
| P1 | Governance Disputes And Appeals | Authority conflicts have a native process | Disputes and appeals track claimant, scope, evidence pointers, policy basis, reviewers, decision, expiry, and audit trail |
| P1 | Public Governance Summaries | Federation and discovery can understand project authority safely | Public projects publish summary records for charter, council, active proposals, final decisions, role changes, and sensitive approvals without leaking private discussions |
| P1 | Enterprise Governance Policy | Private projects can govern under customer root policy | Enterprise/private projects bind governance records to enterprise root, retention, eDiscovery, legal hold, data map, and boundary ledger rules |
| P1 | Governance Attention Routing | Maintainers see decisions and gates before they block work | Proposal mentions, objections, approval requests, final decisions, sensitive action gates, succession alerts, disputes, and appeals create in-app notifications |

## Interfaces And Types
Add platform objects:

- `ProjectCharter`, `GovernanceMode`, `MaintainerCouncil`, `MaintainerRole`, `RoleGrant`, `DelegatedAuthority`, and `GovernancePolicy`.
- `PublicIdentity`, `IdentityKey`, `ProjectMembership`, `Role`, `CapabilityGrant`, `PolicyDecision`, and `PermissionAuditEvent` from the identity/auth backlog.
- `GovernanceProposal`, `ProposalStatus`, `ProposalLink`, `GovernanceSignal`, `GovernanceObjection`, `DecisionRecord`, and `DecisionAuditEvent`.
- `SensitiveActionGate`, `GovernedAction`, `GovernanceApproval`, and `ApprovalRequirement`.
- `RoadmapDecision`, `ReleaseDecision`, `PackagePublishDecision`, `DomainAuthorityChange`, `MarketplaceInstallDecision`, `BountyFundDecision`, and `ModerationDelegationDecision`.
- `SuccessionRule`, `InactivityWindow`, `BackupMaintainer`, `EmergencySteward`, `OwnershipTransfer`, `GovernanceDispute`, and `GovernanceAppeal`.
- `GovernanceSummaryRecord` for public federation and discovery.
- `EnterpriseGovernancePolicy` for private/root-governed projects.
- `NotificationSource`, `NotificationPointer`, `AttentionRoute`, `NotificationAction`, and `NotificationAuditEvent` for proposal, objection, approval, decision, sensitive gate, succession, dispute, and appeal notifications.
- `DocsPage`, `DocsSnapshot`, `DocsPublishRequest`, `DocsReview`, `DocsKnowledgeSource`, and `DocsCitation` for RFCs, ADRs, charters, governance summaries, and durable decision documentation.

Extend federation lexicons for:

- Public project charters, governance modes, maintainer council metadata, role summaries, and delegation summaries.
- Proposal/RFC summaries, decision records, objections, public signals, sensitive action approvals, and governance audit references.
- Governance docs pages, docs snapshots, docs knowledge sources, and docs citation references for public RFCs, ADRs, charters, and decision summaries.
- Succession summaries, ownership transfer records, public dispute/appeal summaries, and governance moderation labels.
- Enterprise-private governance records governed by enterprise root policy, retention, eDiscovery, and boundary ledger rules.
- Governance notification pointers, redacted summaries, action links, endpoint hints, read/dismiss state, and tombstones.

Private governance discussions, private disputes, security details, enterprise decision evidence, and root-governed approval records do not federate publicly unless explicitly exported by policy.

## Rust Architecture Additions
Add stable-Rust modules for:

- Governance proposal lifecycle and decision-record creation.
- Maintainer council and role/permission evaluation.
- Identity key, role, membership, delegated authority, and capability grant validation for governance signatures.
- Sensitive action gate enforcement.
- Succession, ownership transfer, dispute, and appeal workflows.
- Governance federation and public summary generation.
- Governance docs publishing, docs snapshot linkage, docs citation validation, and docs knowledge source indexing.
- Enterprise governance policy, retention, eDiscovery, and boundary ledger integration.
- Governance search/discovery indexing and moderation propagation.
- Governance notification source adapters, attention routing for councils/roles/teams, and private summary redaction.

Governance checks must be callable by the VCS, CI/CD, package publishing, marketplace install, bounty, moderation, domain binding, repo appliance, and enterprise policy services.

## Acceptance Tests
- Create a project charter, maintainer council, roles, delegated permissions, and governance policy.
- Revoke a maintainer key or capability grant and verify new governance approvals fail while prior decisions remain auditable.
- Open an RFC/proposal and link it to a room thread, task card, patch stack, roadmap item, and maintainer broadcast.
- Record discussion signals, objections, maintainer approval, final decision, and signed audit trail.
- Publish an RFC or ADR as a docs page and docs snapshot linked to a decision record; verify public summaries and docs knowledge sources do not leak private discussion.
- Gate a release, package publish, domain change, bounty payout, marketplace install, moderation delegation, and maintainer role change on governance approval.
- Trigger proposal mention, objection, approval request, final decision, sensitive action gate, succession alert, dispute, and appeal notifications; verify routing to councils, maintainers, affected actors, and enterprise admins.
- Trigger succession through inactivity windows and backup maintainer rules; verify ownership transfer, emergency steward, dispute, and appeal flows.
- Federate public governance summaries across nodes without leaking private discussions, private disputes, security details, or enterprise records.
- Run enterprise/private governance under enterprise root policy and verify retention, eDiscovery, boundary ledger, and data map behavior.
- Verify official cloud outage mode leaves repo-local charter, roles, proposals, decision records, and sensitive action gates readable and enforceable from the repo appliance.

## Assumptions
- This is V1 P1, not V1 P0 launch-blocking core.
- Maintainer councils are the default; projects may still define simpler owner-controlled policies through `GovernanceMode`.
- Votes and signals inform decisions, but maintainer-signed final decisions are authoritative by default.
- Binding votes can be represented later as a stricter `GovernancePolicy`, but are not the default V1 P1 mode.
- Public projects federate governance summaries, not all raw discussions.
- Private and enterprise governance records remain inside customer/root boundaries unless explicitly exported.
- Governance does not replace moderation, CI/CD, marketplace, or enterprise policy; it supplies project-level authority records those systems can require before sensitive actions execute.
