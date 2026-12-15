import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ConstructionSite } from './ConstructionSite.js';
import type { SafetyChecklistItem } from './SafetyChecklistItem.js';
import type { ProgressRecord } from './ProgressRecord.js';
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

export namespace SiteWalkthrough {
  export type PropertyKeys =
    | 'completedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isRemote'
    | 'progressPhotoCount'
    | 'robotId'
    | 'siteId'
    | 'startedAt'
    | 'updatedAt'
    | 'validationDigest'
    | 'walkthroughId';

  export interface Links {
    readonly checklistItems: SafetyChecklistItem.ObjectSet;
    readonly progressRecords: ProgressRecord.ObjectSet;
    readonly site: $SingleLinkAccessor<ConstructionSite>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CompletedAt'
     */
    readonly completedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsRemote'
     */
    readonly isRemote: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProgressPhotoCount'
     */
    readonly progressPhotoCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RobotId'
     */
    readonly robotId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SiteId'
     */
    readonly siteId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StartedAt'
     */
    readonly startedAt: $PropType['timestamp'] | undefined;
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
    readonly walkthroughId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SiteWalkthrough, SiteWalkthrough.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SiteWalkthrough.Props = keyof SiteWalkthrough.Props,
  > = $Osdk.Instance<SiteWalkthrough, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SiteWalkthrough.Props = keyof SiteWalkthrough.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SiteWalkthrough extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SiteWalkthrough';
  primaryKeyApiName: 'walkthroughId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SiteWalkthrough.ObjectSet;
    props: SiteWalkthrough.Props;
    linksType: SiteWalkthrough.Links;
    strictProps: SiteWalkthrough.StrictProps;
    requiredProps: 'walkthroughId';
    apiName: 'SiteWalkthrough';
    description: 'A single robot-driven walkthrough session covering safety-checklist inspection and progress-photo documentation at a construction site.';
    displayName: 'Site Walkthrough';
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
      checklistItems: $ObjectMetadata.Link<SafetyChecklistItem, true>;
      progressRecords: $ObjectMetadata.Link<ProgressRecord, true>;
      site: $ObjectMetadata.Link<ConstructionSite, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'walkthroughId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CompletedAt'
       */
      completedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsRemote'
       */
      isRemote: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProgressPhotoCount'
       */
      progressPhotoCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RobotId'
       */
      robotId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiteId'
       */
      siteId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StartedAt'
       */
      startedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      walkthroughId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.SiteWalkthrough';
    status: 'ACTIVE';
    titleProperty: 'walkthroughId';
    type: 'object';
    visibility: undefined;
  };
}

export const SiteWalkthrough = {
  type: 'object',
  apiName: 'SiteWalkthrough',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'walkthroughId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SiteWalkthrough',
  },
} satisfies SiteWalkthrough & { internalDoNotUseMetadata: { rid: string } } as SiteWalkthrough;
