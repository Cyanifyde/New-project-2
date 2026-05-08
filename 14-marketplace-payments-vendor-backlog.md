# V1 Vendor Marketplace, Payments, And Escrow Backlog

## Summary

The V1 marketplace is vendor-first and supports all seller categories from launch: repo-aware agents, social bots, repo apps, native package/supply-chain tools, workflow runners, node operators, trust-tiered capacity sellers, paid project communities, and paid work/bounty participants.

V1 uses fiat-only payment rails through established payment providers. Public marketplace transactions use platform-managed escrow, while enterprise/private deployments can use approved local payment providers or disable money flows. Listings are open with trust tiers, but paid or installable public listings require vendor verification before publication.

Project governance can sit above marketplace commerce. A project charter may require maintainer-council approval before marketplace installs, paid community changes, bounty/fund use, repo app full-UI grants, node-operator use, or payout exceptions execute.

## Backlog

| Priority | Feature | User Value | Acceptance Criteria |
| --- | --- | --- | --- |
| P0 | Vendor Accounts And Verification | Sellers can join safely | Vendors create profiles, submit identity/business/security info, and pass verification before paid or installable public listings go live |
| P0 | Marketplace Actor Identity | Buyers and sellers can trust installable tools | Vendors, listings, agents, bots, repo apps, runners, node operators, and capacity offers bind to verified accounts or service identities with signing keys |
| P0 | Listing Lifecycle | Vendors can sell all marketplace categories | Listings support agents, bots, repo apps, native package/supply-chain tools, runners, node operators, capacity offers, paid communities, bounties/paid work, versions, permissions, pricing, trust tier, and review state |
| P0 | Hybrid Escrow | Money flow is safe across public and private markets | Public marketplace supports fiat escrow, capture, release, refund, dispute, payout hold, and audit events; private nodes can use approved local providers or disable commerce |
| P0 | Pricing And Plans | Vendors can monetize predictably | Listings support free, one-time, subscription, usage-based, bounty escrow, runner minutes, capacity usage, node hosting, and paid community tiers |
| P0 | Entitlements And Installs | Buyers get what they paid for | Purchases create scoped entitlements for projects, orgs, rooms, environments, runners, agents, bots, or private catalogs |
| P0 | Usage Metering | Usage-based vendors can be paid | Runner minutes, CPU/GPU/storage capacity, agent calls, bot usage, node hosting, artifact/cache usage, and paid community access emit signed usage records |
| P0 | Payouts And Tax Profiles | Vendors can receive money legally | Vendors configure payout accounts, tax profiles, payout schedules, invoices/statements, minimum payout thresholds, and payout status |
| P0 | Trust Tiers And Risk Limits | Open listings do not mean unsafe access | Marketplace trust tier controls install limits, workload classes, payout timing, enterprise visibility, private catalog eligibility, and review requirements |
| P0 | Trust-Aware Marketplace Discovery | Buyers can find safe ecosystem tools | Agents, bots, repo apps, native package/supply-chain tools, runners, node operators, capacity offers, paid communities, bounties, and paid work are searchable by category, trust tier, verification, permissions, UI scope, price model, region, workload class, supply-chain evidence, and private catalog eligibility |
| P1 | Repo App Review And Installs | Extensions can be sold without unsafe ambient access | Repo app listings include signed manifest/package, WASM sandbox metadata, host APIs, UI contributions, full-UI request, resource budget, event subscriptions, compatibility report, and policy-gated write behavior |
| P1 | Supply-Chain Install Gates | Buyers do not install unverifiable tools | Supply-chain-sensitive listings fail closed when required signatures, SBOMs, provenance, advisories, vulnerability findings, license policy, package custody, or gate results are missing or failing |
| P0 | Disputes, Refunds, And Holds | Bad transactions can be resolved | Buyers, maintainers, vendors, and marketplace operators can open disputes; funds can be held, refunded, released, or partially paid with signed decision records |
| P0 | Private Catalog Commerce | Enterprises can buy safely | Enterprise admins approve listings, plans, vendors, payment providers, data access, runner use, and commerce policy before private use |
| P1 | Governance-Aware Installs And Funds | Project money and tool access follow project authority | Marketplace installs, bounty/fund actions, paid community changes, repo app full-UI grants, and payout exceptions can require project governance approval before entitlements or payouts execute |
| P0 | Vendor Statements And Analytics | Vendors understand revenue | Vendor dashboard shows installs, usage, gross volume, fees, refunds, disputes, payout status, trust tier, incidents, reviews, and private catalog approvals |
| P1 | Marketplace Attention Routing | Marketplace work reaches the right buyer, vendor, maintainer, or admin | Installs, entitlement changes, usage anomalies, invoices, payout holds, disputes, refunds, listing reviews, suspensions, trust-tier changes, and private catalog approvals create in-app notifications |
| P1 | Marketplace Webhooks And API | Vendors can integrate operations | Vendors receive events for install, uninstall, entitlement, usage, invoice, payout, dispute, review, suspension, and trust-tier changes |
| P1 | Certification Programs | High-trust vendors can stand out | Verified agent, bot, runner, node operator, and capacity-provider programs attach security review, attestation, SLA, and enterprise-readiness badges |
| P1 | Promotions And Bundles | Marketplace can grow demand | Vendors can offer bundles, trials, coupons, launch promotions, sponsored placement, and project/community packages with clear labeling |

