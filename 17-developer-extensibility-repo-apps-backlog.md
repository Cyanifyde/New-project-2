# V1 Developer Extensibility, Repo Apps, And SDK Backlog

## Summary

V1 P1 developer extensibility lets custom hosted nodes and verified vendors build project-specific tools without turning the first-party platform into a polyglot runtime. Repo apps run as sandboxed WASM packages with signed manifests, repo app service identities, capability grants, resource limits, app storage, event subscriptions, host APIs, and policy-gated writes.

Extensibility covers protocol SDKs, stable public APIs, web UI contributions, custom project tools, webhooks, event streams, local test harnesses, and marketplace/private-catalog distribution. Repo apps can add tabs, panels, actions, dashboards, docs tools, workflow editors, forms, diagrams, analytics, linters, governance panels, package/supply-chain panels, CSS/theme assets, and automation around native platform objects.

## Backlog

| Priority | Feature | User Value | Acceptance Criteria |
| --- | --- | --- | --- |
| P1 | Sandboxed Repo Apps | Custom nodes and vendors can extend repos safely | Repo apps run as signed WASM packages with manifests, resource budgets, app storage, host APIs, capability grants, and audit events |
| P1 | Repo App Identity | Apps are accountable service actors | Each app install binds to repo app identity, vendor/account identity, signing keys, capability grants, install owner, and audit events |
| P1 | Stable Core Extension API | Ecosystem developers can build against V1 confidently | Core APIs are stable for projects, project governance, repo appliances, rooms, task cards, VCS change graph, patch stacks, CI/CD, releases, native packages, advisories, SBOMs, provenance, marketplace installs, auth, webhooks, and event streams |
| P1 | Web UI Contributions | Repos can add custom project experiences | Apps can contribute repo/project tabs, panels, toolbar actions, task-card actions, room actions, CI/release views, admin views, and custom project tools |
| P1 | Elevated Full UI Control | Trusted custom nodes can deeply customize repo UI | Full UI control is allowed only for private/custom node apps or specially reviewed verified apps with explicit repo/node approval |
| P1 | Scoped Styling Assets | Apps can ship custom CSS and theme assets without global leakage | Ordinary apps receive scoped UI surfaces; elevated apps may receive broader CSS/theme authority through `FullUiControlGrant` |
| P1 | Policy-Gated Writes | Apps can automate without ambient authority | Apps read scoped data and propose or perform approved writes only through install grants, capability checks, and policy gates |
| P1 | Private Plus Verified Distribution | Extension distribution matches trust level | Custom nodes can install private repo apps; public/installable marketplace apps require vendor verification, listing review, permission disclosure, and trust-tier policy |
| P1 | Webhooks And Event Streams | External systems can integrate cleanly | Apps and external integrations can subscribe to project, room, task card, patch stack, CI, release, marketplace, and moderation events with signed delivery and retries |
| P1 | SDKs And Developer Tooling | Third-party builders can move fast | V1 provides a Rust reference SDK, generated schema clients where practical, CLI developer tooling, local app test harnesses, manifest validation, permission simulation, and compatibility checks |
| P1 | App Operations And Observability | Node operators can run apps safely | Operators can inspect app installs, resource use, failures, webhook delivery, updates, permissions, full-UI grants, and policy blocks from node ops surfaces |

## Platform Objects

V1 platform model additions:

- `RepoApp`: installable extension for a repo, project space, node, or private catalog.
- `RepoAppManifest`: signed manifest declaring identity, version, UI contributions, permissions, host APIs, event subscriptions, storage, resources, and update policy.
- `RepoAppPackage`: signed WASM package plus static assets, schemas, and metadata.
- `RepoAppVersion`: immutable version record with compatibility, review, signature, and rollout state.
- `RepoAppInstall`: scoped installation for project, repo appliance, org, node, room, environment, or private catalog.
- `RepoAppPermission`: declared permission to read data, receive events, call host APIs, render UI, store data, or request writes.
- `RepoAppCapabilityGrant`: approved capability issued by repo owner, node admin, enterprise root, or marketplace/private catalog policy.
- `RepoAppIdentity`, `ServiceIdentity`, `IdentityKey`, and `PolicyDecision`: identity and policy records for app installs, host API calls, writes, and webhook delivery.
- `RepoAppPolicy`: policy for install scope, allowed APIs, data access, UI scope, resource limits, updates, and writes.
- `RepoAppAuditEvent`: signed audit event for install, update, access, render, write, failure, permission change, full-UI grant, webhook delivery, and removal.
- `WasmAppModule`: sandboxed executable module for repo-app logic.
- `HostApiBinding`: versioned host API exposed to a repo app.
- `AppStorageNamespace`: scoped app storage with retention, export, backup, and deletion policy.
- `AppResourceBudget`: CPU, memory, storage, network, event, webhook, and execution limits for an app.
- `AppEventSubscription`: event subscription for project, governance, room, task card, patch stack, CI, release, marketplace, or moderation records.
- `WebhookEndpoint` and `WebhookDelivery`: signed outbound integration endpoint and delivery attempt.
- `UiContribution`: app-provided UI extension point.
- `UiControlScope`: scoped, elevated, or full UI control boundary.
- `RepoTabContribution`, `ProjectPanelContribution`, and `ActionContribution`: app-provided tab, panel, and action surfaces.
- `ThemeAsset` and `CssAsset`: scoped or elevated styling assets.
- `FullUiControlGrant`: explicit elevated approval for private/custom node apps or specially reviewed verified apps.
- `SdkPackage`: SDK package generated from protocol schemas or maintained as the Rust reference SDK.
- `ProtocolSchemaVersion`: versioned extension API and lexicon compatibility record.
- `ApiCompatibilityReport`: compatibility result for app package, SDK, host API, and platform version.
- `DeveloperToken`: scoped developer credential for app development, testing, publishing, and webhooks.
- `ExtensionTestHarness`: local runner for manifest validation, host API mocks, permission simulation, UI contribution tests, and event replay.

