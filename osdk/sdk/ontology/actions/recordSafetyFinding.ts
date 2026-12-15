import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordSafetyFinding {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    category: {
      displayName: 'Category';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    checklistItemId: {
      displayName: 'ChecklistItemId';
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
    detectedAt: {
      displayName: 'DetectedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    evidenceUri: {
      displayName: 'EvidenceUri';
      multiplicity: false;
      nullable: true;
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
    severity: {
      displayName: 'Severity';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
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
    walkthroughId: {
      displayName: 'WalkthroughId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Log a safety finding from the walkthrough robot's inspection, including severity, evidence, and recommended remediation.
   */
  export interface Params {
    readonly category: ActionParam.PrimitiveType<'string'>;

    readonly checklistItemId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evidenceUri?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly severity: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly walkthroughId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a safety finding from the walkthrough robot's inspection, including severity, evidence, and recommended remediation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordSafetyFinding.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordSafetyFinding.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a safety finding from the walkthrough robot's inspection, including severity, evidence, and recommended remediation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} category
 * @param {ActionParam.PrimitiveType<"string">} checklistItemId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [detectedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [evidenceUri]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} severity
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [walkthroughId]
 */
export interface recordSafetyFinding extends ActionDefinition<recordSafetyFinding.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordSafetyFinding';
    description: "Log a safety finding from the walkthrough robot's inspection, including severity, evidence, and recommended remediation.";
    displayName: 'Record Safety Finding';
    modifiedEntities: {
      SafetyChecklistItem: {
        created: true;
        modified: false;
      };
    };
    parameters: recordSafetyFinding.ParamsDefinition;
    rid: 'ri.action.record-safety-finding';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-safety-finding';

    signatures: recordSafetyFinding.Signatures;
  };
  apiName: 'recordSafetyFinding';
  type: 'action';
  unsanitizedApiName: 'record-safety-finding';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordSafetyFinding: recordSafetyFinding = {
  apiName: 'recordSafetyFinding',
  type: 'action',
  unsanitizedApiName: 'record-safety-finding',
  osdkMetadata: $osdkMetadata,
};