## Platform Objects

V1 platform model additions:

- `VendorAccount`: seller identity, profile, ownership, contact, support, and marketplace status.
- `PublicIdentity`, `ServiceIdentity`, `AgentIdentity`, `RepoAppIdentity`, `RunnerIdentity`, `NodeIdentity`, `IdentityKey`, and `CapabilityGrant`: identity and authorization records for vendors, listings, installs, and marketplace tools.
- `VendorVerification`: identity, business, security, payout, and tax verification record required before paid or installable public listings publish.
- `VendorTrustTier`: trust status such as unverified draft, verified, security-reviewed, enterprise-approved, or private-catalog-approved.
- `MarketplaceListing`: sellable marketplace object for agents, bots, repo apps, native package/supply-chain tools, runners, node operators, capacity offers, paid communities, bounties, and paid work.
- `ListingVersion`: versioned listing package, permission manifest, pricing, compatibility, and review state.
- `ListingReview`: marketplace review for correctness, safety, permissions, policy, security, and trust tier.
- `MarketplacePlan`: purchasable plan for free, one-time, subscription, usage-based, bounty escrow, runner minutes, capacity usage, node hosting, or paid community access.
- `Price`: fiat price, currency, billing interval, usage unit, tax behavior, and provider mapping.
- `Order`: purchase or funding transaction linking buyer, listing, plan, escrow, entitlement, and audit trail.
- `EscrowHold`: held funds for bounty, paid work, dispute, refund, marketplace risk, or payout timing.
- `PaymentProvider`: approved fiat payment processor configuration for official public marketplace or private/customer node commerce.
- `PaymentIntent`: provider-backed authorization/capture object.
- `Refund`: full or partial refund record linked to order, escrow, dispute, and provider settlement.
- `DisputeCase`: payment or delivery dispute involving buyer, maintainer, vendor, marketplace operator, or enterprise admin.
- `PayoutAccount`: vendor payout destination and provider status.
- `Payout`: payout batch, amount, status, fees, holds, reversals, and provider references.
- `TaxProfile`: vendor tax identity, forms, withholding, region, and reporting status.
- `Invoice`: buyer invoice or receipt for order, subscription, usage, tax, and provider settlement.
- `VendorStatement`: vendor-facing revenue statement for gross volume, fees, refunds, disputes, holds, payouts, and revenue share.
- `Entitlement`: right to use a listing or paid community scope.
- `InstallGrant`: permissioned install tied to entitlement, project, org, room, environment, runner, agent, bot, or private catalog.
- `UsageMeter`: meter definition for runner minutes, capacity, agent calls, bot actions, node hosting, artifacts, cache, or paid community access.
- `UsageRecord`: signed usage event that drives invoices, vendor statements, payout, and audit.
- `RevenueShare`: marketplace fee and split rule for listing, plan, vendor, partner, or node operator.
- `PrivateCatalogCommercePolicy`: enterprise policy for allowed vendors, listings, plans, payment providers, tax handling, invoices, and commerce disablement.
- `MarketplaceWebhookEvent`: vendor event for install, uninstall, entitlement, usage, invoice, payout, dispute, refund, review, suspension, or trust-tier change.
- `MarketplaceAuditEvent`: signed audit event for listing, order, escrow, payment, entitlement, usage, payout, tax, dispute, safety, or catalog-commerce activity.
- `NotificationSource`, `NotificationPointer`, `AttentionRoute`, `NotificationAction`, and `NotificationAuditEvent`: derived records for marketplace installs, disputes, payout holds, refunds, listing reviews, suspensions, trust-tier changes, and private catalog approvals.
- `SearchDocument`, `RankingSignal`, `TrustRankSignal`, `DiscoveryFilter`, `VisibilityFilter`, `DiscoveryAuditEvent`, and `IndexDeletionRecord`: discovery objects used for marketplace search, ranking, filtering, deletion, and safety propagation.
- `RepoAppManifest`, `RepoAppPackage`, `RepoAppVersion`, `RepoAppInstall`, `RepoAppPermission`, `RepoAppCapabilityGrant`, `RepoAppPolicy`, `FullUiControlGrant`, `ApiCompatibilityReport`, and `RepoAppAuditEvent`: repo app extension objects used by verified marketplace and private catalog installs.
- `SupplyChainGate`, `PolicyGateResult`, `SbomDocument`, `ArtifactSignature`, `ReleaseProvenance`, `VulnerabilityFinding`, `SecurityException`, `LicensePolicy`, and `ComplianceReview`: supply-chain objects used for install, private catalog, package-helper, and marketplace safety decisions.
- `MarketplaceInstallDecision`, `BountyFundDecision`, `GovernanceApproval`, and `SensitiveActionGate`: project governance objects used when a project requires approval for installs, funds, paid community changes, full-UI grants, or payout exceptions.

