# V1 Native VCS Feature Backlog

## Summary

The V1 native VCS replaces the branch/commit/pull-request model with a first-class change graph and patch-stack workflow. It is not a Git compatibility layer. It uses hybrid storage, local-first work, actor signing keys, explicit patch update/rebase operations, maintainer-signed canonical snapshots, portable forks, signed release snapshots, and equal CLI/web workflows.

This is V1 core scope because the native VCS is the product's technical center. Social rooms, collaborative AI, CI, governance, releases, bounties, and repo appliance federation all depend on verifiable project history.

## Backlog

| Priority | Feature | User Value | Acceptance Criteria |
| --- | --- | --- | --- |
| P0 | Change Graph | Replaces branches/commits/PRs with native change objects | Users can create, inspect, depend, reorder, supersede, review, and apply typed changes in web and CLI |
| P0 | Patch Stacks | Makes stacked work first-class | Users can build ordered stacks, run CI per patch/stack, review each patch, and apply accepted stacks into snapshots |
| P0 | Local-First Work | Developers can work without node connectivity | Users can edit, create changes, arrange stacks, and run local checks offline, then sync later |
| P0 | Hybrid Storage | Keeps content verifiable and history auditable | Content, changes, snapshots, and artifacts are content-addressed; review/social/policy events are signed append-only records |
| P0 | Actor Signature Verification | Signed history maps to real platform actors | VCS events verify public identity, organization, service identity, signing key state, capability grant, and revocation before acceptance |
| P0 | Explicit Rebase | Conflict resolution is visible and review-safe | Conflicts create explicit patch update/rebase operations that preserve previous review history |
| P0 | Maintainer Snapshots | Defines canonical project state | Maintainers apply accepted patch stacks into signed canonical snapshots on the project home node |
| P0 | Equal CLI/Web Surface | Avoids terminal-vs-web drift | Every core VCS operation has both a CLI command and web workflow using the same objects |
| P1 | Portable Forks | Makes open-source experimentation native to federation | Forks can diverge, preserve provenance, federate independently, and propose graph-level changes back upstream |
| P1 | Signed Release Snapshots | Releases are verifiable project states | A release contains a signed snapshot, artifacts, native package versions where applicable, container images where applicable, changelog, attestations, SBOM, and linked accepted patch stacks |
| P1 | Stack Review Timeline | Review history follows changes, not branches | Review, CI, rebase/update, task-card, and room discussion events remain linked to each patch and stack |
| P1 | Governed Apply And Release | Sensitive VCS actions respect project authority | Maintainer snapshot apply, signed release snapshots, package publish links, and repo mobility can require governance decision records and sensitive action approvals |
| P1 | VCS Attention Routing | Review and stack work reaches the right actors | Review requests, patch updates, conflicts, accepted stacks, failed checks, apply events, releases, and fork proposals create metadata-minimal in-app notifications |

## Platform Objects

V1 platform model additions:

- `ProjectGraph`: signed graph of project changes, snapshots, forks, and provenance.
- `ChangeObject`: typed change containing content references, author identity, signatures, dependencies, and review state.
- `IdentityKey`, `ServiceIdentity`, `CapabilityGrant`, and `PolicyDecision`: identity records required to verify VCS authorship, service actor changes, key revocation, and apply permission.
- `ChangeDependency`: explicit dependency from one change to another.
- `PatchStack`: ordered group of related changes intended for review and application.
- `StackOrder`: signed ordering metadata for a patch stack.
- `StackReview`: review record attached to a patch or stack.
- `StackCheck`: CI/check record attached to a patch or stack.
- `PatchUpdate`: explicit update/rebase operation that supersedes a prior patch version without erasing history.
- `ConflictRecord`: structured conflict requiring user resolution before review/apply can continue.
- `CanonicalSnapshot`: maintainer-signed project state on the project home node.
- `PortableFork`: federated project copy that can diverge, preserve provenance, and propose changes upstream.
- `ForkProvenance`: signed relationship between a fork and its source graph.
- `ReleaseSnapshot`: signed release state containing snapshot, artifacts, native package versions where applicable, container images where applicable, changelog, attestations, SBOM, and linked accepted patch stacks.
- `VcsEvent`: signed append-only event for review, CI, social, policy, sync, fork, release, and apply history.
- `RepoAppliance`: per-repo runtime that hosts the authoritative project graph, web UI, rooms, releases, and federation endpoints.
- `WorkflowSpec`: signed versioned workflow definition stored in the project graph and reviewed through patch stacks.
- `WorkflowRun`: CI/CD execution record linked to changes, patch stacks, snapshots, and releases.
- `DecisionRecord`, `GovernanceApproval`, and `SensitiveActionGate`: governance records linked to maintainer apply, release snapshots, package publishing, domain changes, and repo mobility when project policy requires them.
- `NotificationSource`, `NotificationPointer`, `AttentionRoute`, `NotificationAction`, and `NotificationAuditEvent`: derived records for review requests, conflicts, stack updates, apply events, releases, and fork proposals.

