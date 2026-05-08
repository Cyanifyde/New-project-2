# V1 Social Layer Feature Backlog

## Summary

The V1 social layer makes the platform feel like a developer network, not a code host with comments. It centers on live project rooms, portable identity, project-first discovery and research, proof-of-work reputation, strong moderation, and mentioned repo-aware agents.

This is V1 core scope inside the 24-month plan. Social features are not separate from code work: rooms, feeds, reputation, bounties, agents, patch stacks, docs, governance proposals, releases, and moderation all attach to project spaces and are served from the repo appliance when they are repo-local.

Collaborative AI task cards are a peer backlog to this social layer. Project rooms should expose task cards and shared LLM session timeline events so AI work feels native to room collaboration rather than bolted on as a separate chatbot.

## Backlog

| Priority | Feature | User Value | Acceptance Criteria |
| --- | --- | --- | --- |
| P0 | Live Project Rooms | Projects become active collaboration spaces, not static repos | Each project has realtime text rooms, threads, presence, pinned context, search, moderation actions, and links to patch stacks, bounties, releases, workflow runs, deployments, rollbacks, and agents |
| P0 | Voice And Screen Rooms | Maintainers can run live reviews, pairing, office hours, and release sessions | Rooms support optional voice, screen share, permissions, recording policy, retention policy, and enterprise disablement |
| P0 | Mentioned Repo-Aware Agents | Users can ask agents questions without granting ambient access | Agents respond only when mentioned, cite scoped repo/room context, and can propose tasks or patch stacks without applying changes |
| P0 | Project-First Feed | Users follow projects and understand what is happening | Feed includes releases, live rooms, maintainer posts, bounties, accepted patch stacks, agent activity, contribution calls, and links into project search/research results |
| P0 | Trust-Aware Project Discovery | Contributors find useful projects and work without raw popularity ranking | Discovery ranks by releases, accepted patch stacks, bounties, contribution calls, maintainer broadcasts, proof-of-work reputation, trust labels, freshness, and moderation state |
| P0 | Proof-Of-Work Reputation | Reputation reflects real contribution, not popularity alone | Reputation events include accepted patches, reviews, triage, docs, completed bounties, maintainer endorsements, and trusted moderation actions |
| P0 | Identity-Aware Trust Cards | Users can understand who they are interacting with | Trust cards show public identity, verified links, role history, service identity status, key/revocation state, reputation sources, and moderation status |
| P0 | Strong Moderation By Default | Public federation is launchable without avoidable abuse risk | Layered moderation, report/case queues, room locks, deletes/hides, slow mode, timeouts, bans, appeals, rate limits, trust labels, blocklists, allowlists, project rules, node policies, private evidence boundaries, marketplace safety actions, and signed audit events exist in V1 |
| P1 | Contributor Onboarding Panel | New contributors know where to start | Project spaces show beginner rooms, contribution calls, claimed work, open bounties, maintainer guidance, and agent-assisted project explanation |
| P1 | Docs Surface In Project Spaces | Project knowledge is visible where collaboration happens | Project spaces expose docs homes, onboarding guides, runbooks, RFCs, ADRs, API docs, docs publish requests, and docs review activity |
| P1 | Maintainer Broadcasts | Maintainers can communicate without leaving the platform | Maintainers can publish updates to followers and rooms, attach patch stacks/releases/bounties, and pin posts to the project space |
| P1 | Governance Surface | Maintainer authority and RFC decisions stay visible in project spaces | Project spaces show charter, maintainer council, open proposals/RFCs, decision records, sensitive action approvals, succession status, and public governance summaries |
| P1 | Social Bounty Moments | Funding is visible in normal project activity | Bounty creation, funding, claiming, completion, payout, and disputes appear in project feeds and rooms with moderation controls |
| P1 | Social Notification Routing | Room activity reaches the right people without requiring constant room watching | Mentions, replies, broadcasts, bounty events, moderation actions, governance updates, and agent activity create metadata-minimal in-app notifications with watch/mute controls |
| P1 | Trust Cards | Users can judge contributors, agents, runners, and node operators quickly | Profiles show contribution history, reputation sources, endorsements, marketplace trust, moderation status, and verified identity links |

