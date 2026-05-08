# V1 Trust-Aware Search, Discovery, And Research Backlog

## Summary

V1 discovery helps developers, maintainers, vendors, node operators, and enterprises find projects, contribution opportunities, trusted actors, marketplace tools, and project knowledge without turning the platform into a generic web search product.

Discovery is project-first and ranked by trust and useful work. Search covers public identity/profile metadata, public project metadata, public docs knowledge sources, public governance summaries, contribution opportunities, public package/advisory metadata, marketplace listings, node/operator information, and project knowledge research through embeddings. Official embedding pipelines process public project knowledge only. Private/customer-node content does not go to official embedding jobs by default.

## Backlog

| Priority | Feature | User Value | Acceptance Criteria |
| --- | --- | --- | --- |
| P0 | Trust-And-Work Ranking | Discovery rewards real work, not hype | Ranking uses releases, accepted patch stacks, bounties, contribution calls, maintainer broadcasts, proof-of-work reputation, trust labels, freshness, and moderation state |
| P0 | Project Search | Users can find useful projects quickly | Search indexes public project metadata, descriptions, topics, maintainers, releases, contribution calls, bounties, language/runtime metadata, and owner-domain pointers |
| P0 | Identity And Org Discovery | Users can verify who is behind work | Search indexes public identities, orgs, verified links, service actor summaries, maintainer roles, trust cards, and revocation-safe public authority metadata |
| P1 | Governance Discovery | Users can judge project authority before contributing | Search indexes public charters, maintainer council summaries, active proposal summaries, final decision records, sensitive action approvals, succession summaries, and governance transparency state |
| P0 | Project Knowledge Search | Users can research a project before joining | Semantic search covers public docs pages, docs snapshots, API docs, project pages, releases, maintainer broadcasts, accepted task outcomes, patch/review summaries, bounties, and curated memory |
| P0 | Contribution Matching | New contributors find work | Search exposes beginner tasks, contribution calls, open bounties, claimed work, good-first patch stacks, rooms, and maintainer guidance |
| P0 | Trust-Aware Marketplace Discovery | Buyers find safe ecosystem tools | Agents, bots, runners, node operators, and capacity offers are searchable by category, trust tier, verification, permissions, price model, region, workload class, and private catalog eligibility |
| P0 | Visibility-Safe Indexing | Search does not leak private data | Indexers enforce project, room, task, bounty, package, advisory, marketplace, node, and enterprise visibility before indexing, embedding, ranking, or returning results |
| P0 | Official Public Embeddings | Public research search works out of the box | Official embedding jobs process only public project knowledge sources and store embedding records with source, version, visibility, and deletion/moderation state |
| P0 | Open Discovery App Views | Ecosystem can build alternate discovery | Publish discovery lexicons, query APIs, index record formats, ranking-signal records, label/filter interfaces, and app-view export rules |
| P0 | Discovery Safety Controls | Public discovery resists abuse | Labelers, blocklists, allowlists, trust filters, rate limits, moderation actions, defederation records, and reputation-abuse signals affect indexing and ranking |
| P1 | Package And Advisory Discovery | Developers can evaluate packages and security state | Search indexes public native packages, versions, public advisories, SBOM metadata, provenance, signatures, license metadata, yanked state, and moderation state |
| P1 | Docs Knowledge Discovery | Users can find authoritative project knowledge | Search indexes public docs spaces, collections, pages, snapshots, API docs, docs assets, citations, visibility state, moderation state, and tombstones |
| P1 | Saved Searches And Watchlists | Users can follow useful discovery queries | Users can save project, bounty, contribution, marketplace, and node-operator searches with notification hooks |
| P1 | Discovery Notification Hooks | Discovery becomes actionable without leaking search state | Saved searches, watchlists, ranking blockers, contribution matches, marketplace changes, package/advisory changes, and node-operator updates can create metadata-minimal in-app notifications |
| P1 | Research Collections | Teams can share project research | Users can save cited search results into task cards, rooms, onboarding panels, and project research notes |
| P1 | Discovery Analytics | Maintainers and vendors understand reach | Project and vendor dashboards show search impressions, result clicks, contribution conversions, trust/ranking blockers, and query categories |

## Platform Objects

V1 platform model additions:

