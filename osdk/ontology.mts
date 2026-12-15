import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-ugachi under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objExtractionProject = defineObject({
  apiName: "ExtractionProject",
  displayName: "Extraction Project",
  pluralDisplayName: "Extraction Projects",
  description: "A proposed mining, well, quarry, or brine extraction initiative submitted for risk-gate assessment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    projectType: str(),
    depthMeters: int(),
    estimatedYieldTons: dbl(),
    isDeepSea: bool(),
    submittedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRiskGateVerdict = defineObject({
  apiName: "RiskGateVerdict",
  displayName: "Risk Gate Verdict",
  pluralDisplayName: "Risk Gate Verdicts",
  description: "The formal assessment outcome produced by the ugachi gate for a given extraction project.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verdictCode: str(),
    riskScore: dbl(),
    gateVersion: str(),
    assessedAt: ts(),
    isActuationBlocked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWellbecomingRecord = defineObject({
  apiName: "WellbecomingRecord",
  displayName: "Wellbecoming Record",
  pluralDisplayName: "Wellbecoming Records",
  description: "A multi-generational (child-grandchild) wellbecoming impact assessment tied to an extraction project.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    generationDepth: int(),
    soilRecoveryScore: dbl(),
    aquiferImpactIndex: dbl(),
    isRemediable: bool(),
    assessedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConsentAttestation = defineObject({
  apiName: "ConsentAttestation",
  displayName: "Consent Attestation",
  pluralDisplayName: "Consent Attestations",
  description: "A formal attestation of community or stakeholder consent for an extraction project.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attestingBody: str(),
    consentScope: str(),
    isMonopolyEntrenching: bool(),
    signedAt: ts(),
    isRevocable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyDiversificationPlan = defineObject({
  apiName: "SupplyDiversificationPlan",
  displayName: "Supply Diversification Plan",
  pluralDisplayName: "Supply Diversification Plans",
  description: "A plan demonstrating how an extraction project contributes to or mitigates supply concentration risk.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planName: str(),
    diversificationScore: dbl(),
    alternativeSourcesCount: int(),
    isReversible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCouncilGateApproval = defineObject({
  apiName: "CouncilGateApproval",
  displayName: "Council Gate Approval",
  pluralDisplayName: "Council Gate Approvals",
  description: "A Council Lv7+ approval record authorizing live actuation for an extraction project.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    councilLevel: int(),
    approvingBody: str(),
    isActuationAuthorized: bool(),
    authorizedAt: ts(),
    expiryAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProjectHasVerdict = defineLink({
  apiName: "projectHasVerdict",
  one: {
    object: objExtractionProject,
    metadata: {
      apiName: "verdicts",
      displayName: "verdicts",
      pluralDisplayName: "verdicts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRiskGateVerdict,
    metadata: {
      apiName: "project",
      displayName: "project",
      pluralDisplayName: "project",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectHasWellbecoming = defineLink({
  apiName: "projectHasWellbecoming",
  one: {
    object: objExtractionProject,
    metadata: {
      apiName: "wellbecomingRecords",
      displayName: "wellbecomingRecords",
      pluralDisplayName: "wellbecomingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWellbecomingRecord,
    metadata: {
      apiName: "project",
      displayName: "project",
      pluralDisplayName: "project",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectHasConsent = defineLink({
  apiName: "projectHasConsent",
  one: {
    object: objExtractionProject,
    metadata: {
      apiName: "consentAttestations",
      displayName: "consentAttestations",
      pluralDisplayName: "consentAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConsentAttestation,
    metadata: {
      apiName: "project",
      displayName: "project",
      pluralDisplayName: "project",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectHasDiversification = defineLink({
  apiName: "projectHasDiversification",
  one: {
    object: objExtractionProject,
    metadata: {
      apiName: "diversificationPlans",
      displayName: "diversificationPlans",
      pluralDisplayName: "diversificationPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyDiversificationPlan,
    metadata: {
      apiName: "project",
      displayName: "project",
      pluralDisplayName: "project",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVerdictRequiresCouncilApproval = defineLink({
  apiName: "verdictRequiresCouncilApproval",
  one: {
    object: objRiskGateVerdict,
    metadata: {
      apiName: "councilApprovals",
      displayName: "councilApprovals",
      pluralDisplayName: "councilApprovals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCouncilGateApproval,
    metadata: {
      apiName: "verdict",
      displayName: "verdict",
      pluralDisplayName: "verdict",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitExtractionProject = defineCreateObjectAction({
  objectType: objExtractionProject,
  apiName: "submit-extraction-project",
  displayName: "Submit Extraction Project",
  description: "Submit a new extraction project for risk-gate assessment by the ugachi gate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    projectName: reqStr(),
    projectType: reqStr(),
    depthMeters: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunRiskGateAssessment = defineCreateObjectAction({
  objectType: objRiskGateVerdict,
  apiName: "run-risk-gate-assessment",
  displayName: "Run Risk Gate Assessment",
  description: "Execute the multi-generational wellbecoming risk gate and produce a verdict for the linked extraction project.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verdictCode: reqStr(),
    riskScore: reqDbl(),
    gateVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAttestCommunityConsent = defineCreateObjectAction({
  objectType: objConsentAttestation,
  apiName: "attest-community-consent",
  displayName: "Attest Community Consent",
  description: "Record a formal consent attestation from a community or stakeholder body for an extraction project.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attestingBody: reqStr(),
    consentScope: reqStr(),
    isMonopolyEntrenching: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeR0Remediation = defineCreateObjectAction({
  objectType: objSupplyDiversificationPlan,
  apiName: "propose-r0-remediation",
  displayName: "Propose R0 Remediation",
  description: "Design a reversible, remediated extraction pathway with supply diversification for a refused project.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planName: reqStr(),
    diversificationScore: reqDbl(),
    alternativeSourcesCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuthorizeCouncilActuation = defineCreateObjectAction({
  objectType: objCouncilGateApproval,
  apiName: "authorize-council-actuation",
  displayName: "Authorize Council Actuation",
  description: "Record a Council Lv7+ authorization for live actuation of a risk-gated extraction project.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    councilLevel: reqInt(),
    approvingBody: reqStr(),
    isActuationAuthorized: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
