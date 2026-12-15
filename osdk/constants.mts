export const REPO_FULL_NAME = "cloud-itonami/app-itonami-ugachi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-ugachi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ugachiextractionriskgate" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiUgachi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Ugachi Extraction Risk Gate" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the §2(l) extraction-risk assessment boundary that authorizes or refuses mining, drilling, and quarrying projects through a multi-generational wellbecoming risk gate." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ugachi-extraction-risk-gate-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ExtractionProject": "entityId",
  "RiskGateVerdict": "entityId",
  "WellbecomingRecord": "entityId",
  "ConsentAttestation": "entityId",
  "SupplyDiversificationPlan": "entityId",
  "CouncilGateApproval": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-extraction-project": {
    "objectType": "ExtractionProject",
    "primaryKey": "entityId"
  },
  "run-risk-gate-assessment": {
    "objectType": "RiskGateVerdict",
    "primaryKey": "entityId"
  },
  "attest-community-consent": {
    "objectType": "ConsentAttestation",
    "primaryKey": "entityId"
  },
  "propose-r0-remediation": {
    "objectType": "SupplyDiversificationPlan",
    "primaryKey": "entityId"
  },
  "authorize-council-actuation": {
    "objectType": "CouncilGateApproval",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
