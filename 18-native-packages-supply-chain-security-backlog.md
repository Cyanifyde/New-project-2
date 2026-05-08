# V1 Native Packages, Supply Chain, And Security Backlog

## Summary

V1 P1 adds native package publishing, release and container artifact security, dependency intelligence, advisories, SBOMs, provenance, signing, vulnerability workflows, and license compliance.

This is not an attempt to clone npm, crates.io, Maven Central, NuGet, or PyPI in V1. The scope is native platform packages plus release artifacts and container images produced by signed platform workflows. Package custody is repo-appliance-first: repo appliances serve native packages, release artifacts, container images, SBOMs, signatures, provenance, and advisories. Official services store public metadata and signed pointers only unless hosted storage is explicitly chosen.

Supply-chain work is task-card native and governance-aware. Vulnerability findings, dependency changes, license issues, advisory drafts, remediation work, bounties, release blockers, package publishes, and yanks create task cards, room events, feed events, CI annotations, governance gate checks where required, and audit records.

## Backlog

| Priority | Feature | User Value | Acceptance Criteria |
| --- | --- | --- | --- |
| P1 | Native Package Registry | Projects can publish first-party packages without external registry dependence | Repo appliances publish and serve native package namespaces, versions, artifacts, digests, signatures, install records, and retention/yank state |
| P1 | Repo-Appliance Artifact Custody | Package and release custody follows federation promises | Repo appliances serve package artifacts, release artifacts, container images, SBOMs, signatures, provenance, and advisories; official discovery stores only public metadata/pointers unless hosted storage is explicitly enabled |
| P1 | Release And Container Artifact Security | Releases are verifiable beyond source state | Signed release snapshots can produce release artifacts and container images with digests, layer metadata, SBOMs, signatures, provenance, and attestations |
| P1 | SBOM Generation And Import | Dependency intelligence works without proxying every ecosystem | Platform generates SPDX and CycloneDX SBOMs, imports external SBOMs, and indexes native dependencies plus imported components |
| P1 | Provenance And Attestations | Users can verify where packages came from | Build provenance, release provenance, in-toto-style attestations, SLSA-style metadata, Sigstore-compatible signatures, and transparency-log-style records link artifacts to workflow inputs and release snapshots |
| P1 | Publisher Identity Verification | Package authority is attributable | Package publish, yank, advisory, and signature workflows verify publisher identity, signing key, service identity, capability grant, and revocation state |
| P1 | Vulnerability Advisories | Public and private security notices are first-class | Public advisories federate; private advisories stay inside customer/root boundaries with retention, access, task cards, and audit records |
| P1 | Vulnerability Finding Lifecycle | Security work becomes coordinated project work | Dependency and container findings create task cards, room/feed events, CI annotations, remediation tasks, patch-stack links, bounties, exceptions, and release blockers |
| P1 | Supply-Chain Gates | Risky artifacts cannot silently ship | Gates apply to patch-stack CI, package publishing, release snapshots, deployment, and marketplace installs with signed gate results and policy exceptions |
| P1 | Governance-Gated Publishing | Package authority follows project policy | Package publish, yank, retention exception, advisory release, and marketplace install flows can require project decision records and sensitive action approvals |
| P1 | License Compliance Workflow | Legal obligations are handled before release | License metadata, obligations, notices, allow/deny policy, compliance reviews, exceptions, evidence bundles, and CI/release gates are supported |
| P1 | Package And API Docs Links | Package consumers get verifiable reference material | Package versions and release artifacts can link to API docs, examples, changelogs, docs snapshots, SBOMs, signatures, and provenance |
| P1 | Package Discovery Safety | Public package data is findable without leaking private data | Search indexes public package/advisory metadata only; yanked, hidden, moderated, expired, deleted, or private package records update discovery and federation views |
| P1 | Package Boundary Ledger Events | Enterprises can prove package custody | Package access, publish, signature, advisory, scan, exception, gate, export, and private boundary crossings emit signed audit or data-boundary events |

## Platform Objects

V1 platform model additions:

- `PackageNamespace`: project or organization namespace for native packages with ownership, visibility, signing, retention, and publish policy.
- `NativePackage`: package identity, description, visibility, maintainers, owner project, and federation metadata.
- `PackageVersion`: version record linked to a signed release snapshot, package artifacts, dependencies, advisories, yanked state, and retention.
- `PackageArtifact`: content-addressed package file served by a repo appliance or explicit hosted storage.
- `PackageDigest`: digest record for package artifact, release artifact, container image, SBOM, or advisory bundle.
- `PackageDependency`: dependency edge between native package versions or imported SBOM components.
- `PackagePublishPolicy`: policy for who can publish, required checks, signing identities, license gates, advisory gates, retention, and yanking.
- `PackageInstallRecord`: signed install/download/use record with actor, project, version, digest, environment, and visibility.
- `ContainerImage`: image artifact linked to a release snapshot, workflow run, image layers, SBOM, signatures, provenance, and retention.
- `ImageLayer`: content-addressed layer record with digest, parent, build input, scan metadata, and retention state.
- `ArtifactSignature`: signature over package, release artifact, container image, SBOM, advisory, provenance, or attestation record.
- `SigningIdentity`: human, bot, runner, project, node, or enterprise signing identity and trust metadata.
- `PublicIdentity`, `ServiceIdentity`, `IdentityKey`, `CapabilityGrant`, and `PolicyDecision`: publisher and automation identity records used by package publish, yank, advisory, and signature flows.
- `TransparencyLogRecord`: append-only inclusion record for signatures and provenance using Sigstore-compatible log concepts where practical.
- `BuildProvenance`: signed provenance for workflow, runner, inputs, dependencies, environment, and outputs.
- `ReleaseProvenance`: release-level provenance linking accepted patch stacks, workflow runs, artifacts, package versions, SBOMs, attestations, and release snapshot.
- `SupplyChainAttestation`: in-toto-style attestation for build, test, scan, publish, release, deploy, or marketplace install gates.
- `SbomDocument`: SPDX or CycloneDX SBOM with source, version, visibility, imported/generated state, signature, and retention.
- `DependencyGraph`: indexed graph of native package dependencies and imported SBOM components.
- `ImportedSbomComponent`: external component represented from an imported SBOM without proxying the external ecosystem.
- `VulnerabilityAdvisory`: public federated advisory with affected ranges, severity, references, remediation, visibility, and moderation state.
- `PrivateAdvisory`: enterprise or customer-node advisory governed by customer/root boundary, retention, and export policy.
- `VulnerabilityFinding`: finding from dependency, package, container, artifact, or configuration scan with status, severity, evidence, task links, and gate impact.
- `AffectedPackageRange`: affected native package range or imported SBOM component range.
- `RemediationTask`: task-card linked security remediation work with patch stack, bounty, owner, status, and release-blocker state.
- `SecurityException`: time-limited, policy-scoped exception for a finding, license issue, package version, or gate result.
- `LicenseMetadata`: package, dependency, artifact, or SBOM license metadata with source, confidence, and review state.
- `LicensePolicy`: allow, deny, notice, review, and exception policy scoped by org, project, package, environment, or private catalog.
- `LicenseObligation`: obligation such as notice, attribution, source availability, copyleft review, export restriction, or legal approval.
- `NoticeFile`: generated or reviewed notice artifact linked to release snapshots and packages.
- `ComplianceReview`: workflow for license/security review with reviewers, decision, evidence, and exceptions.
- `ComplianceEvidenceBundle`: exportable evidence for licenses, notices, SBOMs, provenance, findings, exceptions, and gate results.
- `PolicyGateResult`: signed result from supply-chain, license, advisory, vulnerability, signature, provenance, or marketplace install gate.
- `SupplyChainGate`: policy gate applied to CI, package publish, release snapshot, deployment, or marketplace install.
- `PackagePublishDecision`, `GovernanceApproval`, and `SensitiveActionGate`: project governance records used when package publish, yank, retention exception, advisory release, or marketplace install requires approval.
- `ApiDocSource`, `DocsSnapshot`, `DocsCitation`, and `DocsKnowledgeSource`: package and release documentation links for API reference, examples, changelogs, package docs, and searchable knowledge.
- `SupplyChainAuditEvent`: signed event for package publish, access, scan, advisory, signature, provenance, SBOM, gate, license, exception, yank, deletion, or export.
- `PackageMirrorRecord`: mirror/pointer record for public package metadata or approved blob mirror state.
- `PackageRetentionPolicy`: retention, yank, deletion, legal hold, moderation, and private advisory preservation policy.
- `PackageBoundaryEvent`: data-boundary event for private package/advisory/artifact movement, export, runner access, marketplace install, or hosted-storage opt-in.

## Federation Lexicons

Add developer-network lexicons for:

- Public package namespaces, packages, versions, digests, publish policy metadata, install records, mirror records, retention/yank state, and deletion state.
- Public release artifact and container image metadata, image layer metadata, artifact signatures, signing identities, transparency-log-style records, provenance, attestations, and SBOM metadata.
- Public vulnerability advisories, affected ranges, remediation links, moderated advisory state, and advisory deletion state.
- Package discovery, ranking, trust labels, moderation labels, and index deletion records.
- Governance approval references for public package publish and advisory decisions where visibility allows.
- API docs, package docs, docs snapshot, examples, changelog, and docs citation references for public package versions and releases.
- Private advisory metadata only inside enterprise roots, private meshes, or customer-approved evidence exports.

Large package artifacts, release files, image layers, generated SBOMs, logs, private advisories, scan evidence, and encrypted payloads remain content-addressed blobs served by repo appliances or explicitly selected hosted storage.

## Rust Architecture Additions

Add first-party Rust crates or modules for:

- Native package registry and repo-appliance artifact serving.
- Release artifact and container artifact indexing.
- Container scan metadata ingestion and lifecycle.
- SBOM generation, import, export, validation, and dependency graph indexing.
- Digest, signature, provenance, attestation, and transparency-log verification.
- Publisher identity, signing key, service identity, capability grant, and revocation verification.
- Advisory publishing, public advisory federation, private advisory custody, finding lifecycle, and remediation task-card routing.
- Vulnerability finding status, exception, bounty, release-blocker, room/feed, and CI annotation integration.
- License compliance review, notices, allow/deny policy, exceptions, and evidence export.
- CI, package publish, release snapshot, deployment, and marketplace install supply-chain gate enforcement.
- Governance gate integration for package publish, yank, retention exception, advisory release, and marketplace install flows.
- Package/API docs link validation, docs snapshot linkage, docs citation validation, and package docs discovery integration.
- Package discovery indexing, package/advisory deletion propagation, and moderated package record handling.
- Package audit events and package boundary ledger integration.

These crates must follow the stable Rust, no-polyglot, and no-default-unsafe policy.

## Workflow Rules

- Native package versions are produced from signed workflow runs and linked to signed release snapshots when release-grade.
- Package publishing resolves through task cards, patch-stack review, signed workflow specs, `PackagePublishPolicy`, and required `PackagePublishDecision` records.
- Package publish, yank, advisory release, and signature actions verify actor identity, signing key state, and capability grants before execution.
- Package artifacts, release artifacts, container images, SBOMs, signatures, provenance, attestations, advisories, and compliance evidence are content-addressed.
- Official services may index public package/advisory metadata and signed pointers, but they do not store or proxy private package payloads unless hosted storage is explicitly enabled.
- External ecosystem data enters through imported SBOMs and explicit metadata, not by proxying every external package registry.
- Public advisories federate. Private advisories stay inside customer/root boundaries and can be exported only through authorized evidence workflows.
- Supply-chain and governance gates fail closed when required SBOM, signature, provenance, license, advisory, vulnerability, retention, boundary, governance approval, or private catalog data is missing.
- License gates apply before package publish, release snapshot, deployment, and marketplace install when policy requires.
- Package and release docs links must point to visible `ApiDocSource`, `DocsSnapshot`, `DocsCitation`, or `DocsKnowledgeSource` records before they appear in package discovery.

## Acceptance Tests

- Publish a native package, release artifact, and container image from a signed release snapshot; verify digest, signature, SBOM, provenance, and attestation records.
- Revoke a publisher key or capability grant and verify package publish, yank, advisory release, and signature actions fail closed.
- Serve package artifacts from a repo appliance and verify official discovery stores only public metadata and pointers unless hosted storage is explicitly enabled.
- Generate SPDX and CycloneDX SBOMs, import an external SBOM, and verify dependency graph records include native dependencies plus imported components.
- Create public and private advisories; verify public advisories federate while private enterprise advisories stay inside customer/root boundaries.
- Trigger vulnerability findings from dependency and container scans; verify findings create task cards, room/feed events, CI annotations, and remediation links to patch stacks.
- Enforce supply-chain gates in patch-stack CI, package publishing, release snapshot creation, deployment, and marketplace install flows.
- Require governance approval for package publish, yank, retention exception, advisory release, and marketplace install when project policy requires it.
- Test license allow/deny policies, obligations, notice generation, compliance reviews, exceptions, and evidence bundle export.
- Attach API docs, examples, changelog, and docs snapshot records to a package version; verify package discovery and AI citations use only visible docs sources.
- Verify deletion, retention expiry, yanked packages, hidden advisories, and moderated package records update search/discovery and federation views.
- Confirm every package access, publish, signature, advisory, scan, exception, gate decision, export, and private boundary crossing emits signed audit or boundary ledger events.

## Assumptions

- Scope is V1 P1, not V1 P0 launch-blocking core.
- Registry support is native-only in V1 P1, with release artifacts and container images included.
- Broad external ecosystem registry parity is out of scope for V1 P1.
- Package and artifact custody is repo-appliance-first.
- Dependency intelligence covers native packages plus imported SBOMs.
- Security workflows are task-card native.
- License and compliance support is full V1 P1 scope.
- Package governance approval is project-policy scoped; it does not replace enterprise supply-chain or private catalog policy.
- Open standards should be used where practical: SPDX, CycloneDX, SLSA-style provenance, in-toto-style attestations, and Sigstore-compatible signing/log concepts.
- Calibration references: [GitHub supply chain security](https://docs.github.com/code-security/supply-chain-security/understanding-your-software-supply-chain/about-supply-chain-security), [GitLab dependency scanning](https://docs.gitlab.com/user/application_security/dependency_scanning/), [GitLab container scanning](https://docs.gitlab.com/user/application_security/container_scanning/), [Sigstore](https://docs.sigstore.dev/), and [OpenSSF SLSA](https://openssf.org/projects/slsa/).
