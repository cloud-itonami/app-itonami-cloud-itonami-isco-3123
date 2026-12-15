import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace gateProposedAction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeGateCount: {
      displayName: 'ActiveGateCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    actorId: {
      displayName: 'ActorId';
      multiplicity: false;
      nullable: true;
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
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    humanSignoffRequired: {
      displayName: 'HumanSignoffRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastPolicyUpdate: {
      displayName: 'LastPolicyUpdate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    policyVersion: {
      displayName: 'PolicyVersion';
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
   * Block or allow a robot-proposed action based on the governor's policy rules, requiring human sign-off for high-risk or safety-critical operations.
   */
  export interface Params {
    readonly activeGateCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly actorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId: ActionParam.PrimitiveType<'string'>;

    readonly humanSignoffRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly lastPolicyUpdate: ActionParam.PrimitiveType<'timestamp'>;

    readonly policyVersion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Block or allow a robot-proposed action based on the governor's policy rules, requiring human sign-off for high-risk or safety-critical operations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: gateProposedAction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<gateProposedAction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Block or allow a robot-proposed action based on the governor's policy rules, requiring human sign-off for high-risk or safety-critical operations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [activeGateCount]
 * @param {ActionParam.PrimitiveType<"string">} [actorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorId
 * @param {ActionParam.PrimitiveType<"boolean">} humanSignoffRequired
 * @param {ActionParam.PrimitiveType<"timestamp">} lastPolicyUpdate
 * @param {ActionParam.PrimitiveType<"string">} policyVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface gateProposedAction extends ActionDefinition<gateProposedAction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'gateProposedAction';
    description: "Block or allow a robot-proposed action based on the governor's policy rules, requiring human sign-off for high-risk or safety-critical operations.";
    displayName: 'Gate Proposed Action';
    modifiedEntities: {
      SupervisionGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: gateProposedAction.ParamsDefinition;
    rid: 'ri.action.gate-proposed-action';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'gate-proposed-action';

    signatures: gateProposedAction.Signatures;
  };
  apiName: 'gateProposedAction';
  type: 'action';
  unsanitizedApiName: 'gate-proposed-action';
  osdkMetadata: typeof $osdkMetadata;
}

export const gateProposedAction: gateProposedAction = {
  apiName: 'gateProposedAction',
  type: 'action',
  unsanitizedApiName: 'gate-proposed-action',
  osdkMetadata: $osdkMetadata,
};
