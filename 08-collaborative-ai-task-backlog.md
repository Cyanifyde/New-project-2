# V1 Collaborative AI Task Backlog

## Summary

The V1 collaborative AI layer lets project rooms create universal task cards and run facilitated multiuser LLM sessions around them. The feature is not a generic chatbot. It is task-card-centered, room-native, project-aware, citation-required, proposal-only, and governed by room roles plus room-consensus publishing.

This is V1 core scope. It turns project rooms into shared AI workspaces where humans and LLMs can cooperate on code, docs, research, triage, bounties, reviews, incidents, releases, governance proposals, moderation, CI/CD, deployment, rollback, and community work. Repo-local task cards and session history should remain available from the repo appliance during official cloud outages when their model endpoints and approvals are reachable inside the same allowed boundary.

## Backlog

| Priority | Feature | User Value | Acceptance Criteria |
| --- | --- | --- | --- |
| P0 | Universal Task Cards | Any project work can be coordinated in one object | Cards support code, docs, research, triage, bounties, reviews, incidents, releases, governance proposals, moderation, CI/CD, deployment, rollback, and community work |
| P0 | Shared LLM Sessions | Rooms can control an LLM together | A task card can start a visible group LLM session with prompts, participants, facilitator, citations, proposals, and session history |
| P0 | Room-Role Facilitation | Group AI stays orderly | Maintainers, moderators, and trusted contributors can facilitate sessions; facilitators can queue prompts, approve agent steps, pause sessions, and hand off control |
| P0 | Identity-Gated Facilitation | Session control uses real authority | Facilitators are validated through project membership, room role, capability grants, session policy, and key/session state |
| P0 | Proposal-Only Outputs | LLMs help without silently mutating project state | LLM can draft plans, summaries, docs, comments, task updates, and proposed patch stacks, but cannot publish/apply without approval |
| P0 | Room-Consensus Publishing | Group decisions are explicit | LLM proposals become visible project artifacts only after room consensus, with vote record and final approver audit trail |
| P0 | Required Citations | Users can verify AI output | Every substantive answer cites repo files, docs, room pins, maintainer broadcasts, releases, patch stacks, bounties, or approved memory |
| P0 | Curated Project Memory | AI improves without ingesting noisy/private chat by default | Memory can include approved docs knowledge sources, docs snapshots, releases, room pins, maintainer broadcasts, accepted answers, accepted patches, and approved task-card outcomes |
| P1 | Docs Drafting And Citation Workflow | AI can help write docs without publishing silently | Sessions can draft docs pages, cite approved docs/API sources, create docs publish requests, and require review before publication |
| P1 | Task Card Board | Projects can manage shared work visually | Project spaces expose cards by status, owner, room, bounty, patch stack, release, and agent session |
| P1 | Session Timeline In Rooms | AI work feels native to social collaboration | Room timeline shows card creation, prompts, LLM responses, proposals, votes, decisions, and follow-up tasks |
| P1 | Task And Session Notifications | AI-assisted work reaches assigned actors and facilitators | Task assignments, facilitator handoffs, queued prompts, proposals, consensus votes, published artifacts, and blocked sessions create metadata-minimal in-app notifications |
| P1 | AI Work Templates | Teams can reuse good workflows | Templates exist for bug triage, architecture research, bounty scoping, release planning, review prep, incident recap, and contributor onboarding |

## Platform Objects

V1 platform model additions:

- `TaskCard`: universal work object for code, docs, research, triage, bounties, reviews, incidents, releases, moderation, and community work.
- `TaskCardStatus`: task state such as proposed, active, blocked, in review, consensus pending, accepted, published, closed, or archived.
- `TaskCardLink`: typed link from a task card to a room, bounty, patch stack, release, CI run, incident, broadcast, report, or docs page.
- `GroupLlmSession`: facilitated multiuser LLM session attached to a task card and room.
- `SessionPrompt`: user or facilitator prompt submitted to a shared session.
- `SessionProposal`: LLM-produced proposal for a plan, summary, doc, comment, task update, or patch stack.
- `SessionFacilitator`: room-role actor currently allowed to queue prompts, approve agent steps, pause sessions, and hand off control.
- `PublicIdentity`, `Session`, `ProjectMembership`, `CapabilityGrant`, and `PolicyDecision`: identity and authorization records used to validate facilitation and consensus participation.
- `ConsensusVote`: explicit room-consensus vote on whether to publish a proposal.
- `ProjectMemorySource`: approved source available to project-aware AI.
- `DocsDraft`, `DocsPublishRequest`, `DocsKnowledgeSource`, `DocsCitation`, and `ApiDocSource`: docs objects used when sessions draft, review, cite, or publish project knowledge.
- `AgentCitation`: citation to an approved repo, docs page, docs snapshot, API doc, room pin, broadcast, release, patch stack, bounty, or memory source.
- `PublishedAiArtifact`: approved AI-originated artifact published after room consensus.
- `WorkflowRunLink`: typed task-card link to workflow run, deployment record, rollback proposal, artifact, log, or release provenance.
- `GovernanceProposal`, `DecisionRecord`, and `GovernanceApproval`: governance records that can be linked from task cards and shared LLM sessions when project work becomes an RFC or sensitive action.
- `NotificationSource`, `NotificationPointer`, `AttentionRoute`, `NotificationAction`, and `NotificationAuditEvent`: derived notification records for task ownership, facilitator control, prompts, proposals, consensus, and published AI artifacts.

