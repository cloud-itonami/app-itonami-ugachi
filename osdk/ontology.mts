import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objExtractionProject = defineObject({
  apiName: "ExtractionProject",
  displayName: "Extraction Project",
  pluralDisplayName: "Extraction Projects",
  description: "A proposed mine, well, quarry, or brine extraction initiative submitted for risk-gate assessment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    projectType: str(),
    depthMeters: dbl(),
    supplyDiversificationScore: dbl(),
    submittedAt: ts(),
    gateStatus: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRiskGateVerdict = defineObject({
  apiName: "RiskGateVerdict",
  displayName: "Risk Gate Verdict",
  pluralDisplayName: "Risk Gate Verdicts",
  description: "The formal assessment outcome of a multi-generational wellbecoming risk evaluation for an extraction project.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verdictOutcome: str(),
    riskScore: dbl(),
    generationalImpact: int(),
    wellbecomingAlignment: bool(),
    assessedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCouncilGateApproval = defineObject({
  apiName: "CouncilGateApproval",
  displayName: "Council Gate Approval",
  pluralDisplayName: "Council Gate Approvals",
  description: "A formal authorization record issued by the governing council for a risk-gated extraction project.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    approvalAuthority: str(),
    approvalTimestamp: ts(),
    conditionsAttached: str(),
    revocable: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConsentAttestation = defineObject({
  apiName: "ConsentAttestation",
  displayName: "Consent Attestation",
  pluralDisplayName: "Consent Attestations",
  description: "A recorded attestation of community or stakeholder consent for an extraction project.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    consentingCommunity: str(),
    consentScope: str(),
    attestedAt: ts(),
    retractionWindowDays: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyDiversificationPlan = defineObject({
  apiName: "SupplyDiversificationPlan",
  displayName: "Supply Diversification Plan",
  pluralDisplayName: "Supply Diversification Plans",
  description: "A plan detailing how an extraction project contributes to or mitigates supply chain concentration risk.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planObjective: str(),
    concentrationRiskBefore: dbl(),
    concentrationRiskAfter: dbl(),
    remediationSteps: str(),
    reversibilityScore: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWellbecomingRecord = defineObject({
  apiName: "WellbecomingRecord",
  displayName: "Wellbecoming Record",
  pluralDisplayName: "Wellbecoming Records",
  description: "A longitudinal record tracking the wellbecoming alignment and generational impact trajectory of an extraction project.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trajectoryPhase: str(),
    generationalHorizon: int(),
    remediationCommitment: bool(),
    lastUpdated: ts(),
    harmonyIndex: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkVerdictRequiresApproval = defineLink({
  apiName: "verdictRequiresApproval",
  one: {
    object: objRiskGateVerdict,
    metadata: {
      apiName: "approvals",
      displayName: "approvals",
      pluralDisplayName: "approvals",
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

export const linkProjectRequiresConsent = defineLink({
  apiName: "projectRequiresConsent",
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

export const linkProjectHasDiversificationPlan = defineLink({
  apiName: "projectHasDiversificationPlan",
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

export const linkProjectTracksWellbecoming = defineLink({
  apiName: "projectTracksWellbecoming",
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

export const linkToRepositoryAnchor = defineLink({
  apiName: "ugachiExtractionRiskGateToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "ugachiExtractionRiskGateGovernedRecords",
      displayName: "ugachiExtractionRiskGateGovernedRecords",
      pluralDisplayName: "ugachiExtractionRiskGateGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExtractionProject,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "ugachiExtractionRiskGateToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "ugachiExtractionRiskGateDomainItems",
      displayName: "ugachiExtractionRiskGateDomainItems",
      pluralDisplayName: "ugachiExtractionRiskGateDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExtractionProject,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionSubmitExtractionProject = defineCreateObjectAction({
  objectType: objExtractionProject,
  apiName: "submit-extraction-project",
  displayName: "Submit Extraction Project",
  description: "Creates a new extraction project record and initiates the risk-gate assessment pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    projectName: reqStr(),
    projectType: reqStr(),
    depthMeters: reqDbl(),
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
  description: "Executes the multi-generational wellbecoming risk evaluation and produces a formal verdict.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verdictOutcome: reqStr(),
    riskScore: reqDbl(),
    generationalImpact: reqInt(),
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
  description: "Issues a formal council approval for a risk-gated extraction project, optionally with conditions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    approvalAuthority: reqStr(),
    approvalTimestamp: reqTs(),
    conditionsAttached: reqStr(),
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
  description: "Records a formal community or stakeholder consent attestation linked to an extraction project.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    consentingCommunity: reqStr(),
    consentScope: reqStr(),
    attestedAt: reqTs(),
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
  description: "Creates a remediation and supply-diversification plan for a project flagged during risk assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planObjective: reqStr(),
    concentrationRiskBefore: reqDbl(),
    concentrationRiskAfter: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateWellbecomingTrajectory = defineCreateObjectAction({
  objectType: objWellbecomingRecord,
  apiName: "update-wellbecoming-trajectory",
  displayName: "Update Wellbecoming Trajectory",
  description: "Updates the wellbecoming alignment trajectory and harmony index for an extraction project.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trajectoryPhase: reqStr(),
    generationalHorizon: reqInt(),
    remediationCommitment: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
