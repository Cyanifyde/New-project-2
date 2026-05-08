# V1 Project Docs, Knowledge Authoring, And Publishing Backlog

## Summary

Add a V1 P1 backlog for first-class project documentation and knowledge authoring. The default model is hybrid: projects get living docs and pages for fast collaboration, while important docs can be versioned with project history, releases, packages, governance decisions, and signed snapshots.

Docs are repo-appliance-first. Repo appliances serve public and private docs, docs assets, API/package docs, diagrams, runbooks, RFCs, onboarding guides, and published knowledge sources. Official services index only allowed public metadata, signed pointers, and public knowledge sources unless hosted storage is explicitly selected.

## Backlog

| Priority | Feature | User Value | Acceptance Criteria |
| --- | --- | --- | --- |
| P1 | Docs Spaces And Collections | Projects have a native knowledge home | Project spaces expose docs home, collections, navigation, landing pages, visibility, and owner/editor policy |
| P1 | Hybrid Versioned Docs | Docs can move fast without losing auditability | Living pages support quick updates; important docs can publish signed snapshots tied to patch stacks, releases, packages, and canonical project snapshots |
| P1 | Web And CLI Authoring | Docs work for web users and terminal users | Users can create, edit, preview, link, review, and publish docs from first-party web and CLI workflows |
| P1 | Task-Card Review Publishing | Docs publishing is part of project work | Docs drafts can route through task cards, room discussion, review, and optional governance gates before publishing |
| P1 | Project Knowledge Sources | Published docs power search and AI safely | Approved docs become knowledge sources for project search, AI citations, onboarding, and curated project memory |
| P1 | API And Package Docs | Code and packages have native reference docs | Generated or maintained API/reference docs can link to native packages, releases, changelogs, examples, SBOMs, and provenance |
| P1 | RFCs, ADRs, Runbooks, And Guides | Durable project knowledge does not live only in chat | Docs support architecture decisions, maintainer guidance, incident/runbook pages, contributor guides, and release notes |
| P1 | Docs Assets And Diagrams | Rich docs are first-class | Images, diagrams, attachments, generated references, and docs assets have visibility, retention, and audit policy |
| P1 | Federated Public Docs | Public docs travel with the project | Public docs metadata, versions, knowledge sources, and tombstones federate as pointer records |
| P1 | Private Docs Boundaries | Private knowledge stays under customer control | Private and enterprise docs stay under repo appliance, node, hosted tenant, private mesh, or enterprise-root custody |
| P1 | Docs Moderation And Governance | Public docs can be controlled safely | Public docs can be hidden, locked, reviewed, disputed, governance-gated, or tombstoned with audit events |
| P1 | Docs Notifications | Docs work reaches the right people | Publish requests, review requests, comments, approvals, stale docs, broken links, and release-doc tasks create in-app notifications |

## Platform Objects

Add platform objects:

- `DocsSpace`: project documentation home with navigation, collections, visibility, and policy.
- `DocsCollection`: grouped docs such as guides, API docs, runbooks, RFCs, ADRs, release docs, or onboarding.
- `DocsPage`: living documentation page with content, visibility, authorship, links, and source references.
- `DocsDraft`: editable draft connected to an actor, task card, room thread, patch stack, release, package, or governance proposal.
- `DocsRevision`: signed revision record for a living page or draft.
- `DocsSnapshot`: signed versioned docs state tied to a patch stack, release, package, canonical snapshot, or governance decision.
- `DocsNav`: project docs navigation, landing-page ordering, redirects, and collection structure.
- `DocsAsset`: image, attachment, generated reference, downloadable file, or retained docs artifact.
- `DiagramAsset`: diagram source/render pair with visibility, retention, and citation metadata.
- `DocsPublishRequest`: request to publish a draft, living page update, or versioned docs snapshot.
- `DocsReview`: review, comment, approval, rejection, or requested change for docs work.
- `DocsVisibilityPolicy`: public, project, private node, hosted private, enterprise mesh, or app-view-specific visibility policy.
- `DocsKnowledgeSource`: approved docs source for search, AI citations, onboarding, and curated project memory.
- `ApiDocSource`: generated or maintained API/reference docs source linked to code, packages, releases, and examples.
- `DocsCitation`: citation pointer from search, AI, task cards, or reviews to docs pages, snapshots, API docs, diagrams, or assets.
- `DocsModerationAction`: hide, lock, delete, tombstone, restore, dispute, or governance-gated docs action.
- `DocsAuditEvent`: signed docs authoring, review, publish, visibility, citation, federation, moderation, and retention event.