- `DiscoveryIndex`: an index scope for public official discovery, node-local discovery, private enterprise discovery, or third-party app views.
- `DiscoveryAppView`: an app view that exposes search, discovery, ranking, filters, and export rules while enforcing visibility.
- `SearchDocument`: canonical index document with source object, version, visibility, moderation state, deletion state, ranking signals, and embedding references.
- `ProjectSearchDocument`: project metadata document for descriptions, topics, maintainers, releases, contribution calls, bounties, language/runtime metadata, and owner-domain pointers.
- `IdentitySearchDocument`: public identity, organization, verified link, service actor, maintainer role, and public authority metadata document.
- `PackageSearchDocument`: public package/advisory metadata document for native package names, versions, namespaces, digests, SBOM metadata, provenance, signatures, advisories, license metadata, yanked state, retention state, and repo-appliance pointers.
- `GovernanceSummaryRecord`: public governance summary for project charter, maintainer council, active proposals, final decisions, sensitive approvals, succession summaries, and transparency state.
- `ProjectKnowledgeSource`: public or private policy-governed source used for project research, such as docs, project pages, releases, broadcasts, accepted task outcomes, patch/review summaries, bounties, or curated memory.
- `DocsKnowledgeSource`, `DocsPage`, `DocsSnapshot`, `ApiDocSource`, `DocsCitation`, `DocsVisibilityPolicy`, and `DocsAuditEvent`: docs source records for project knowledge search, AI citations, moderation propagation, and tombstones.
- `EmbeddingRecord`: embedding metadata containing source, model/provider, vector store scope, version, visibility, deletion/moderation state, and provenance.
- `EmbeddingJob`: indexing job that creates, refreshes, or deletes embeddings under an `EmbeddingPolicy`.
- `EmbeddingPolicy`: policy describing which sources may be embedded, where embedding happens, which endpoint is allowed, and what custody/audit records are required.
- `SearchQuery`: signed or anonymous query object with actor, filters, visibility scope, rate-limit state, and app-view context.
- `SearchResult`: ranked result with source, score explanations, citations, visibility, labels, and safety state.
- `RankingSignal`: signed source signal used for ranking.
- `TrustRankSignal`: ranking signal derived from proof-of-work reputation, trust labels, moderation state, verified identity links, marketplace trust, or node reputation.
- `ContributionMatch`: matched contribution opportunity linked to beginner tasks, contribution calls, open bounties, good-first patch stacks, rooms, and maintainer guidance.
- `TopicTag`: project, marketplace, node, bounty, and contribution tag with moderation and trust metadata.
- `SavedSearch`: user or org saved query with filters, notification settings, and visibility.
- `Watchlist`: saved set of projects, vendors, node operators, bounties, or contribution opportunities.
- `NotificationSource`, `NotificationPointer`, `WatchRule`, `MuteRule`, `AttentionRoute`, and `NotificationAuditEvent`: derived notification records for saved searches, watchlists, contribution matches, marketplace changes, package/advisory changes, and node-operator updates.
- `ResearchCollection`: cited collection of search results attached to a task card, room, onboarding panel, or project research note.
- `DiscoveryFilter`: trust, visibility, topic, marketplace, region, language/runtime, contribution, moderation, and node/operator filter.
- `VisibilityFilter`: reusable visibility decision result for project, room, task, bounty, marketplace, node, and enterprise objects.
- `DiscoveryAuditEvent`: signed audit event for indexing, embedding, query, result return, deletion, moderation propagation, export, and policy changes.
- `IndexDeletionRecord`: signed tombstone or removal record for deleted, hidden, moderated, expired, or visibility-changed indexed content.
- Package discovery source objects include `PackageNamespace`, `NativePackage`, `PackageVersion`, `VulnerabilityAdvisory`, `SbomDocument`, `ArtifactSignature`, `ReleaseProvenance`, `LicenseMetadata`, `PackageMirrorRecord`, `PackageRetentionPolicy`, and `SupplyChainGate` result records.
- Governance discovery source objects include `ProjectCharter`, `MaintainerCouncil`, `GovernanceProposal`, `DecisionRecord`, `SensitiveActionGate`, `GovernanceApproval`, `SuccessionRule`, `OwnershipTransfer`, `GovernanceDispute`, and `GovernanceAppeal` records when public summaries allow them.

## Federation Lexicons

Add developer-network lexicons for:

- Public project search records.
- Public identity, organization, verified link, service actor summary, key revocation, and public authority records.
- Public governance summary records.
- Project knowledge source records.
- Public docs space, collection, page, snapshot, API docs, docs citation, docs knowledge source, visibility, moderation, and tombstone records.
- Embedding metadata and deletion state.
- Ranking-signal and trust-rank records.
- Contribution match records.
- Marketplace discovery records for agents, bots, runners, node operators, and capacity offers.
- Public package, package version, package advisory, SBOM metadata, provenance, signature, license metadata, yanked state, and package retention records.
- Saved search, watchlist, and research collection records.
- Discovery notification pointer, redacted summary, saved-search trigger, watchlist trigger, endpoint hint, and tombstone records.
- Trust-aware filters, labels, blocklists, allowlists, defederation records, and discovery safety state.
- Index deletion, moderation propagation, and visibility-change records.
- Discovery app-view query, export, and result metadata.

Federated discovery must treat metadata and embeddings as derived state, not authority. Source records remain authoritative, and app views must remove or downgrade derived documents when source visibility, deletion, moderation, or defederation state changes.

