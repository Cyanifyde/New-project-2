use std::collections::BTreeSet;

use federated_devnet_core::{
    Actor, ActorKind, AgentOutputKind, Capability, ChangeInput, ChangeKind, ListingKind, Platform,
    RunStatus, SensitiveAction, TrustTier, Visibility, WorkflowStepKind,
};

fn seeded_platform() -> (
    Platform,
    federated_devnet_core::Id,
    federated_devnet_core::Id,
) {
    let mut platform = Platform::new();
    let mut admin = Actor::new("admin.test", ActorKind::Human);
    admin.grant(Capability::IdentityAdmin);
    admin.grant(Capability::ProjectCreate);
    admin.grant(Capability::MarketplaceManage);
    let admin_id = admin.id.clone();
    platform.add_actor(admin).unwrap();
    let project_id = platform
        .create_project(&admin_id, "alpha", "Alpha")
        .unwrap();
    (platform, admin_id, project_id)
}

#[test]
fn end_to_end_non_ui_platform_workflow_is_functional() {
    let (mut platform, admin_id, project_id) = seeded_platform();

    let mut runner = Actor::new("runner.test", ActorKind::Runner);
    let runner_id = runner.id.clone();
    runner.grant(Capability::WorkflowRun(project_id.clone()));
    platform.add_actor(runner).unwrap();

    let mut agent = Actor::new("agent.test", ActorKind::Agent);
    let agent_id = agent.id.clone();
    agent.grant(Capability::AgentAct(project_id.clone()));
    platform.add_actor(agent).unwrap();

    let task_id = platform
        .create_task(
            &admin_id,
            &project_id,
            "Implement core",
            "Track non-UI implementation",
        )
        .unwrap();
    let blob = platform.store_blob("fn main() {}", "text/rust");
    let change_id = platform
        .create_change(
            &admin_id,
            &project_id,
            ChangeInput::new("src/main.rs", ChangeKind::AddFile, "add runtime entrypoint")
                .with_content_digest(blob),
        )
        .unwrap();
    let stack_id = platform
        .create_patch_stack(
            &admin_id,
            &project_id,
            "Runtime entrypoint",
            vec![change_id],
        )
        .unwrap();
    platform
        .link_stack_to_task(&admin_id, &task_id, &stack_id)
        .unwrap();

    let workflow_id = platform
        .register_workflow(
            &admin_id,
            &project_id,
            "ci",
            vec![
                WorkflowStepKind::Test("cargo test".into()),
                WorkflowStepKind::PolicyGate("supply-chain".into()),
                WorkflowStepKind::Package,
            ],
        )
        .unwrap();
    let run_id = platform
        .run_workflow(&admin_id, &runner_id, &workflow_id, &stack_id)
        .unwrap();
    assert_eq!(platform.workflow_runs[&run_id].status, RunStatus::Passed);

    platform
        .review_patch_stack(&admin_id, &stack_id, true)
        .unwrap();
    let snapshot_id = platform
        .sign_snapshot(&admin_id, &project_id, vec![stack_id.clone()])
        .unwrap();

    let page_id = platform
        .upsert_docs_page(
            &admin_id,
            &project_id,
            "getting-started",
            "Getting Started",
            "Use fdnctl.",
        )
        .unwrap();
    let docs_snapshot = platform
        .publish_docs_snapshot(&admin_id, &project_id, vec![page_id.clone()])
        .unwrap();
    assert!(platform.docs_snapshots.contains_key(&docs_snapshot));

    let agent_session = platform
        .start_agent_session(
            &admin_id,
            &agent_id,
            &project_id,
            "maintainers",
            "https://llm.internal.example",
            BTreeSet::from([page_id.clone()]),
        )
        .unwrap();
    platform
        .record_agent_output(&admin_id, &agent_session, AgentOutputKind::PatchProposal)
        .unwrap();

    let proposal_id = platform
        .create_governance_proposal(
            &admin_id,
            &project_id,
            "Publish package",
            SensitiveAction::PackagePublish("alpha@0.1.0".into()),
        )
        .unwrap();
    platform
        .approve_governance(&admin_id, &proposal_id)
        .unwrap();
    let package_id = platform
        .publish_package(
            &admin_id,
            &project_id,
            "alpha",
            "0.1.0",
            &snapshot_id,
            br#"{"sbom":true}"#,
        )
        .unwrap();
    assert!(!platform.packages[&package_id].yanked);

    let listing_id = platform
        .create_marketplace_listing(
            &admin_id,
            "Alpha Runner",
            ListingKind::Runner,
            TrustTier::Verified,
        )
        .unwrap();
    assert!(platform.marketplace[&listing_id].verified);

    let federation_id = platform
        .publish_federation_pointer(
            &admin_id,
            &project_id,
            &page_id,
            "https://public.example/projects/alpha/docs/getting-started",
            Visibility::Public,
        )
        .unwrap();
    assert!(platform.federation.contains_key(&federation_id));

    let moderation_id = platform
        .moderate(
            &admin_id,
            &project_id,
            &page_id,
            "test moderation",
            "Page reviewed",
        )
        .unwrap();
    assert!(platform.moderation.contains_key(&moderation_id));
    assert!(!platform.audit.is_empty());
}

#[test]
fn capability_policy_blocks_ungranted_actor() {
    let (mut platform, _admin_id, project_id) = seeded_platform();
    let outsider = Actor::new("outsider.test", ActorKind::Human);
    let outsider_id = outsider.id.clone();
    platform.add_actor(outsider).unwrap();

    let result = platform.create_task(&outsider_id, &project_id, "Nope", "Should fail");
    assert!(result.is_err());
}
