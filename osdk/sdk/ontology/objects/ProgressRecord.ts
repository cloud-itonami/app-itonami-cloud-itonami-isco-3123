import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SiteWalkthrough } from './SiteWalkthrough.js';
import type { ConstructionSite } from './ConstructionSite.js';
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

export namespace ProgressRecord {
  export type PropertyKeys =
    | 'capturedAt'
    | 'completionPercent'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hasAnomalies'
    | 'phaseName'
    | 'photoUri'
    | 'progressRecordId'
    | 'siteId'
    | 'updatedAt'
    | 'validationDigest'
    | 'walkthroughId';

  export interface Links {
    readonly site: $SingleLinkAccessor<ConstructionSite>;
    readonly walkthrough: $SingleLinkAccessor<SiteWalkthrough>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CapturedAt'
     */
    readonly capturedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CompletionPercent'
     */
    readonly completionPercent: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'HasAnomalies'
     */
    readonly hasAnomalies: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhaseName'
     */
    readonly phaseName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhotoUri'
     */
    readonly photoUri: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProgressRecordId'
     */
    readonly progressRecordId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SiteId'
     */
    readonly siteId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ProgressRecord, ProgressRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProgressRecord.Props = keyof ProgressRecord.Props,
  > = $Osdk.Instance<ProgressRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProgressRecord.Props = keyof ProgressRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProgressRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProgressRecord';
  primaryKeyApiName: 'progressRecordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProgressRecord.ObjectSet;
    props: ProgressRecord.Props;
    linksType: ProgressRecord.Links;
    strictProps: ProgressRecord.StrictProps;
    requiredProps: 'progressRecordId';
    apiName: 'ProgressRecord';
    description: 'A documentation record of construction progress captured by the walkthrough robot, including photos, measurements, and phase-completion notes.';
    displayName: 'Progress Record';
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
      site: $ObjectMetadata.Link<ConstructionSite, false>;
      walkthrough: $ObjectMetadata.Link<SiteWalkthrough, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'progressRecordId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CapturedAt'
       */
      capturedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CompletionPercent'
       */
      completionPercent: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'HasAnomalies'
       */
      hasAnomalies: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseName'
       */
      phaseName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhotoUri'
       */
      photoUri: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProgressRecordId'
       */
      progressRecordId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiteId'
       */
      siteId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ProgressRecord';
    status: 'ACTIVE';
    titleProperty: 'progressRecordId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProgressRecord = {
  type: 'object',
  apiName: 'ProgressRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'progressRecordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProgressRecord',
  },
} satisfies ProgressRecord & { internalDoNotUseMetadata: { rid: string } } as ProgressRecord;
