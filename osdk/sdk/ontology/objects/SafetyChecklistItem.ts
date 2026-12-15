import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SiteWalkthrough } from './SiteWalkthrough.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SafetyChecklistItem {
  export type PropertyKeys =
    | 'category'
    | 'checklistItemId'
    | 'createdAt'
    | 'detectedAt'
    | 'egressPermitted'
    | 'evidenceUri'
    | 'executionMode'
    | 'governanceStatus'
    | 'severity'
    | 'status'
    | 'updatedAt'
    | 'validationDigest'
    | 'walkthroughId';

  export interface Links {
    readonly walkthrough: $SingleLinkAccessor<SiteWalkthrough>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Category'
     */
    readonly category: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ChecklistItemId'
     */
    readonly checklistItemId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DetectedAt'
     */
    readonly detectedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvidenceUri'
     */
    readonly evidenceUri: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Severity'
     */
    readonly severity: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WalkthroughId'
     */
    readonly walkthroughId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SafetyChecklistItem, SafetyChecklistItem.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SafetyChecklistItem.Props = keyof SafetyChecklistItem.Props,
  > = $Osdk.Instance<SafetyChecklistItem, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SafetyChecklistItem.Props = keyof SafetyChecklistItem.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SafetyChecklistItem extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SafetyChecklistItem';
  primaryKeyApiName: 'checklistItemId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SafetyChecklistItem.ObjectSet;
    props: SafetyChecklistItem.Props;
    linksType: SafetyChecklistItem.Links;
    strictProps: SafetyChecklistItem.StrictProps;
    requiredProps: 'checklistItemId';
    apiName: 'SafetyChecklistItem';
    description: 'An individual safety-checklist item evaluated during a site walkthrough by the robot.';
    displayName: 'Safety Checklist Item';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      walkthrough: $ObjectMetadata.Link<SiteWalkthrough, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'checklistItemId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Category'
       */
      category: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChecklistItemId'
       */
      checklistItemId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DetectedAt'
       */
      detectedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvidenceUri'
       */
      evidenceUri: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Severity'
       */
      severity: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WalkthroughId'
       */
      walkthroughId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SafetyChecklistItem';
    status: 'ACTIVE';
    titleProperty: 'checklistItemId';
    type: 'object';
    visibility: undefined;
  };
}

export const SafetyChecklistItem = {
  type: 'object',
  apiName: 'SafetyChecklistItem',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'checklistItemId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SafetyChecklistItem',
  },
} satisfies SafetyChecklistItem & { internalDoNotUseMetadata: { rid: string } } as SafetyChecklistItem;