## Federation Lexicons

Extend federation lexicons for:

- Public docs space, collection, page, navigation, revision, snapshot, publish request, review, and published-doc metadata.
- Docs asset and diagram metadata, with content-addressed blob references where appropriate.
- API/package doc references for native packages, releases, changelogs, examples, SBOMs, signatures, and provenance.
- Docs knowledge sources, citation metadata, visibility state, moderation state, deletion/tombstone records, and source endpoint hints.
- Private docs records only inside customer nodes, hosted private tenants, private meshes, or authorized enterprise app views.

Public federation carries docs metadata, pointers, visibility, moderation state, tombstones, and source endpoint hints. Private docs payloads remain under repo appliance, node, hosted tenant, private mesh, or enterprise-root custody.

## Rust Architecture Additions

Add stable-Rust modules for:

- Docs object storage, revision history, snapshots, and repo-appliance serving.
- Web and CLI docs authoring, preview, rendering, navigation, linking, and publishing.
- Docs asset and diagram storage, rendering metadata, retention, and visibility policy.
- Task-card review publishing, room discussion links, docs review workflow, and governance gate checks.
- Docs search/indexing, public project knowledge source publication, citation source validation, and curated memory integration.
- API/package docs generation/import references, release/package link validation, and supply-chain evidence links.
- Private visibility enforcement, enterprise retention/eDiscovery integration, boundary ledger hooks, and private app-view routing.
- Docs federation, signed pointer generation, tombstone propagation, moderation action handling, notifications, and docs audit events.

These modules must follow the stable Rust, no-polyglot, and no-default-unsafe policy.

## Test Plan

- Create project docs collections, pages, navigation, assets, diagrams, onboarding guides, runbooks, RFCs, and ADRs.
- Edit docs through web and CLI, preview changes, publish through a task card, and verify review and audit history.
- Publish docs as living pages and as versioned docs snapshots linked to patch stacks, releases, packages, and canonical snapshots.
- Generate or attach API/package docs and verify links to native packages, releases, changelogs, examples, SBOMs, and provenance.
- Mark published docs as project knowledge sources and verify search, AI citations, onboarding panels, and curated memory use only approved sources.
- Federate public docs metadata and knowledge sources across nodes while keeping private docs payloads out of official services.
- Change visibility, delete, hide, moderate, or tombstone docs and verify search, embeddings, federation, notifications, and AI citations update.
- Test private/enterprise docs under root policy for retention, eDiscovery, legal hold, boundary ledger events, and private app-view routing.
- Trigger docs publish requests, review requests, comments, stale-doc warnings, broken-link findings, and release-doc tasks; verify in-app notifications route correctly.

## Assumptions

- This is V1 P1, not V1 P0 launch-blocking core.
- Default docs model is hybrid: living pages plus versioned docs snapshots.
- Default publishing flow is task-card review, with optional governance gates for important docs.
- Primary emphasis is project knowledge: onboarding, architecture notes, API docs, runbooks, RFCs, decision records, examples, and searchable knowledge.
- Docs are repo-appliance-first; official services store public metadata and signed pointers only unless hosted storage is explicitly chosen.
- Docs records are source material for discovery and AI memory only after visibility and approval checks.
- First-party runtime implementation remains stable Rust only.
