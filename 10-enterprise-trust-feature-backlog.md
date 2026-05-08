# V1 Enterprise Trust Feature Backlog

## Summary

The V1 enterprise trust layer makes private identity, deployment, AI use, project governance, marketplace participation, repo appliance hosting, native package custody, private advisories, and federation provable for regulated customers. It centers on data boundary proof, customer root keys, a tamper-evident boundary ledger, all deployment custody modes, AI endpoint allowlists, SSO/SCIM, a searchable enterprise data map, full eDiscovery, break-glass access, private marketplace catalogs, governance policy, and supply-chain evidence.

This is V1 core scope inside the 24-month plan. The product should not rely on vague assurances that private data stayed private. Admins, auditors, and customers must be able to inspect which node stored or processed data, which key protected it, which AI endpoint saw it, which runner or marketplace listing touched it, and which policy allowed the action.

## Backlog

| Priority | Feature | User Value | Acceptance Criteria |
| --- | --- | --- | --- |
| P0 | Data Boundary Ledger | Admins can prove where private data went | Ledger records storage, access, relay, export, AI, runner, federation, key, marketplace, package, advisory, supply-chain gate, and moderation evidence events |
| P0 | Customer Root Keys | Customers control encryption authority | Root keys wrap node, project, room, artifact, package, advisory, backup, AI-context, and export keys with rotation and audit |
| P0 | Enterprise Data Map | Trust model is visible, not abstract | Admins can search/map projects, rooms, nodes, keys, regions, relays, runners, AI endpoints, package/advisory custody, and data flows |
| P0 | Enterprise Identity Lifecycle | Private access follows customer identity policy | OIDC/SAML, SCIM, group mapping, public identity links, service identities, capability grants, and revocations emit audit and boundary events |
| P0 | Deployment Custody Modes | Hosted and self-owned deployments have clear boundaries | V1 documents and enforces custody for hosted private, customer nodes, private mesh, marketplace nodes, air-gapped, and hybrid public/private use |
| P0 | Telemetry And Ops Custody | Operators can debug without leaking private data | Admins choose local-only, official aggregation, or approved third-party telemetry sinks; private payloads are redacted and policy-checked |
| P0 | AI Endpoint Allowlists | Private AI is governed by customer trust | Admins allow model endpoints per org/project/room/task; every private AI context access is ledgered |
| P0 | Full eDiscovery | Regulated customers can answer legal requests | Retention policies, legal holds, custodians, matter holds, search, reviewer workflow, export, and deletion exceptions exist |
| P0 | Break-Glass Workflow | Emergency access is possible but controlled | Time-limited access requires dual approval, reason capture, alerts, scoped permissions, and full ledger logging |
| P0 | Private Marketplace Catalogs | Enterprises can use ecosystem tools safely | Admins approve agents, runners, bots, node operators, integrations, packages, vendors, plans, payment providers, entitlements, supply-chain policy, and commerce policy into enterprise-private catalogs |
| P1 | Boundary Proof Reports | Auditors get portable evidence | Scheduled evidence bundles summarize keys, access, AI, relays, runners, exports, retention, and policy exceptions |
| P1 | Supply-Chain Evidence | Auditors can prove package and release custody | Evidence bundles include package access, advisories, SBOMs, signatures, provenance, scans, license reviews, exceptions, gate decisions, and private boundary crossings |
| P1 | Enterprise Project Governance | Private project authority is enforceable and discoverable to admins | Charters, maintainer councils, governance proposals, sensitive action approvals, succession, disputes, appeals, retention, eDiscovery, data map, and boundary ledger behavior are root-governed |
| P1 | Enterprise Notification Policy | Private attention routing follows customer control | Admins restrict notification detail, retention, admin visibility, audit export, and private app-view routing for private inboxes |
| P1 | Policy Simulation | Admins can test controls before rollout | Policy changes can be simulated against users, nodes, projects, agents, runners, and marketplace listings |

## Enterprise Trust Objects

