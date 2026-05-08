# V1 Inbox, Notifications, And Attention Routing Backlog

## Summary
Add a V1 P1 notification layer so users, maintainers, vendors, operators, and enterprise admins can track actionable work without living in every room, project feed, dashboard, or moderation queue.

The default surface is a unified in-app inbox. V1 P1 does not include email, mobile push, SMS, or desktop notifications. Those can be added later through policy-controlled delivery channels, but V1 keeps the surface inside the authenticated product.

Privacy default: notifications are metadata-minimal. Cross-node and official-service notification records carry signed pointers, event type, urgency, visibility metadata, source endpoint hints, and redacted summaries. Clients fetch details directly from the authorized repo appliance, node, hosted tenant, or private enterprise app view.

## Prioritized Backlog

| Priority | Feature | User Value | Acceptance Criteria |
| --- | --- | --- | --- |
| P1 | Unified Inbox | Users can track work across the network | In-app inbox aggregates project, room, docs, VCS, review, CI/CD, governance, marketplace, moderation, identity, and enterprise events |
| P1 | Notification Preferences | Users can control noise | Users can mute, watch, subscribe, filter by project/event type, set priority, and pause notifications |
| P1 | Actionable Notifications | Important items become work, not noise | Review requests, mentions, CI failures, deploy approvals, governance gates, bounty events, moderation cases, and marketplace disputes include action links |
| P1 | Project And Org Inbox Views | Maintainers and admins can triage shared work | Projects/orgs expose role-filtered inboxes for maintainers, moderators, vendors, node operators, and enterprise admins |
| P1 | Metadata-Minimal Federation | Notifications do not leak private payloads | Federated notifications contain signed pointers, visibility, urgency, redacted summary, and source endpoint hints only |
| P1 | Repo-Appliance Detail Fetch | Clients get details from the right authority | Opening a notification resolves signed endpoint hints and fetches details directly from authorized repo appliances/nodes |
| P1 | Notification Audit Events | Delivery and reads are accountable | Notification create, route, read, dismiss, mute, escalation, and delivery-failure events are signed and queryable |
| P1 | Attention Routing Rules | Important events reach the right role | Routing supports actor, project role, team, maintainer council, moderator, vendor, node operator, and enterprise admin targets |
| P1 | Digest And Summary Views | Users can catch up quickly | Inbox can group low-priority events by project, room, task card, patch stack, CI run, marketplace listing, or governance proposal |
| P1 | Abuse And Safety Controls | Notifications cannot become spam | Rate limits, blocklists, trust labels, moderation state, muted actors/projects, and defederation records affect delivery |
| P1 | Enterprise Notification Policy | Private notifications obey customer control | Enterprises can restrict notification detail, retention, audit export, admin visibility, and private app-view routing |

## Interfaces And Types

Add platform objects:

- `Notification`, `NotificationThread`, `InboxView`, `NotificationPreference`, `WatchRule`, `MuteRule`, `AttentionRoute`, and `NotificationDelivery`.
- `NotificationSource`, `NotificationPointer`, `NotificationAction`, `NotificationPriority`, `NotificationDigest`, and `NotificationAuditEvent`.
- `ProjectInbox`, `OrgInbox`, `EnterpriseInboxPolicy`, `NotificationVisibility`, and `NotificationRetentionPolicy`.

Extend federation lexicons for:

- Public notification pointers, redacted summaries, read/dismiss state, digest metadata, source endpoint hints, and deletion/tombstone records.
- Private notification records only inside customer nodes, private meshes, hosted private tenants, or authorized enterprise app views.
- Notification routing references for rooms, docs publish/review events, task cards, patch stacks, CI/CD runs, governance decisions, marketplace events, moderation cases, identity events, and node ops incidents.

Add stable-Rust modules for:

- Notification source adapters for rooms, docs publishing/review, task cards, VCS reviews, CI/CD, governance, marketplace, moderation, identity, enterprise, and node ops events.
- Visibility enforcement before notification creation, routing, indexing, digesting, read-state sync, or detail fetch.
- Inbox aggregation, preferences, mute/watch rules, priority scoring, digest grouping, and project/org inbox views.
- Metadata-minimal federation, signed notification pointers, endpoint hint resolution, tombstone propagation, and repo-appliance detail fetch.
- Abuse controls, rate limiting, trust label filtering, blocklist/allowlist enforcement, notification audit events, and enterprise retention policy.

## Implementation Rules

- V1 P1 delivery is in-app only. Email, push, SMS, desktop notifications, and webhook delivery are future expansion.
- Notification records are derived state. Canonical source objects remain the business truth.
- Notification source records point to canonical objects such as room events, docs publish requests, docs reviews, task cards, patch stacks, workflow runs, governance gates, marketplace disputes, moderation cases, identity events, and node incidents.
- Visibility must be enforced before notification creation, routing, indexing, digesting, read-state sync, or detail fetch.
- Cross-node and official-service notification payloads must not embed private repo, room, task, CI, enterprise, or marketplace payloads.
- Opening a notification must resolve the signed source endpoint hint and fetch details from the authorized repo appliance, node, hosted tenant, private mesh, or enterprise app view.
- Preferences must integrate with project follows, room mentions, docs publish requests, docs reviews, task assignments, review requests, CI/CD approvals, governance gates, moderation cases, marketplace disputes, and node incidents.

## Test Plan

- Create notifications for mentions, room replies, docs publish requests, docs review requests, docs comments, stale docs, broken links, task assignments, review requests, accepted patch stacks, CI failures, deploy approvals, governance approvals, bounty events, marketplace installs/disputes, moderation cases, identity/security events, and node incidents.
- Verify unified inbox filtering, project/org inbox views, read/dismiss state, mute rules, watch rules, priority, and digests.
- Federate notification pointers across three nodes and verify private content is not embedded in public or official records.
- Open a notification and verify the client fetches details directly from the authorized repo appliance or private node.
- Change visibility, delete source content, mute an actor, block a node, or defederate a project and verify notification records update or disappear.
- Verify enterprise inbox policy controls retention, admin visibility, audit export, and private app-view routing.
- Trigger spam/abuse patterns and verify rate limits, trust labels, blocklists, and moderation state suppress or demote delivery.

## Assumptions

- This is V1 P1, not V1 P0 launch-blocking core.
- V1 P1 delivery is in-app only.
- The inbox is unified by default, with project/org scoped views for maintainers and admins.
- Notifications are metadata-minimal and pointer-based across federation.
- Private notification details stay under repo appliance, node, hosted tenant, or enterprise-root custody.
- Notification records are derived state; source objects remain authoritative.
