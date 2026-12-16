import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeR0Remediation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    concentrationRiskAfter: {
      displayName: 'ConcentrationRiskAfter';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    concentrationRiskBefore: {
      displayName: 'ConcentrationRiskBefore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    planObjective: {
      displayName: 'PlanObjective';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    remediationSteps: {
      displayName: 'RemediationSteps';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reversibilityScore: {
      displayName: 'ReversibilityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a remediation and supply-diversification plan for a project flagged during risk assessment.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly concentrationRiskAfter: ActionParam.PrimitiveType<'double'>;

    readonly concentrationRiskBefore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly planObjective: ActionParam.PrimitiveType<'string'>;

    readonly remediationSteps?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly reversibilityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a remediation and supply-diversification plan for a project flagged during risk assessment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeR0Remediation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeR0Remediation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a remediation and supply-diversification plan for a project flagged during risk assessment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"double">} concentrationRiskAfter
 * @param {ActionParam.PrimitiveType<"double">} concentrationRiskBefore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} planObjective
 * @param {ActionParam.PrimitiveType<"string">} [remediationSteps]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} [reversibilityScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeR0Remediation extends ActionDefinition<proposeR0Remediation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeR0Remediation';
    description: 'Creates a remediation and supply-diversification plan for a project flagged during risk assessment.';
    displayName: 'Propose R0 Remediation';
    modifiedEntities: {
      SupplyDiversificationPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeR0Remediation.ParamsDefinition;
    rid: 'ri.action.propose-r0-remediation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-r0-remediation';

    signatures: proposeR0Remediation.Signatures;
  };
  apiName: 'proposeR0Remediation';
  type: 'action';
  unsanitizedApiName: 'propose-r0-remediation';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeR0Remediation: proposeR0Remediation = {
  apiName: 'proposeR0Remediation',
  type: 'action',
  unsanitizedApiName: 'propose-r0-remediation',
  osdkMetadata: $osdkMetadata,
};