## Commerce Model

V1 behavior:

- Public marketplace commerce uses official platform-managed fiat escrow and payout flows through established payment providers.
- Private and customer-operated nodes can use approved local fiat payment providers or disable commerce entirely.
- V1 does not support crypto, stablecoins, or custom custody.
- Paid or installable public listings cannot publish until the vendor has passed required verification.
- Paid or installable listings must bind the vendor account, listing version, package/signature metadata, service identity, signing keys, and requested capability grants.
- Open listings can exist as drafts or non-installable/unpaid public profiles while verification is pending.
- Trust tiers control listing visibility, install scope, workload classes, payout timing, enterprise visibility, private catalog eligibility, and review requirements.
- Marketplace discovery ranks and filters listings by category, trust tier, verification, permissions, UI scope, full-UI request, price model, region, workload class, supply-chain evidence, private catalog eligibility, incident history, dispute rate, reviews, usage signals, and safety state.
- Repo app installs require valid package signatures, manifest review, compatibility checks, permission disclosure, install grant, and full-UI approval where applicable.
- Purchases create scoped `Entitlement` and `InstallGrant` records; installs must fail closed if entitlement, plan, trust tier, private catalog, or payment state is invalid.
- Installs and fund actions must also fail closed when a project charter requires governance approval and no valid `GovernanceApproval` exists.
- Supply-chain-sensitive installs must fail closed if required SBOMs, signatures, provenance, advisories, vulnerability findings, license policy, package custody, private catalog approval, or `PolicyGateResult` records are invalid.
- Usage-based products must emit signed `UsageRecord` events before billing or vendor payout.
- Disputes can hold escrow, pause payout, suspend installs, refund buyers, partially release funds, or trigger marketplace safety action.
- Marketplace events route in-app notifications to buyers, vendors, maintainers, marketplace operators, and enterprise admins through metadata-minimal pointers. Webhooks remain vendor/system integrations, not user notification delivery.
- Vendor statements and buyer invoices must reconcile orders, usage, platform fees, taxes, refunds, disputes, holds, and payouts.

## Rust Architecture Additions

Add first-party Rust crates or modules for:

- Vendor account and verification workflow.
- Marketplace actor identity, service identity, signing key, and capability grant validation.
- Listing lifecycle, versioning, review, permission manifests, and trust-tier policy.
- Repo app manifest/package review, WASM sandbox metadata validation, full-UI grant review, API compatibility checks, and private catalog install policy.
- Supply-chain install gates, SBOM/signature/provenance verification, vulnerability finding checks, license policy checks, and package custody validation for marketplace and private catalog installs.
- Fiat payment-provider adapters.
- Escrow holds, capture, release, refunds, payout holds, and dispute settlement.
- Orders, entitlements, install grants, repo app installs, and private catalog commerce gates.
- Governance-aware install and bounty/fund gates.
- Pricing, plans, subscriptions, invoices, tax profiles, vendor statements, and revenue share.
- Usage meters and signed usage records for runners, capacity, agents, bots, node hosting, artifacts, cache, and paid community access.
- Marketplace discovery indexing, trust/work ranking, private catalog visibility filters, and index deletion/moderation propagation.
- Payout accounts, payout scheduling, payout status, and provider reconciliation.
- Vendor dashboards, analytics, and marketplace webhook delivery.
- Marketplace notification source adapters, attention routes, action links, private catalog notification policy, and digest integration.
- Marketplace audit events and boundary ledger integration for enterprise/private commerce.

These crates must follow the stable Rust, no-polyglot, and no-default-unsafe policy.

## Acceptance Tests

- Verify a vendor can create an account, submit verification, and publish paid listings only after approval.
- Verify paid/installable listings bind to vendor identity, service identity, signing keys, requested capability grants, and revocation state before publication.
- Create listings for agents, bots, repo apps, runners, node operators, capacity offers, paid communities, and bounties with pricing, versions, permissions, trust tier, and review state.
- Create listings for native package/supply-chain tools with SBOM, signature, provenance, advisory, vulnerability, license, package custody, and private catalog disclosure.
- Run public fiat escrow flow: authorize, capture, hold, release, refund, dispute, payout, and statement generation.
- Run private enterprise catalog purchase with an approved local payment provider, then block the same purchase when commerce is disabled.
- Meter runner minutes, capacity usage, agent calls, bot usage, node hosting, artifact/cache usage, and paid community access; verify invoices, entitlements, statements, and payouts.
- Enforce trust-tier limits for risky installs, enterprise visibility, private catalog eligibility, payout timing, and workload classes.
- Require project governance approval for a marketplace install, bounty/fund action, paid community change, full-UI grant, and payout exception when charter policy requires it.
- Search marketplace listings by category, trust tier, verification, permissions, UI scope, price model, region, workload class, and private catalog eligibility; verify suspended or blocked listings are filtered or demoted.
- Enforce supply-chain install gates for package/supply-chain tools, repo apps, agents, bots, runners, node operators, and capacity offers when policy requires signatures, SBOMs, provenance, advisories, vulnerability status, license status, and package custody proof.
- Install a verified repo app listing and verify manifest/package signatures, UI contribution review, full-UI grant rules, API compatibility report, install grant, and signed app audit events.
- Open disputes for bounty completion, runner failure, agent misuse, capacity outage, and paid community access; verify holds, refunds, partial releases, signed decisions, and appeal/safety linkage.
- Trigger install, entitlement, usage anomaly, invoice, payout hold, dispute, refund, listing review, suspension, trust-tier, and private catalog approval events; verify in-app notifications route to the correct buyer, vendor, maintainer, operator, or enterprise admin.
- Verify marketplace safety actions can suspend listings, installs, payouts, vendor visibility, and capacity offers while preserving appeal records.
- Emit webhook events for install, uninstall, entitlement, usage, invoice, payout, dispute, refund, review, suspension, and trust-tier changes.

## Assumptions

- Fiat-only payment rails are V1 scope; crypto, stablecoins, and custom custody are out of scope.
- Public marketplace transactions use platform-managed escrow and payout workflows.
- Private/customer nodes can use approved local payment providers or disable money flows.
- Listings are open with tiers, but paid or installable public listings require verification before publication.
- Marketplace money flows are launch-critical, but broad app-store parity is not V1 scope.