## Rust Architecture Additions

Add first-party Rust crates or modules for:

- Change graph storage and traversal.
- Content addressing and object verification.
- Signed append-only VCS event log.
- Actor identity, signing key, revocation, and capability grant verification for VCS events.
- Local workspace state and offline operations.
- Patch-stack construction, ordering, review, and apply.
- Conflict detection and explicit patch update/rebase handling.
- Maintainer snapshot signing and verification.
- Portable fork provenance and upstream proposal handling.
- Release snapshot assembly and verification.
- Governance approval validation for maintainer apply, release snapshot, package publish, domain, and repo mobility actions.
- Workflow spec graph storage and workflow run links.
- VCS notification source adapters for review requests, patch updates, conflicts, accepted stacks, failed checks, apply events, release snapshots, and fork proposals.
- CLI/web command parity validation.
- Sync between local workspaces, home repo appliances, mirrors, forks, and relays.

These crates must follow the stable Rust, no-polyglot, and no-default-unsafe policy.

## Federation Lexicons

Add developer-network lexicons for:

- Change graph objects and graph references.
- Change objects, dependencies, patch stacks, stack ordering, reviews, and checks.
- Patch updates, conflict records, and explicit rebase operations.
- Canonical snapshots and maintainer apply records.
- Portable forks, fork provenance, and upstream graph proposals.
- Signed release snapshots, artifacts, native package version references, container image references, changelogs, attestations, and SBOM references.
- Governance decision and sensitive action approval references for maintainer apply, release, package publish, domain, and ownership-transfer actions.
- VCS event records for local sync, federation, review, social links, policy, and release history.
- Identity handle, signing key, service identity, capability grant, and revocation references for signed VCS events.
- Repo appliance endpoint references for home projects, mirrors, forks, and owner-domain access.
- Workflow spec, workflow run, artifact, attestation, deployment, and release provenance references.
- VCS notification pointer records, redacted summaries, review/action links, endpoint hints, read/dismiss state, and tombstones.

## Equal CLI/Web Flows

Every P0 VCS workflow must work in both the native CLI and the web app:

- Create project.
- Create change.
- Inspect graph.
- Add dependency.
- Build patch stack.
- Reorder stack.
- Run local or node checks.
- Run task-card linked workflow checks.
- Request review.
- Update/rebase patch.
- Resolve conflict.
- Apply accepted stack.
- Verify governance approval when a maintainer apply or release action is governed.
- Create maintainer snapshot.
- Sync local workspace.
- Inspect stack and project history.

## Acceptance Tests

- Create a local project offline, add multiple changes, arrange a patch stack, run local checks, reconnect, and sync to a node.
- Sign local changes with a valid identity key, revoke that key, and verify new VCS events fail while old events remain auditable.
- Review a stack in web and CLI, update one patch, and verify review history is preserved.
- Request review, update a patch, trigger a conflict, fail a stack check, apply a stack, and publish a release snapshot; verify VCS notifications route correctly and fetch details from the repo appliance.
- Update a workflow spec through a patch stack and verify CI uses the signed reviewed version.
- Introduce a conflict, require explicit rebase/update, and verify old and new patch states remain auditable.
- Apply an accepted patch stack into a signed maintainer snapshot and verify canonical state from another node.
- Require governance approval for a protected maintainer apply or release snapshot and verify missing approval fails closed.
- Create a portable fork, diverge it, federate it, and submit graph-level changes back upstream.
- Verify a repo appliance can serve signed graph history and accepted snapshots through direct CLI/web access during official cloud outage.
- Produce a signed release snapshot with artifacts, changelog, attestations, SBOM, and linked accepted patch stacks.

## Assumptions

- This is V1 core scope inside the 24-month roadmap.
- The platform still has no Git bridge, GitHub-compatible API, or Git import in V1.
- Patch stacks are the main VCS differentiator, but the underlying user model is a change graph.
- Storage is hybrid: content-addressed objects plus signed append-only event history.
- Canonical project state is maintainer-signed snapshots on the project home repo appliance.
- Competitive calibration references: [GitHub branches](https://docs.github.com/articles/about-branches), [GitHub pull requests](https://docs.github.com/en/pull-requests), [GitHub forks](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/about-forks), and [GitHub releases](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases).