V1 platform model additions:

- `EnterpriseRoot`: regulated-customer authority for identity, node membership, policy, key hierarchy, custody mode, private federation, and marketplace governance.
- `EnterpriseIdentityLink`, `SsoProvider`, `ScimUser`, `ScimGroup`, `EnterpriseGroupMapping`, `ServiceIdentity`, `CapabilityGrant`, `PolicyDecision`, and `IdentityBoundaryEvent`: enterprise identity, SSO/SCIM, service identity, and authorization records governed by customer root policy.
- `CustomerRootKey`: top-level customer-controlled key that wraps node, project, room, artifact, backup, AI-context, and export keys.
- `NodeKey`: node-level key governed by an enterprise root and customer root key policy.
- `RepoAppliance`: per-repo runtime governed by enterprise custody, key, resource, and federation policy.
- `NodeControllerStatus`: node controller health, version, update state, queue state, resource state, policy state, and connectivity governed by enterprise policy.
- `RepoApplianceHealth`: repo appliance health governed by enterprise telemetry and custody policy.
- `TelemetryPolicy`: enterprise-approved telemetry mode and sink policy.
- `TelemetrySink`: approved local, official, or third-party destination for metrics, logs, traces, incidents, and status events.
- `Incident`: enterprise reliability case linked to alerts, appliances, relays, runners, workflows, task cards, status pages, and audit records.
- `RemediationAction`: policy-gated ops action with approval requirements for high-risk changes.
- `BackupPlan`, `BackupSnapshot`, and `RestoreJob`: backup and restore objects governed by retention, custody, key, and audit policy.
- `PlacementDecision`: signed placement, drain, move, or rejection decision governed by region, custody, trust tier, and policy.
- `WorkflowRun`: CI/CD execution subject to enterprise policy, runner trust, secret leases, and data-boundary logging.
- `SecretLease`: short-lived secret grant governed by environment, runner trust tier, approval state, and customer key policy.
- `DeploymentRecord`: signed deploy event governed by enterprise environment, custody, approval, and retention policy.
- `PackageBoundaryEvent`: signed package/advisory boundary event for private package access, publish, advisory, scan, exception, gate decision, export, or hosted-storage opt-in.
- `SupplyChainGate` and `PolicyGateResult`: package, advisory, license, vulnerability, signature, provenance, and install policy decisions governed by enterprise policy.
- `EnterpriseGovernancePolicy`, `ProjectCharter`, `MaintainerCouncil`, `GovernanceProposal`, `DecisionRecord`, `SensitiveActionGate`, `GovernanceApproval`, `SuccessionRule`, `OwnershipTransfer`, `GovernanceDispute`, and `GovernanceAppeal`: private governance records governed by enterprise root, retention, eDiscovery, and boundary policy.
- `SbomDocument`, `ArtifactSignature`, `BuildProvenance`, `ReleaseProvenance`, `SupplyChainAttestation`, `VulnerabilityFinding`, `PrivateAdvisory`, `SecurityException`, `LicensePolicy`, `ComplianceReview`, and `ComplianceEvidenceBundle`: supply-chain evidence governed by enterprise custody, retention, and export policy.
- `DataBoundaryEvent`: signed event recording storage, access, relay, export, AI, runner, federation, key, marketplace, package, advisory, supply-chain, or moderation evidence data movement.
- `BoundaryLedger`: tamper-evident ledger of data-boundary events for an enterprise root, node, project, room, or matter.
- `DataMap`: searchable administrative index of identities, groups, service identities, capability grants, projects, rooms, governance records, nodes, keys, regions, relays, runners, AI endpoints, and data flows.
- `AiEndpointPolicy`: allowlist and scope policy for model endpoints per organization, project, room, task card, and data classification.
- `RetentionPolicy`: policy governing retention, deletion, export, recording, and room/session history.
- `LegalHold`: hold object that preserves scoped data despite normal deletion or retention rules.
- `DiscoveryMatter`: eDiscovery case with custodians, holds, search, reviewer workflow, export, and audit trail.
- `BreakGlassGrant`: time-limited emergency access grant with reason, dual approval, scope, alerts, expiry, and ledger linkage.
- `PrivateCatalog`: enterprise-approved marketplace catalog for agents, runners, bots, node operators, and integrations.
- `PrivateCatalogCommercePolicy`: enterprise policy for approved vendors, listings, plans, payment providers, tax handling, invoices, entitlements, and commerce disablement.
- `Entitlement`: scoped marketplace usage right governed by private catalog, payment, trust tier, and data policy.
- `InstallGrant`: approved install scope for an agent, runner, bot, node operator, capacity offer, paid community, or integration.
- `UsageRecord`: signed marketplace usage event for runner, capacity, agent, bot, node hosting, artifact/cache, or paid community billing.
- `EnterpriseInboxPolicy`, `NotificationVisibility`, `NotificationRetentionPolicy`, `NotificationPointer`, `AttentionRoute`, and `NotificationAuditEvent`: enterprise notification policy and derived notification records governed by customer/root custody.
- `TrustEvidenceBundle`: portable evidence package summarizing keys, access, AI endpoint use, relays, runners, package/advisory custody, SBOMs, signatures, provenance, scans, license reviews, exports, moderation evidence movement, retention, legal holds, break-glass activity, and policy exceptions.

