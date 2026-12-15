import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace attestCommunityConsent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestingBody: {
      displayName: 'AttestingBody';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consentScope: {
      displayName: 'ConsentScope';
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
    isMonopolyEntrenching: {
      displayName: 'IsMonopolyEntrenching';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    isRevocable: {
      displayName: 'IsRevocable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    signedAt: {
      displayName: 'SignedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Record a formal consent attestation from a community or stakeholder body for an extraction project.
   */
  export interface Params {
    readonly attestingBody: ActionParam.PrimitiveType<'string'>;

    readonly consentScope: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMonopolyEntrenching: ActionParam.PrimitiveType<'boolean'>;

    readonly isRevocable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly signedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a formal consent attestation from a community or stakeholder body for an extraction project.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: attestCommunityConsent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<attestCommunityConsent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a formal consent attestation from a community or stakeholder body for an extraction project.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attestingBody
 * @param {ActionParam.PrimitiveType<"string">} consentScope
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isMonopolyEntrenching
 * @param {ActionParam.PrimitiveType<"boolean">} [isRevocable]
 * @param {ActionParam.PrimitiveType<"timestamp">} [signedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface attestCommunityConsent extends ActionDefinition<attestCommunityConsent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'attestCommunityConsent';
    description: 'Record a formal consent attestation from a community or stakeholder body for an extraction project.';
    displayName: 'Attest Community Consent';
    modifiedEntities: {
      ConsentAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: attestCommunityConsent.ParamsDefinition;
    rid: 'ri.action.attest-community-consent';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'attest-community-consent';

    signatures: attestCommunityConsent.Signatures;
  };
  apiName: 'attestCommunityConsent';
  type: 'action';
  unsanitizedApiName: 'attest-community-consent';
  osdkMetadata: typeof $osdkMetadata;
}

export const attestCommunityConsent: attestCommunityConsent = {
  apiName: 'attestCommunityConsent',
  type: 'action',
  unsanitizedApiName: 'attest-community-consent',
  osdkMetadata: $osdkMetadata,
};