## Social Objects

V1 platform model additions:

- `ProjectRoom`: a realtime project room with visibility, permissions, retention, federation, moderation, and agent policy.
- `RoomThread`: a threaded conversation inside a room.
- `RoomEvent`: a message, edit, reaction, pin, moderation event, join/leave, agent response, or system event.
- `VoiceSession`: an optional live voice session attached to a room.
- `ScreenShareSession`: an optional screen share session attached to a room.
- `ProjectFeedEvent`: a project-first social activity event.
- `Notification`, `NotificationPointer`, `ProjectInbox`, `WatchRule`, `MuteRule`, `AttentionRoute`, and `NotificationAuditEvent`: derived inbox records for room mentions, replies, broadcasts, bounties, moderation, governance, and agent activity.
- `DocsSpace`, `DocsPage`, `DocsDraft`, `DocsSnapshot`, `DocsPublishRequest`, `DocsReview`, and `DocsKnowledgeSource`: project docs records surfaced in project spaces, onboarding panels, rooms, feeds, and search.
- `PublicIdentity`, `VerifiedLink`, `ServiceIdentity`, `ProjectMembership`, and `CapabilityGrant`: identity records used by trust cards, room roles, mentions, and moderation.
- `MaintainerBroadcast`: an authoritative maintainer update that can be pinned and federated.
- `ProjectCharter`, `MaintainerCouncil`, `GovernanceProposal`, `DecisionRecord`, `SensitiveActionGate`, `GovernanceApproval`, `SuccessionRule`, `GovernanceDispute`, `GovernanceAppeal`, and `GovernanceSummaryRecord`: project governance objects shared with the governance backlog.
- `ReputationEvent`: an auditable proof-of-work contribution signal.
- `DiscoveryIndex`, `SearchDocument`, `ProjectSearchDocument`, `ProjectKnowledgeSource`, `EmbeddingRecord`, `SearchQuery`, `SearchResult`, `RankingSignal`, `TrustRankSignal`, `ContributionMatch`, `SavedSearch`, `Watchlist`, `ResearchCollection`, `DiscoveryFilter`, `VisibilityFilter`, `DiscoveryAuditEvent`, and `IndexDeletionRecord`: discovery objects shared with the search/discovery backlog.
- `ModerationCase`: a routed abuse/safety case with severity, status, reviewer assignment, decision, appeal, and audit trail.
- `Report`: a user, project, room, node, marketplace, agent, runner, bounty, payout, or capacity-offer abuse report.
- `ModerationEvidence`: selected evidence pointer with visibility, redaction, retention, custody, and export policy.
- `ModerationAction`: a signed action such as hide, delete, lock, slow mode, timeout, ban, restrict, label, block, suspend, delist, payout hold, or defederate.
- `Appeal`: a moderation appeal with status and audit history.
- `ProjectRule`, `NodePolicy`, `TrustLabel`, `LabelerSubscription`, `Blocklist`, `Allowlist`, `RateLimitRule`, `DefederationRecord`, `MarketplaceSafetyAction`, and `ModerationAuditEvent`: layered safety objects shared with the moderation backlog.
- `AgentMention`: a scoped request for an agent to answer or propose work inside a room.

## Federation Lexicons

Add developer-network lexicons for:

- Room lifecycle and membership.
- Room events, threads, pins, reactions, search indexes, and retention metadata.
- Voice and screen session metadata.
- Project feed events.
- Docs publish requests, docs reviews, docs snapshots, docs knowledge sources, docs moderation state, and docs notification pointers.
- Social notification pointers, redacted summaries, watch/mute state, attention routes, and room/source endpoint hints.
- Maintainer broadcasts.
- Project charters, maintainer council summaries, governance proposal/RFC summaries, decision records, sensitive action approvals, succession summaries, and public governance summaries.
- Reputation events and trust cards.
- Project search records, project knowledge sources, embedding metadata, contribution matches, trust/work ranking signals, saved searches, watchlists, research collections, discovery filters, and index deletion/moderation state.
- Moderation cases, reports, evidence metadata, labels, appeals, actions, blocklists, allowlists, rate limits, defederation records, marketplace safety actions, trust lists, and transparency summaries.
- Agent mention records, cited context, proposed tasks, and proposed patch stacks.
- Workflow run, deployment, rollback, artifact, attestation, and release provenance room references.

Private room content must remain governed by node visibility, relay encryption, enterprise policy, and customer AI boundaries.

## Rust Architecture Additions

Add first-party Rust crates or modules for:

- Realtime room service.
- Voice and screen session coordination.
- Project feed generation.
- Docs surface integration for project spaces, contributor onboarding, room links, feeds, and docs review activity.
- Room notification source generation, attention routing, watch/mute preference checks, digest grouping, and metadata-minimal pointer federation.
- Identity-aware trust cards, room role checks, and service actor display.
- Governance proposal, decision, and sensitive-action feed integration.
- Reputation calculation and reputation event verification.
- Trust/work discovery ranking, contribution matching, public project knowledge indexing, saved searches, watchlists, research collections, and visibility-safe index deletion.
- Layered moderation policy, report routing, evidence redaction, trust labels, rate limits, marketplace safety actions, appeal workflow, and signed audit events.
- Agent-room routing and mention handling.
- Room/search indexing with visibility enforcement.
- Social federation event validation.

These crates must follow the existing stable Rust, no-polyglot, and no-default-unsafe policy.

## Acceptance Tests

- Create a public project, open realtime text rooms, start a voice/screen session, and verify room permissions, retention, search, and moderation.
- Mention an agent in a room and verify it only sees scoped context, cites sources, and creates proposed work without applying changes.
- Follow a project and verify feed events appear for releases, bounties, patch stacks, rooms, maintainer posts, workflow runs, deployments, rollback proposals, and agent activity.
- Open project docs from a project space, link docs to a room thread, publish a docs snapshot, and verify feed/onboarding/search surfaces update without leaking private docs.
- Mention a user, reply in a watched thread, publish a maintainer broadcast, open a bounty, and trigger a room moderation action; verify in-app notifications route correctly, respect mutes, and fetch details directly from the repo appliance.
- Open a governance proposal from a project room and verify the charter, maintainer council, decision record, sensitive action approval, and public summary appear in the project space without exposing private discussion.
- Search public project metadata and project knowledge, then verify trust/work ranking, contribution matches, cited research results, and visibility-safe indexing.
- Complete a patch, review, triage action, and bounty, then verify proof-of-work reputation changes with auditable source events.
- Verify trust cards distinguish public identities, service identities, verified links, role history, key revocation state, and moderation status.
- Test moderation escalation: report, case routing, selected evidence, hide, delete, lock, slow mode, timeout, ban, appeal, trust label, blocklist, allowlist, rate limit, marketplace safety action, defederation, and node policy enforcement.
- Federate room, feed, reputation, and moderation events across nodes and verify private enterprise rooms do not leak to public discovery.
- Simulate official cloud outage and verify repo-local rooms, pinned context, moderation state, and local search remain available from the repo appliance.
- Simulate official cloud outage and verify repo-local charter, proposals, decision records, and sensitive action gates remain readable from the repo appliance.

## Assumptions

- Social discovery is project-first for V1 and ranks useful trusted work above raw popularity.
- Official embeddings are limited to public project knowledge sources; private semantic search requires private-node local/BYO policy.
- Agents are mentioned participants, not always-listening room assistants.
- Realtime text plus optional voice/screen is V1 scope.
- Enterprises can disable or restrict voice/screen rooms.
- Proof-of-work reputation is based on auditable contribution events, not raw follower counts.
- Strong moderation is required before broad public federation.