## Federation Lexicons

Add developer-network lexicons for:

- Task cards, task card status, typed links, and task card board views.
- Governance proposal, decision, approval, objection, and public summary links from task cards.
- Workflow run, deployment, rollback, artifact, log, and release provenance links from task cards.
- Group LLM sessions, participants, facilitators, prompts, pauses, handoffs, and session history.
- Session proposals, citations, consensus votes, and published AI artifacts.
- Curated project memory sources and memory approval records.
- Docs draft, docs publish request, docs citation, docs knowledge source, and API docs source links.
- Room timeline events for cards, prompts, proposals, votes, decisions, and follow-up tasks.
- Task-card and shared-session notification pointers, redacted summaries, action links, endpoint hints, read/dismiss state, and tombstones.

Private task cards, sessions, prompts, citations, memory sources, and votes must follow node visibility, relay encryption, enterprise policy, BYO LLM boundaries, and customer data residency rules.

## Rust Architecture Additions

Add first-party Rust crates or modules for:

- Task card lifecycle and board indexing.
- Group LLM session orchestration.
- Room-role facilitation and handoff.
- Identity, session, role, and capability checks for facilitation and consensus actions.
- Proposal-only output enforcement.
- Citation enforcement and source validation.
- Room-consensus workflow.
- Project memory indexing and approval.
- Docs drafting integration, docs publish request creation, docs citation validation, and approved docs knowledge source ingestion.
- Published AI artifact audit.
- Room timeline integration.
- Task-card and session notification source adapters, attention routes, action links, and visibility-safe digest integration.
- Task-card workflow orchestration integration.
- Governance proposal and decision-record link integration.
- Federation validation for task/session/memory events.

These crates must follow the stable Rust, no-polyglot, and no-default-unsafe policy.

## Acceptance Tests

- Create a universal task card from a project room and link it to a bounty, patch stack, release, and room thread.
- Create a governance proposal task card and link it to a room thread, patch stack, maintainer broadcast, decision record, and sensitive action approval.
- Create a task card and link it to a workflow run, deployment record, rollback proposal, artifact, workflow log, and release provenance record.
- Start a shared LLM session, verify only permitted room roles can facilitate, and confirm session history appears in the room timeline.
- Revoke a facilitator session or capability grant and verify queued prompts, handoff, and publishing actions fail closed.
- Ask the LLM for a plan and verify every substantive answer includes citations from allowed project context.
- Produce a task update, doc draft, and proposed patch stack; verify none publish or apply before room-consensus approval.
- Draft a docs page in a shared LLM session, cite approved docs/API sources, create a docs publish request, and verify review is required before publication.
- Assign a task, hand off facilitation, queue a prompt, publish a proposal, and request consensus; verify notifications route to owners, facilitators, participants, and project inboxes without embedding private session content.
- Add curated project memory from approved sources and verify unapproved room history is excluded.
- Federate public task-card/session events across nodes while verifying private enterprise task cards and memory do not leak to public discovery.
- Simulate official cloud outage and verify repo-local task cards, session history, citations, proposals, and published artifacts remain readable from the repo appliance.

## Assumptions

- This is V1 core scope.
- LLM outputs are proposal-only in V1.
- Facilitators are determined by room roles: maintainers, moderators, and trusted contributors.
- Publishing uses room consensus, not maintainer-only approval.
- Every substantive AI answer requires citations.
- Curated project memory can include approved docs knowledge sources, docs snapshots, releases, room pins, maintainer broadcasts, accepted answers, accepted patches, and approved task-card outcomes.
- Competitive calibration references: [GitHub Copilot coding agent](https://docs.github.com/en/copilot/using-github-copilot/coding-agent/about-assigning-tasks-to-copilot), [GitHub Copilot features](https://docs.github.com/en/copilot/get-started/features), and [Copilot cloud agent planning workflow](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/coding-agent/research-plan-iterate).
