import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateWalkthrough {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isRemote: {
      displayName: 'IsRemote';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    progressPhotoCount: {
      displayName: 'ProgressPhotoCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    robotId: {
      displayName: 'RobotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    siteId: {
      displayName: 'SiteId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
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
    walkthroughId: {
      displayName: 'WalkthroughId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Start a new robot-driven site walkthrough session for a construction site, triggering safety-checklist inspection and progress documentation.
   */
  export interface Params {
    readonly completedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRemote?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly progressPhotoCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly robotId: ActionParam.PrimitiveType<'string'>;

    readonly siteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly walkthroughId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Start a new robot-driven site walkthrough session for a construction site, triggering safety-checklist inspection and progress documentation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateWalkthrough.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateWalkthrough.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Start a new robot-driven site walkthrough session for a construction site, triggering safety-checklist inspection and progress documentation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} completedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRemote]
 * @param {ActionParam.PrimitiveType<"integer">} [progressPhotoCount]
 * @param {ActionParam.PrimitiveType<"string">} robotId
 * @param {ActionParam.PrimitiveType<"string">} [siteId]
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} walkthroughId
 */
export interface initiateWalkthrough extends ActionDefinition<initiateWalkthrough.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateWalkthrough';
    description: 'Start a new robot-driven site walkthrough session for a construction site, triggering safety-checklist inspection and progress documentation.';
    displayName: 'Initiate Walkthrough';
    modifiedEntities: {
      SiteWalkthrough: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateWalkthrough.ParamsDefinition;
    rid: 'ri.action.initiate-walkthrough';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-walkthrough';

    signatures: initiateWalkthrough.Signatures;
  };
  apiName: 'initiateWalkthrough';
  type: 'action';
  unsanitizedApiName: 'initiate-walkthrough';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateWalkthrough: initiateWalkthrough = {
  apiName: 'initiateWalkthrough',
  type: 'action',
  unsanitizedApiName: 'initiate-walkthrough',
  osdkMetadata: $osdkMetadata,
};
