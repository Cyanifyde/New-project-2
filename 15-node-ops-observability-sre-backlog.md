# V1 Node Ops, Observability, And SRE Backlog

## Summary

The V1 node ops layer is for operators running official, community, marketplace, and enterprise nodes. It makes the repo-appliance model operationally credible by covering node controller operations, repo appliance health, governance record health, repo app operations, package/artifact custody health, resource pressure, telemetry, incidents, updates, backups, restores, capacity planning, autoscaling, status pages, SLOs, chaos drills, and SRE automation.

V1 includes a full SRE suite, but remediation is policy-gated. Low-risk actions can run automatically only when pre-approved by node or enterprise policy. High-risk actions such as migration, deletion, key operations, federation changes, and customer-boundary changes require explicit approval. Detailed telemetry is operator-choice: local-only, official aggregation, or approved third-party sink.

## Backlog

| Priority | Feature | User Value | Acceptance Criteria |
| --- | --- | --- | --- |
| P0 | Node Operator Console | Operators can run nodes confidently | Console shows fleet, controllers, repo appliances, domains, relays, runners, capacity, incidents, alerts, backups, updates, and degraded features |
| P0 | Operator Identity And Access | Node operations are accountable | Console and controller actions verify operator identity, session, device, service identity, capability grant, step-up auth, and audit events |
| P0 | Repo Appliance Health | One-process-per-repo is observable | Each appliance reports lifecycle, process, resource, routing, federation, storage, queue, room, governance, VCS, CI/CD, package/artifact custody, and outage-mode health |
| P0 | Metrics, Logs, And Traces | Operators can debug failures | Metrics, structured logs, and traces are queryable by node, repo appliance, route, workflow, runner, relay, marketplace capacity, and incident |
| P0 | Telemetry Policy | Operators control observability data flow | Nodes can choose local-only, official aggregation, or approved third-party sinks; private payloads are redacted and policy-checked |
| P0 | Alerts And Incidents | Failures become tracked work | Alert rules create incidents linked to affected appliances, endpoints, relays, runners, rooms, workflows, status pages, and task cards |
| P0 | Policy-Gated Runbooks | Recovery is fast but controlled | Restart, drain, throttle, backup retry, cache cleanup, and runner reschedule can run under policy; migration, deletion, key, and federation actions require approval |
| P0 | Updates And Rollouts | Nodes stay current safely | Controller supports update channels, staged rollouts, canaries, compatibility checks, rollback, air-gapped bundles, and signed update audit events |
| P0 | Backup And Restore | Operators can recover data | Backups cover repo graph, blobs, rooms, tasks, CI/CD records, package records, marketplace records, audit logs, keys metadata, and appliance config; restore is testable |
| P0 | Capacity And Resource Pressure | Nodes avoid overload | Operators see CPU, GPU, RAM, storage, bandwidth, process, job, runner, relay, and queue pressure with quota enforcement and forecasting |
| P0 | Autoscaling And Placement | Large fleets can grow | Controller can place repo appliances, runners, relays, cache, and marketplace workloads using resource budgets, trust tier, region, policy, and cost |
| P0 | Status And Outage Mode | Users understand degraded service | Status pages and CLI/web indicators show local, peer-direct, official-cloud, relay, marketplace, and private-mesh dependency state |
| P1 | Repo App Operations | Operators can run extensions without blind spots | Console shows repo app installs, versions, resource use, failures, webhook delivery, update state, permissions, full-UI grants, and policy blocks |
| P1 | Governance Health | Operators can see authority state without reading private content | Console reports governance object availability, sensitive gate failures, decision-record integrity, succession alerts, and private/enterprise visibility errors |
| P1 | Ops Attention Routing | Operators see actionable incidents without watching every console | Alerts, incidents, remediation approvals, update failures, backup failures, quota pressure, degraded dependencies, and SLO burns create in-app notifications |
| P1 | SLOs And Error Budgets | Operators can manage reliability | Define SLOs for repo availability, routing, sync, rooms, CI queues, runners, relays, backups, restore, and marketplace capacity |
| P1 | Chaos And Recovery Drills | Reliability claims are tested | Operators can run controlled failure drills for controller restart, appliance crash, relay loss, runner outage, storage pressure, and official-cloud outage |
| P1 | Fleet Optimization | Operators can reduce cost and waste | Capacity planner recommends appliance moves, quota changes, runner scaling, cache placement, storage cleanup, and marketplace capacity use |

## Platform Objects

V1 platform model additions:

- `NodeFleet`: operator-managed set of node controllers, repo appliances, relays, runners, storage, capacity, and regions.
- `NodeOperatorProfile`: operator identity, trust tier, support contact, regions, status policy, and marketplace/operator metadata.
- `NodeIdentity`, `ServiceIdentity`, `Session`, `Device`, `CapabilityGrant`, and `PolicyDecision`: identity and authorization records for node operators, controllers, runbooks, and high-risk remediation.
- `NodeControllerStatus`: controller version, health, update state, queue state, resource state, policy state, and connectivity.
- `RepoApplianceHealth`: repo appliance lifecycle, process, resource, routing, federation, storage, queue, room, VCS, CI/CD, and outage-mode status.
- `PackageCustodyHealth`: package artifact, release artifact, container image, SBOM, signature, provenance, advisory, retention, yanked state, and package boundary health for a repo appliance.
- `GovernanceHealth`: charter, maintainer council, proposal, decision record, sensitive action gate, succession, ownership transfer, dispute, appeal, public summary, and enterprise visibility health for a repo appliance.
- `ResourceSample`: point-in-time CPU, GPU, RAM, storage, bandwidth, process, job, queue, runner, relay, and cache measurement.
- `TelemetryPolicy`: operator policy for local-only telemetry, official aggregation, or approved third-party sinks.
- `TelemetrySink`: configured destination for metrics, logs, traces, incidents, and status events.
- `MetricSeries`: time-series metric scoped by node, appliance, route, workflow, runner, relay, capacity, or incident.
- `LogStream`: structured log stream with visibility, retention, redaction, and custody policy.
- `TraceSpan`: distributed trace span for routes, federation, workflows, runner jobs, relays, marketplace capacity, and operator actions.
- `AlertRule`: threshold, anomaly, SLO, policy, resource, or dependency rule that creates alert events.
- `AlertEvent`: triggered alert with severity, affected objects, policy, status, and incident linkage.
- `Incident`: operator-owned reliability case linked to alerts, appliances, endpoints, relays, runners, workflows, status pages, and task cards.
- `Runbook`: documented or automated operational procedure.
- `RemediationAction`: proposed or executed restart, drain, throttle, backup retry, cache cleanup, runner reschedule, migration, deletion, key, or federation action.
- `AutomationPolicy`: node or enterprise policy defining which runbook actions may execute automatically.
- `UpdateChannel`: signed software update channel for controller, repo appliance, runner, relay, and CLI/web components.
- `RolloutPlan`: staged rollout, canary, compatibility check, rollback, and air-gapped update plan.
- `BackupPlan`: schedule, scope, retention, encryption, custody, and verification policy.
- `BackupSnapshot`: backup instance for repo graph, blobs, rooms, tasks, CI/CD records, package records, marketplace records, audit logs, key metadata, and appliance config.
- `RestoreJob`: restore workflow with validation, target node/appliance, status, and audit events.
- `CapacityPlan`: resource forecast and capacity target for appliances, runners, relays, storage, cache, and marketplace workloads.
- `AutoscalePolicy`: policy for scaling or placing appliances, runners, relays, cache, and capacity workloads.
- `PlacementDecision`: signed decision to place, move, drain, or reject a workload based on resource budget, trust tier, region, custody, policy, and cost.
- `QuotaPressureEvent`: warning or breach for resource budget, queue, runner, relay, storage, or marketplace capacity.
- `StatusPage`: public, private, or enterprise status surface for node, repo, relay, runner, official-cloud, marketplace, and private-mesh dependencies.
- `DependencyStatus`: state of local, peer-direct, official-cloud, relay, marketplace, payment, AI endpoint, runner, and private-mesh dependencies.
- `RepoAppRuntimeHealth`: repo app install, version, sandbox state, resource use, host API errors, UI contribution state, webhook delivery health, and policy block status.
- `RepoAppFailureEvent`: app crash, resource breach, webhook failure, compatibility failure, permission denial, or full-UI grant problem.
- `NotificationSource`, `NotificationPointer`, `AttentionRoute`, `NotificationAction`, and `NotificationAuditEvent`: derived records for alerts, incidents, remediation approvals, update failures, backup failures, quota pressure, dependency degradation, and SLO burns.
- `SloPolicy`: reliability target for repo availability, routing, sync, rooms, CI queues, runners, relays, backups, restore, and marketplace capacity.
- `ErrorBudget`: SLO burn and remaining budget over a reporting window.
- `ChaosDrill`: controlled recovery exercise for controller restart, appliance crash, relay loss, runner outage, storage pressure, and official-cloud outage.
- `OpsAuditEvent`: signed audit event for telemetry, alert, incident, runbook, remediation, update, backup, restore, capacity, autoscale, status, SLO, and chaos-drill activity.

## SRE Model

V1 behavior:

- Node operators get one console for fleet health, repo appliances, repo apps, relays, runners, domains, endpoint hints, capacity, incidents, alerts, backups, updates, status, and degraded features.
- Repo appliances and node controllers emit signed health and ops events without exposing private payloads.
- Detailed telemetry flow is operator-choice: local-only, official aggregation, or approved third-party sink.
- Private and enterprise nodes default to local-only detailed telemetry unless policy opts into another sink.
- Official services receive only approved public pointer metadata and coarse health unless the operator opts into more telemetry.
- Alert rules create incidents and can attach task cards for remediation work.
- Alerts, incidents, remediation approvals, rollout failures, backup failures, quota pressure, dependency degradation, and SLO burns route in-app notifications to node operators, project maintainers, enterprise admins, and relevant project/org inboxes.
- Policy-gated runbooks can automatically restart, drain, throttle, retry backups, clean caches, and reschedule runners.
- High-risk remediation such as migration, deletion, key operations, federation policy changes, and boundary changes requires explicit approval.
- High-risk remediation requires fresh operator auth, valid capability grants, and signed audit records.
- Rollouts support signed update channels, canaries, compatibility checks, rollback, and air-gapped bundles.
- Backup and restore cover repo graph, blobs, rooms, tasks, CI/CD, package artifacts and records, repo app installs, app storage, marketplace records, audit logs, key metadata, and appliance config.
- Backup and restore cover project governance records including charters, maintainer councils, proposals, decision records, sensitive action gates, succession, ownership transfer, disputes, appeals, and public summaries.
- Autoscaling and placement must respect resource budgets, trust tier, region, custody, private catalog policy, marketplace capacity policy, and cost.
- Status pages and CLI/web indicators distinguish local, peer-direct, official-cloud, relay, marketplace, payment, AI endpoint, runner, repo app, and private-mesh dependency state.

## Rust Architecture Additions

Add first-party Rust crates or modules for:

- Node operator console APIs.
- Operator identity, session/device, service identity, step-up auth, and capability policy enforcement.
- Health collection for node controllers, repo appliances, relays, runners, storage, domains, and endpoint hints.
- Package/artifact custody health for native packages, release artifacts, container images, SBOMs, signatures, provenance, advisories, retention, and yanked state.
- Governance health for charters, councils, proposals, decision records, sensitive action gates, succession, disputes, appeals, public summaries, and enterprise visibility.
- Repo app runtime health, resource accounting, webhook delivery health, compatibility status, update status, and policy-block reporting.
- Metric, log, and trace ingestion with redaction and visibility enforcement.
- Telemetry policy and sink enforcement.
- Alerting, incident workflow, and task-card integration.
- Ops notification source adapters, attention routes, action links, digest grouping, and enterprise notification policy checks.
- Policy-gated runbook automation and remediation approval.
- Signed update channels, rollout planning, canaries, rollback, and air-gapped update import.
- Backup and restore orchestration.
- Repo app install/app storage backup and restore validation.
- Capacity forecasting and resource-pressure detection.
- Autoscaling and placement decisions.
- Status page and dependency status reporting.
- SLO, error-budget, and reliability reporting.
- Chaos drill orchestration.
- Signed ops audit events.

These crates must follow the stable Rust, no-polyglot, and no-default-unsafe policy.

## Acceptance Tests

- Start a node with multiple repo appliances and verify health, metrics, logs, traces, quotas, endpoint hints, and outage mode appear in the operator console.
- Verify operator console actions require valid operator identity, session/device state, capability grants, and step-up auth for high-risk remediation.
- Install repo apps on multiple repo appliances and verify runtime health, resource usage, webhook delivery, compatibility state, full-UI grants, failures, and policy blocks appear in the operator console.
- Configure telemetry as local-only, official aggregation, and third-party sink; verify redaction, policy enforcement, and no private payload leakage.
- Trigger appliance crash, resource pressure, relay outage, runner failure, storage pressure, failed workflow queue, and official-cloud outage; verify alerts, incidents, status pages, and task cards.
- Trigger alert, incident, remediation approval, update failure, backup failure, quota pressure, dependency degradation, and SLO burn notifications; verify routing to node operators, project maintainers, enterprise admins, and project/org inboxes.
- Run policy-gated remediation for restart, drain, throttle, backup retry, cache cleanup, and runner reschedule; verify approval requirements for migration, deletion, key, and federation changes.
- Perform signed staged update, canary, rollback, and air-gapped update import.
- Create backup plans, run backups, restore a repo appliance, and verify graph history, blobs, rooms, tasks, CI/CD records, repo app installs, app storage, marketplace records, audit logs, and config integrity.
- Restore governance records and verify charters, councils, proposals, decisions, sensitive action gates, succession, disputes, appeals, public summaries, and enterprise visibility remain intact.
- Restore package artifacts, release artifacts, container images, SBOMs, signatures, provenance, advisories, package retention state, and package boundary records with integrity checks.
- Test autoscaling and placement under CPU/GPU/RAM/storage/bandwidth pressure with region, trust tier, custody, and cost constraints.
- Run chaos drills for controller restart, appliance crash, relay loss, runner outage, storage pressure, and official-cloud outage.
- Verify SLO/error-budget reporting for repo availability, routing, sync, rooms, governance availability, CI queues, runners, relays, repo apps, package/artifact custody, backups, restore, and marketplace capacity.

## Assumptions

- Primary audience is node operators running official, community, marketplace, and enterprise nodes.
- V1 includes full SRE-suite scope, not a minimal dashboard.
- Automation is policy-gated; high-risk actions require explicit approval.
- Detailed telemetry flow is operator-choice, with local-only as the safest default for private/enterprise nodes.
- Official services receive only approved public pointer metadata and coarse health unless a node operator explicitly opts into more telemetry.
- All first-party runtime code remains stable Rust.
