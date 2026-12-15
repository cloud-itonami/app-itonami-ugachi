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
    alternativeSourcesCount: {
      displayName: 'AlternativeSourcesCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    diversificationScore: {
      displayName: 'DiversificationScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isReversible: {
      displayName: 'IsReversible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    planName: {
      displayName: 'PlanName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Design a reversible, remediated extraction pathway with supply diversification for a refused project.
   */
  export interface Params {
    readonly alternativeSourcesCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly diversificationScore: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReversible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly planName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Design a reversible, remediated extraction pathway with supply diversification for a refused project.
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
 * Design a reversible, remediated extraction pathway with supply diversification for a refused project.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} alternativeSourcesCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} diversificationScore
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReversible]
 * @param {ActionParam.PrimitiveType<"string">} planName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeR0Remediation extends ActionDefinition<proposeR0Remediation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeR0Remediation';
    description: 'Design a reversible, remediated extraction pathway with supply diversification for a refused project.';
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
