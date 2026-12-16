import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace authorizeCouncilActuation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalAuthority: {
      displayName: 'ApprovalAuthority';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    approvalTimestamp: {
      displayName: 'ApprovalTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    conditionsAttached: {
      displayName: 'ConditionsAttached';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    revocable: {
      displayName: 'Revocable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Issues a formal council approval for a risk-gated extraction project, optionally with conditions.
   */
  export interface Params {
    readonly approvalAuthority: ActionParam.PrimitiveType<'string'>;

    readonly approvalTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly conditionsAttached: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly revocable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issues a formal council approval for a risk-gated extraction project, optionally with conditions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: authorizeCouncilActuation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<authorizeCouncilActuation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issues a formal council approval for a risk-gated extraction project, optionally with conditions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} approvalAuthority
 * @param {ActionParam.PrimitiveType<"timestamp">} approvalTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} conditionsAttached
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [revocable]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface authorizeCouncilActuation extends ActionDefinition<authorizeCouncilActuation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'authorizeCouncilActuation';
    description: 'Issues a formal council approval for a risk-gated extraction project, optionally with conditions.';
    displayName: 'Authorize Council Actuation';
    modifiedEntities: {
      CouncilGateApproval: {
        created: true;
        modified: false;
      };
    };
    parameters: authorizeCouncilActuation.ParamsDefinition;
    rid: 'ri.action.authorize-council-actuation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'authorize-council-actuation';

    signatures: authorizeCouncilActuation.Signatures;
  };
  apiName: 'authorizeCouncilActuation';
  type: 'action';
  unsanitizedApiName: 'authorize-council-actuation';
  osdkMetadata: typeof $osdkMetadata;
}

export const authorizeCouncilActuation: authorizeCouncilActuation = {
  apiName: 'authorizeCouncilActuation',
  type: 'action',
  unsanitizedApiName: 'authorize-council-actuation',
  osdkMetadata: $osdkMetadata,
};
