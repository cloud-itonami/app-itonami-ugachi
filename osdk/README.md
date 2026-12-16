<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-ugachi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-ugachi-v1`
- **Display Name**: Ugachi Extraction Risk Gate
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `ugachiExtractionRiskGateToRepositoryAnchor` -> `gov.RepositoryAnchor`, `ugachiExtractionRiskGateToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ExtractionProject` (PK: `entityId`) — A proposed mine, well, quarry, or brine extraction initiative submitted for risk-gate assessment.
- `RiskGateVerdict` (PK: `entityId`) — The formal assessment outcome of a multi-generational wellbecoming risk evaluation for an extraction project.
- `CouncilGateApproval` (PK: `entityId`) — A formal authorization record issued by the governing council for a risk-gated extraction project.
- `ConsentAttestation` (PK: `entityId`) — A recorded attestation of community or stakeholder consent for an extraction project.
- `SupplyDiversificationPlan` (PK: `entityId`) — A plan detailing how an extraction project contributes to or mitigates supply chain concentration risk.
- `WellbecomingRecord` (PK: `entityId`) — A longitudinal record tracking the wellbecoming alignment and generational impact trajectory of an extraction project.
