import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace archiveProgressRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capturedAt: {
      displayName: 'CapturedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    completionPercent: {
      displayName: 'CompletionPercent';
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
    hasAnomalies: {
      displayName: 'HasAnomalies';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    phaseName: {
      displayName: 'PhaseName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    photoUri: {
      displayName: 'PhotoUri';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    progressRecordId: {
      displayName: 'ProgressRecordId';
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
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Archive a completed progress record to the supervisor's independent audit ledger, ensuring the supervisor retains ownership of inspection and safety records.
   */
  export interface Params {
    readonly capturedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly completionPercent: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasAnomalies?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly phaseName: ActionParam.PrimitiveType<'string'>;

    readonly photoUri: ActionParam.PrimitiveType<'string'>;

    readonly progressRecordId: ActionParam.PrimitiveType<'string'>;

    readonly siteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly walkthroughId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Archive a completed progress record to the supervisor's independent audit ledger, ensuring the supervisor retains ownership of inspection and safety records.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: archiveProgressRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<archiveProgressRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Archive a completed progress record to the supervisor's independent audit ledger, ensuring the supervisor retains ownership of inspection and safety records.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [capturedAt]
 * @param {ActionParam.PrimitiveType<"double">} completionPercent
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasAnomalies]
 * @param {ActionParam.PrimitiveType<"string">} phaseName
 * @param {ActionParam.PrimitiveType<"string">} photoUri
 * @param {ActionParam.PrimitiveType<"string">} progressRecordId
 * @param {ActionParam.PrimitiveType<"string">} [siteId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [walkthroughId]
 */
export interface archiveProgressRecord extends ActionDefinition<archiveProgressRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'archiveProgressRecord';
    description: "Archive a completed progress record to the supervisor's independent audit ledger, ensuring the supervisor retains ownership of inspection and safety records.";
    displayName: 'Archive Progress Record';
    modifiedEntities: {
      ProgressRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: archiveProgressRecord.ParamsDefinition;
    rid: 'ri.action.archive-progress-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'archive-progress-record';

    signatures: archiveProgressRecord.Signatures;
  };
  apiName: 'archiveProgressRecord';
  type: 'action';
  unsanitizedApiName: 'archive-progress-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const archiveProgressRecord: archiveProgressRecord = {
  apiName: 'archiveProgressRecord',
  type: 'action',
  unsanitizedApiName: 'archive-progress-record',
  osdkMetadata: $osdkMetadata,
};