## Federation Lexicons

Add developer-network lexicons for:

- Root-governed node enrollment and enterprise-root authority.
- Enterprise identity links, SSO provider metadata, SCIM user/group metadata, group mappings, service identity metadata, capability grant metadata, policy decisions, and identity boundary events.
- Customer root key metadata, node key metadata, rotation records, and revocation records.
- Deployment custody modes for hosted private tenants, customer nodes, private meshes, marketplace nodes, air-gapped nodes, and hybrid public/private projects.
- Repo appliance lifecycle, owner-domain binding, endpoint hint, resource budget, outage-mode, and migration records.
- Workflow run, runner lease, secret lease, environment approval, deployment record, rollback proposal, artifact, log, cache, attestation, and release provenance records.
- Package namespace, native package, package version, package artifact, package digest, package publish policy, package install, SBOM, signature, provenance, private advisory, vulnerability finding, license policy, compliance review, supply-chain gate, package retention, and package boundary records.
- Enterprise governance policy, private charter, maintainer council, proposal, decision, sensitive action approval, succession, ownership transfer, dispute, and appeal records.
- Data-boundary events and boundary ledger checkpoints.
- Telemetry policy, telemetry sink, incident, remediation, backup, restore, placement, SLO, and ops audit records when enterprise-private infrastructure is involved.
- Moderation evidence selection, redaction, export, appeal, and audit records when private enterprise evidence crosses a boundary.
- Enterprise data map references, regions, relays, runners, AI endpoints, and data-flow records.
- AI endpoint policy, model allowlists, explicit hosted AI sends, and BYO LLM endpoint approvals.
- Retention policy, legal hold, discovery matter, export package, and deletion exception state.
- Enterprise notification policy, private inbox routing, notification retention, notification audit, redacted pointer, endpoint hint, and private app-view routing records.
- Break-glass grants, approvals, alerts, expiry, and audit records.
- Private catalog approvals for marketplace agents, runners, social bots, node operators, integrations, packages, vendors, listings, plans, entitlements, install grants, payment providers, supply-chain policy, and commerce policy.
- Marketplace orders, entitlements, usage records, invoices, disputes, payouts, and commerce-disablement state where enterprise-private catalog use is involved.
- Trust evidence bundle manifests and report signatures.

Private enterprise trust records must federate only inside authorized enterprise roots, private meshes, or customer-approved evidence exports. Public app views must never infer private project, room, task, key, AI endpoint, legal matter, or catalog details from trust metadata.

## Rust Architecture Additions

Add first-party Rust crates or modules for:

- Boundary ledger validation and checkpointing.
- Enterprise identity lifecycle, SSO/SCIM sync, group mapping, service identity, capability grant, policy decision, and identity boundary validation.
- Customer root key and node key hierarchy.
- Data map indexing with visibility and residency enforcement.
- Enterprise telemetry policy, sink validation, incident workflow, remediation approvals, backup/restore governance, and ops audit validation.
- Deployment custody mode enforcement.
- Repo appliance custody, resource budget, endpoint hint, and outage-mode validation.
- CI/CD runner trust, secret lease, environment policy, deployment record, rollback proposal, and release provenance validation.
- Native package custody, private advisory custody, package boundary events, supply-chain gate enforcement, SBOM/provenance/signature verification, vulnerability finding workflow, license compliance, and compliance evidence export.
- Enterprise governance policy, proposal lifecycle, sensitive action gate, succession, ownership transfer, dispute, appeal, retention, eDiscovery, data map, and boundary ledger integration.
- Enterprise notification policy, private inbox retention, admin visibility, notification audit export, redacted pointer validation, and private app-view routing.
- AI endpoint allowlist enforcement.
- eDiscovery workflow, search, review, export, and deletion exceptions.
- Break-glass approval, expiry, alerting, and audit.
- Private marketplace catalog policy, commerce policy, supply-chain policy, entitlement checks, and installation gates.
- Trust evidence bundle export and signature verification.
- Policy simulation against users, nodes, projects, agents, runners, relays, and marketplace listings.

These crates must follow the stable Rust, no-polyglot, and no-default-unsafe policy.

## Admin Surfaces

V1 enterprise admin surfaces must include:

- Searchable enterprise data map.
- Enterprise identity, group, service identity, capability grant, policy decision, SSO, and SCIM lifecycle views.
- Data boundary ledger query and export.
- Customer root key and node key inventory.
- Key rotation and revocation workflow.
- Deployment custody mode view.
- Repo appliance inventory, owner-domain bindings, resource budgets, endpoint hints, and outage-mode status.
- Node operator console view for controller status, repo appliance health, resource pressure, telemetry policy, alerts, incidents, backups, restores, rollouts, status pages, SLOs, and automation policy.
- Workflow run ledger, runner lease audit, secret lease audit, environment policy, deployment records, rollback proposals, and release provenance views.
- Native package custody, package access, SBOM, signature, provenance, advisory, vulnerability finding, license policy, compliance review, exception, and supply-chain gate views.
- Project governance views for charters, maintainer councils, proposals, decision records, sensitive action approvals, succession, ownership transfer, disputes, and appeals.
- Enterprise inbox policy views for notification detail, retention, admin visibility, audit export, private app-view routing, and notification boundary events.
- Region, relay, runner, and node policy views.
- AI endpoint allowlists and hosted AI approval controls.
- Retention policies, legal holds, and eDiscovery matters.
- Break-glass request, approval, active grant, and history views.
- Private catalog approvals for agents, runners, bots, repo apps, node operators, integrations, packages, vendors, plans, payment providers, supply-chain policy, commerce policy, entitlements, and install grants.
- Repo app approval views for manifests, packages, host APIs, UI control scope, full-UI grants, event subscriptions, webhooks, app storage, resource budgets, compatibility reports, and policy-gated writes.
- Boundary proof reports and trust evidence bundle exports.
- Telemetry sink approval, remediation approval, backup/restore evidence, rollout evidence, SLO/error-budget reports, and chaos drill history.
- Policy simulation before rollout.

## Acceptance Tests