## Rust Architecture Additions

Add first-party Rust crates or modules for:

- Discovery indexing.
- Identity and organization discovery indexing.
- Visibility filtering.
- Public embedding jobs.
- Semantic search.
- Trust/work ranking.
- Ranking-signal validation.
- Contribution matching.
- Marketplace discovery.
- Package and advisory discovery.
- Governance discovery and public summary indexing.
- Docs knowledge source indexing, docs citation indexing, docs tombstone propagation, and API docs discovery.
- Node-operator and capacity discovery.
- Open discovery app-view APIs.
- Saved searches, watchlists, and research collections.
- Discovery notification hooks for saved searches, watchlists, contribution matches, marketplace changes, package/advisory changes, and node-operator updates.
- Index deletion, visibility-change, and moderation propagation.
- Discovery analytics.
- Discovery audit events.

These crates must follow the stable Rust, no-polyglot, and no-default-unsafe policy. Official embedding adapters must obey the same BYO endpoint and data-boundary rules as the AI subsystem.

## Privacy And Safety Rules

V1 discovery must enforce these boundaries:

- Official embedding jobs process public project knowledge only.
- Private semantic search is disabled by default unless a private node configures an approved local or BYO embedding path under its own `EmbeddingPolicy`.
- Private repo, room, task, bounty, package, advisory, CI/CD, marketplace, enterprise, and eDiscovery content is excluded from official discovery indexes unless explicitly made public.
- Private enterprise identities, group memberships, devices, sessions, tokens, capability grants, and auth events are excluded from public discovery.
- Private governance discussions, disputes, security details, and enterprise governance records are excluded from official discovery indexes unless explicitly exported as public summaries.
- Private docs pages, docs assets, API docs, diagrams, draft docs, and enterprise docs knowledge sources are excluded from official discovery indexes unless explicitly published as public docs records.
- Notification records and saved-search triggers are derived state and must not cause private search queries, private watchlists, private inbox state, or private source details to enter public discovery indexes.
- Search documents and embeddings carry source version, visibility, deletion/moderation state, and app-view scope.
- Deletion, hide, moderation, retention expiry, legal hold conflict, and visibility changes emit `IndexDeletionRecord` and `DiscoveryAuditEvent` records.
- Labelers, blocklists, allowlists, trust filters, rate limits, defederation records, and reputation-abuse signals affect both indexing and ranking.
- Third-party discovery app views must consume published lexicons and prove consistent visibility enforcement before receiving public export access.

## Acceptance Tests

- Index public projects and verify search results rank by trust/work signals rather than raw popularity.
- Search public identities, organizations, verified links, service actor summaries, maintainer roles, and trust cards while excluding private enterprise identity data.
- Search project metadata, docs pages, docs snapshots, API docs, releases, maintainer broadcasts, accepted task outcomes, patch/review summaries, bounties, and curated memory.
- Generate official embeddings only for public project knowledge sources; verify private repo, room, task, bounty, package, advisory, CI, and enterprise content is excluded.
- Delete, hide, moderate, or change visibility on indexed content and verify search documents, embeddings, and results update or disappear.
- Search public native packages, versions, advisories, SBOM metadata, provenance, signatures, license metadata, yanked state, and repo-appliance pointers.
- Search public governance summaries and verify private governance discussions, private disputes, security details, and enterprise records are excluded.
- Search public docs spaces, collections, pages, snapshots, API docs, docs assets, and docs citations; verify private drafts, private assets, and enterprise docs are excluded.
- Yank, hide, delete, moderate, or retention-expire package/advisory records and verify search documents, embeddings, and results update or disappear.
- Find contribution matches for beginner tasks, contribution calls, open bounties, good-first work, relevant rooms, and maintainer guidance.
- Trigger saved-search, watchlist, contribution-match, marketplace-change, package/advisory-change, and node-operator-update notifications; verify only metadata-minimal pointers are created and private query/watch state is not exposed.
- Search marketplace agents, bots, runners, node operators, and capacity offers by trust tier, verification, permissions, pricing, region, and workload class.
- Apply labels, blocklists, allowlists, rate limits, and defederation records; verify unsafe or blocked content is filtered or demoted.
- Query through official and third-party discovery app views using published lexicons/APIs and verify consistent visibility enforcement.
- Save a search or watchlist and attach cited research results to a task card or project room.

## Assumptions

- V1 discovery is project-first, not people-first or topic-first as the primary model.
- V1 optimizes for trust and useful work, not raw popularity.
- V1 includes semantic project knowledge search, but not a huge general-purpose search platform.
- Official embeddings process public project knowledge only.
- Private semantic search is disabled by default unless a private node configures an approved local or BYO embedding path under its own policy.
- Open discovery app views are V1 scope.
