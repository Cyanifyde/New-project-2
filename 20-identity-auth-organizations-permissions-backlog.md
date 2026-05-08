# V1 Identity, Auth, Organizations, And Permissions Backlog

## Summary
Add a V1 P0 identity layer that every other backlog depends on: portable public identity, passkeys-first authentication, org/project membership, actor signing keys, capability-based authorization, CLI/device auth, enterprise SSO linking, and auditability.

Defaults:

- Public identity uses AT-style portable handles and stable IDs with optional verified links and pseudonymous participation.
- Authentication is passkeys-first, with account recovery, device/session management, CLI auth, enterprise SSO, and step-up auth for sensitive actions.
- Permissions use a capability policy model that combines roles, attributes, signed grants, object-scoped policy, expiry, delegation, and explicit denial reasons.

## Prioritized Backlog
| Priority | Feature | User Value | Acceptance Criteria |
| --- | --- | --- | --- |
| P0 | Portable Public Identity | Users can move across nodes without losing identity | Users have handle, stable ID, signing keys, profile, optional verified links, and federation records |
| P0 | Passkeys-First Auth | Login is secure without password-first design | Web supports passkeys, recovery flows, session/device management, step-up auth, and audit events |
| P0 | CLI And Device Auth | Native CLI can authenticate safely | CLI supports device authorization, scoped tokens, key binding, expiry, revocation, and node switching |
| P0 | Actor Signing Keys | Platform actions are attributable | Users, orgs, agents, repo apps, runners, and nodes sign actions with scoped keys and rotation/revocation |
| P0 | Organizations And Teams | Projects can assign authority cleanly | Orgs support members, teams, roles, project membership, invitations, ownership, and audit logs |
| P0 | Capability Policy Engine | Permissions work for humans and tools | Roles, attributes, capability grants, object policy, expiry, delegation, and denial reasons exist |
| P0 | Project Membership And Roles | Project access is explicit | Maintainer, contributor, moderator, auditor, bot, agent, app, runner, and guest roles map to capability grants |
| P0 | Service Identities | Non-human actors are first-class | Agents, bots, repo apps, runners, node controllers, and marketplace tools have scoped identities and install ownership |
| P0 | Enterprise SSO Bridge | Public and enterprise identity can coexist | OIDC/SAML identities, SCIM lifecycle, enterprise groups, and optional public identity linking are supported |
| P0 | Identity Boundary Ledger Hooks | Enterprise identity actions are provable | Login, key use, token issue, SSO, SCIM, grant, revocation, and cross-boundary access emit audit/boundary events |
| P0 | Account Recovery And Lockout | Users can recover without weakening security | Recovery codes, trusted devices, admin recovery, lost-key handling, lockout, and suspicious-session handling exist |
| P0 | Federation Identity Records | Nodes can verify remote actors | Public handles, DID-style IDs, keys, profile metadata, org/project authority, and revocation records federate |
| P1 | Verified Identity Links | Trust cards can show external proof | Users/orgs can verify domains, package namespaces, social/professional links, and marketplace vendor identity |
| P1 | Identity Security Notifications | Users and admins notice sensitive identity events | New device, recovery, suspicious session, key rotation/revocation, token issue/revocation, SSO/SCIM lifecycle, and grant changes create in-app notifications |
| P1 | Device Trust Policy | Enterprises can restrict risky access | Policies can require managed devices, fresh auth, trusted network, or hardware-backed credentials |
| P1 | Delegated Admin Workflows | Large orgs can operate safely | Delegated admins, scoped admin grants, approval workflow, expiry, and audit trails exist |

## Interfaces And Types
Add platform objects:

- `Account`, `PublicIdentity`, `IdentityHandle`, `IdentityKey`, `VerifiedLink`, `Session`, `Device`, `RecoveryMethod`, and `AuthAuditEvent`.
- `Organization`, `Team`, `Membership`, `Invitation`, `ProjectMembership`, `Role`, `CapabilityGrant`, `PolicyDecision`, and `PermissionAuditEvent`.
- `ServiceIdentity`, `AgentIdentity`, `RepoAppIdentity`, `RunnerIdentity`, `NodeIdentity`, `CliToken`, `DeviceAuthorization`, and `TokenRevocation`.
- `EnterpriseIdentityLink`, `SsoProvider`, `ScimUser`, `ScimGroup`, `EnterpriseGroupMapping`, and `IdentityBoundaryEvent`.
- `NotificationSource`, `NotificationPointer`, `AttentionRoute`, `NotificationAction`, and `NotificationAuditEvent` for sensitive identity, auth, token, key, grant, SSO, and SCIM notifications.

Extend federation lexicons for:

- Public identity handles, stable IDs, profile records, public keys, verified links, key rotation, and key revocation.
- Organization, team, project membership, role summary, capability grant summary, and public authority records where visibility allows.
- Service identity records for agents, bots, repo apps, runners, node controllers, marketplace tools, and install ownership.
- CLI/device auth metadata, token revocation metadata, and auth/session audit references where safe to federate.
- Public-safe identity notification pointers for security events, key changes, token revocation, and grant changes where visibility allows.
- Enterprise identity link and SSO/SCIM metadata only inside authorized enterprise roots, private meshes, or customer-approved evidence exports.

Private enterprise identity records, private memberships, private groups, private auth events, device details, recovery methods, and token material do not federate publicly.

## Rust Architecture Additions
Add stable-Rust modules for:

- Passkey registration, authentication, recovery, step-up auth, session/device management, lockout, and auth audit events.
- Public identity handle resolution, stable ID records, profile metadata, verified links, signing key rotation, and revocation.
- CLI device authorization, scoped token issuing, token binding, expiry, revocation, and node switching.
- Organization, team, invitation, membership, project membership, role, and ownership workflows.
- Capability policy evaluation with roles, attributes, object policy, signed grants, expiry, delegation, denial reasons, and audit events.
- Service identity lifecycle for agents, bots, repo apps, runners, node controllers, marketplace listings, and capacity offers.
- Enterprise SSO/OIDC/SAML, SCIM lifecycle, enterprise group mapping, public/private identity linking, and root-governed identity policy.
- Identity federation validation, boundary ledger integration, and enterprise data map indexing.
- Identity notification source adapters, attention routing for account owners/org admins/enterprise admins, redacted security summaries, and notification audit events.

Identity and permission checks must be callable by VCS signing, governance, repo appliances, CI/CD runners, agents, repo apps, marketplace installs, moderation, discovery, node ops, enterprise policy, and federation services.

## Acceptance Tests
- Create a public identity, rotate signing keys, revoke an old key, and verify old signatures remain auditable but new actions fail with revoked keys.
- Register passkeys, recover an account, revoke a device, and verify suspicious sessions are blocked or require step-up auth.
- Authenticate CLI through device flow, issue scoped token, switch nodes, expire token, and verify access fails closed.
- Create orgs, teams, project roles, capability grants, delegated grants, and denial cases.
- Install an agent, repo app, and runner; verify each uses service identity and cannot exceed granted capabilities.
- Link enterprise SSO/SCIM identity to a public identity without merging private activity into public profile.
- Trigger new-device, recovery, suspicious-session, key rotation/revocation, token issue/revocation, SSO/SCIM lifecycle, and grant-change notifications; verify routing and redaction for account owners, org admins, and enterprise admins.
- Federate identity records across nodes and verify remote actor signatures, profile updates, key revocation, and handle changes.
- Verify all identity, auth, grant, token, SSO, SCIM, and enterprise boundary events emit signed audit records.

## Assumptions
- Identity/auth is V1 P0 because VCS signatures, federation, governance, CI/CD, marketplace, moderation, and enterprise controls depend on it.
- Passwords are not the preferred default; passkeys plus recovery are the primary public auth path.
- Pseudonymous public participation is allowed; real-name verification is optional and mostly tied to marketplace/vendor trust.
- Enterprise identity remains root-governed and does not automatically expose private activity to public profiles.
- Capability policy is the core authorization model; plain role checks are only a convenience layer over capability decisions.