- Store private project, room, artifact, backup, AI-context, and export data under customer root keys; rotate keys and verify access and audit behavior.
- Run SSO/SCIM provisioning, group mapping, public identity linking, service identity grants, capability revocation, and identity boundary event validation.
- Move data across hosted private, customer node, private mesh, marketplace node, air-gapped, and hybrid modes; verify the boundary ledger shows custody accurately.
- Start, stop, migrate, and access enterprise repo appliances; verify lifecycle, resource, endpoint, and outage-mode events are ledgered.
- Configure local-only, official aggregation, and third-party telemetry policies; verify private payload redaction, sink approval, data map updates, and boundary evidence.
- Run policy-gated remediation and verify high-risk migration, deletion, key, federation, and boundary changes require approval and audit events.
- Run enterprise backup and restore for repo graph, blobs, rooms, tasks, CI/CD records, marketplace records, audit logs, key metadata, and appliance config.
- Store private package artifacts, SBOMs, signatures, provenance, private advisories, scan evidence, license reviews, and compliance evidence under customer/root policy; verify boundary ledger and data map coverage.
- Create private project governance records and verify charter, council, proposal, decision, sensitive action gate, succession, dispute, appeal, retention, eDiscovery, data map, and boundary ledger behavior.
- Configure enterprise notification policy and verify private notification detail, retention, admin visibility, audit export, redacted pointers, and private app-view routing obey customer/root policy.
- Run package publish, advisory, vulnerability finding, license review, supply-chain gate, and evidence export workflows; verify private records do not leak to public discovery.
- Send private context to an allowed BYO LLM endpoint and block a disallowed endpoint; verify ledger entries and data map updates.
- Escalate a private enterprise-room moderation case with selected/redacted evidence and verify boundary ledger, data map, appeal, and trust evidence bundle coverage.
- Create legal holds and discovery matters, export evidence, and verify retention and deletion exceptions.
- Run break-glass access with dual approval, scoped expiry, alerts, and complete ledger records.
- Approve an agent, runner, bot, repo app, node operator, vendor, listing plan, payment provider, entitlement, and install grant into a private catalog; block unapproved marketplace use and disabled-commerce purchases.
- Approve an enterprise-private repo app and verify manifest/package review, full-UI grant approval, webhook boundary checks, app storage policy, resource budget, compatibility report, and boundary ledger records.
- Run an enterprise-private marketplace purchase with an approved local fiat payment provider and verify entitlement, invoice, usage, boundary ledger, and trust evidence records.
- Run enterprise-private CI/CD with runner leases, secret leases, environment approvals, package/release supply-chain gates, and deployment records; verify every private runner, secret, artifact, package, advisory, log, deployment, and marketplace-capacity access is ledgered.
- Generate a trust evidence bundle and verify signatures, ledger checkpoints, key metadata, AI endpoint records, runner records, relay records, SBOMs, provenance, advisories, license reviews, export records, and policy exceptions.
- Simulate a policy change against users, nodes, projects, agents, runners, and marketplace listings before applying it.

## Assumptions

- This is V1 core scope inside the 24-month roadmap.
- All enterprise deployment modes are covered, but custody rules differ by mode.
- Data boundary proof is the main differentiator, not generic compliance claims.
- Customer root keys are the top of the encryption model.
- AI trust is endpoint-allowlist based in V1.
- Enterprise identity uses root-governed SSO/SCIM, group mapping, service identities, and capability grants.
- Private package custody, private advisories, and supply-chain evidence are governed by customer/root boundaries.
- Private project governance records are governed by customer/root boundaries.
- Private marketplace catalogs are required before broad enterprise marketplace use, including repo app installs and elevated full-UI grants.
- Competitive calibration references: [GitHub Enterprise data residency](https://docs.github.com/enterprise-cloud%40latest/admin/data-residency/about-github-enterprise-cloud-with-data-residency), [GitHub storage with data residency](https://docs.github.com/en/enterprise-cloud%40latest/admin/data-residency/about-storage-of-your-data-with-data-residency), [GitHub Copilot data residency](https://docs.github.com/enterprise-cloud%40latest/admin/data-residency/github-copilot-with-data-residency), and [GitHub enterprise audit logs](https://docs.github.com/en/enterprise-cloud%40latest/admin/concepts/security-and-compliance/audit-log-for-an-enterprise).
