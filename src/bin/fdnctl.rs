#![forbid(unsafe_code)]

use federated_devnet_core::{Actor, ActorKind, Capability, ChangeInput, ChangeKind, Platform};

fn main() {
    let mut platform = Platform::new();
    let mut admin = Actor::new("local.admin", ActorKind::Human);
    admin.grant(Capability::IdentityAdmin);
    admin.grant(Capability::ProjectCreate);
    admin.grant(Capability::MarketplaceManage);
    let admin_id = admin.id.clone();
    platform
        .add_actor(admin)
        .expect("admin identity can be added");

    let project_id = platform
        .create_project(&admin_id, "demo", "Federated Devnet Demo")
        .expect("project can be created");
    let digest = platform.store_blob("# Demo\n", "text/markdown");
    let change_id = platform
        .create_change(
            &admin_id,
            &project_id,
            ChangeInput::new("README.md", ChangeKind::AddFile, "seed demo docs")
                .with_content_digest(digest),
        )
        .expect("change can be created");
    let stack_id = platform
        .create_patch_stack(&admin_id, &project_id, "Seed demo", vec![change_id])
        .expect("patch stack can be created");
    platform
        .review_patch_stack(&admin_id, &stack_id, true)
        .expect("patch stack can be accepted");
    let snapshot_id = platform
        .sign_snapshot(&admin_id, &project_id, vec![stack_id])
        .expect("snapshot can be signed");

    println!(
        "created project={project_id} snapshot={snapshot_id} audit_events={}",
        platform.audit.len()
    );
}