## Interfaces And API Surfaces

V1 P1 extension APIs should cover:

- Project and repo appliance metadata.
- Project charters, maintainer councils, governance proposals, decision records, sensitive action gates, succession, disputes, appeals, and public governance summaries.
- Project spaces, rooms, threads, pins, and room actions.
- Universal task cards and task-card actions.
- Native VCS change graph, patch stacks, stack reviews, checks, snapshots, and releases.
- CI/CD workflow runs, logs, artifacts, deployment records, and release provenance.
- Native packages, package versions, package artifacts, SBOMs, signatures, provenance, advisories, vulnerability findings, license reviews, and supply-chain gate results.
- Marketplace installs, entitlements, private catalog approval state, and listing metadata.
- Auth, identity, roles, capability grants, and policy-gated write requests.
- Repo app service identity, install owner, signing key state, and capability grant checks.
- Governance approval checks for writes that affect releases, packages, domains, bounties/funds, marketplace installs, moderation delegation, maintainer roles, or ownership transfer.
- Webhooks, event streams, delivery signatures, retries, and replay.
- UI contribution registration for tabs, panels, actions, admin views, CI/release views, CSS/theme assets, and elevated full-UI control.

Stable V1 core APIs must be versioned and compatibility-checked. Experimental APIs can exist, but repo apps that require V1-stable distribution cannot depend on experimental host APIs.

## Rust Architecture Additions

Add first-party Rust crates or modules for:

- WASM repo app runtime and host API boundary.
- Manifest parsing, signing, validation, and compatibility checks.
- Permission/capability enforcement and policy-gated write approval.
- Repo app service identity lifecycle, signing key verification, and install-owner checks.
- Governance capability checks and sensitive action gate integration.
- UI contribution registry and elevated full-UI control enforcement.
- Scoped CSS/theme asset loading.
- App storage, retention, backup, export, and deletion handling.
- Webhook and event stream delivery with retries, signatures, replay, and audit events.
- SDK generation, Rust reference SDK, CLI developer tools, and local extension test harness.
- Marketplace/private catalog app review, install grants, trust-tier rules, and update policy.
- Repo app health, resource accounting, failure reporting, and node-operator observability.

These crates must follow the stable Rust, no-polyglot, and no-default-unsafe policy. Third-party WASM repo apps are extension packages, not first-party production runtime code.

## Acceptance Tests

- Install a private repo app on a custom hosted node and verify it can add a repo tab, panel, action, custom CSS/theme asset, and project dashboard.
- Install a verified marketplace repo app and verify permission disclosure, review state, trust tier, install grant, update policy, and audit events.
- Verify every repo app install has a repo app identity, vendor/account binding, signing key, install owner, capability grants, and revocation behavior.
- Verify ordinary public apps cannot take full UI control, while elevated private or specially reviewed apps can after explicit approval.
- Run a sandboxed linter/check app against scoped repo content and verify it can create findings or proposed task cards only through policy-gated writes.
- Verify app permissions block undeclared access to rooms, private repo data, task cards, workflow runs, secrets, marketplace records, admin APIs, and node APIs.
- Test webhooks and event subscriptions for project events, room events, task cards, patch stacks, CI runs, releases, marketplace installs, and moderation events.
- Test governance webhooks and event subscriptions for proposals, decisions, sensitive action gates, succession, disputes, appeals, and public summaries.
- Validate SDK compatibility, manifest validation, local test harness behavior, app update rollback, resource-budget enforcement, and repo appliance outage mode.
- Confirm app installs, data access, writes, full UI grants, webhook deliveries, failures, and removals emit signed audit events and boundary ledger events where private or enterprise data is involved.

## Assumptions

- Scope is V1 P1, not V1 P0 launch-blocking core.
- Third-party repo apps run as sandboxed WASM, not native node plugins.
- First-party production runtime code remains stable Rust.
- Public extension APIs have a stable core by V1.
- Distribution is private/custom-node apps plus verified public marketplace apps.
- Full UI control is elevated-only; scoped UI surfaces are the default.
- Repo app writes are policy-gated, not ambient.
- Repo app writes that touch governed sensitive actions require valid governance approval when project policy requires it.
