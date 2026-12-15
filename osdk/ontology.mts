import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3123 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSiteWalkthrough = defineObject({
  apiName: "SiteWalkthrough",
  displayName: "Site Walkthrough",
  pluralDisplayName: "Site Walkthroughs",
  description: "A single robot-driven walkthrough session covering safety-checklist inspection and progress-photo documentation at a construction site.",
  primaryKeyPropertyApiName: "walkthroughId",
  titlePropertyApiName: "walkthroughId",
  implementsInterfaces: interfaceMapping,
  properties: {
    walkthroughId: str(),
    startedAt: ts(),
    completedAt: ts(),
    robotId: str(),
    progressPhotoCount: int(),
    isRemote: bool(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyChecklistItem = defineObject({
  apiName: "SafetyChecklistItem",
  displayName: "Safety Checklist Item",
  pluralDisplayName: "Safety Checklist Items",
  description: "An individual safety-checklist item evaluated during a site walkthrough by the robot.",
  primaryKeyPropertyApiName: "checklistItemId",
  titlePropertyApiName: "checklistItemId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checklistItemId: str(),
    category: str(),
    status: str(),
    severity: str(),
    evidenceUri: str(),
    detectedAt: ts(),
    walkthroughId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupervisionGovernor = defineObject({
  apiName: "SupervisionGovernor",
  displayName: "Construction Supervision Governor",
  pluralDisplayName: "Construction Supervision Governors",
  description: "An independent governance layer that gates robot-proposed actions, requiring human sign-off for high-risk or safety-critical operations.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    policyVersion: str(),
    humanSignoffRequired: bool(),
    lastPolicyUpdate: ts(),
    activeGateCount: int(),
    actorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupervisionActor = defineObject({
  apiName: "SupervisionActor",
  displayName: "Supervision Actor",
  pluralDisplayName: "Supervision Actors",
  description: "A governor-gated actor that proposes actions on behalf of the independent construction supervisor, operating under the supervision governor's constraints.",
  primaryKeyPropertyApiName: "actorId",
  titlePropertyApiName: "actorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    actorId: str(),
    actorState: str(),
    proposedActionCount: int(),
    gatedActionCount: int(),
    lastActiveAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConstructionSite = defineObject({
  apiName: "ConstructionSite",
  displayName: "Construction Site",
  pluralDisplayName: "Construction Sites",
  description: "A physical construction site under supervision, containing zones, equipment, and work phases tracked by the walkthrough robot.",
  primaryKeyPropertyApiName: "siteId",
  titlePropertyApiName: "siteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    siteId: str(),
    siteName: str(),
    currentPhase: str(),
    totalZones: int(),
    lastInspectionAt: ts(),
    isOccupied: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProgressRecord = defineObject({
  apiName: "ProgressRecord",
  displayName: "Progress Record",
  pluralDisplayName: "Progress Records",
  description: "A documentation record of construction progress captured by the walkthrough robot, including photos, measurements, and phase-completion notes.",
  primaryKeyPropertyApiName: "progressRecordId",
  titlePropertyApiName: "progressRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    progressRecordId: str(),
    phaseName: str(),
    completionPercent: dbl(),
    photoUri: str(),
    capturedAt: ts(),
    hasAnomalies: bool(),
    walkthroughId: str(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSiteWalkthroughCovers = defineLink({
  apiName: "siteWalkthroughCovers",
  one: {
    object: objConstructionSite,
    metadata: {
      apiName: "walkthroughs",
      displayName: "walkthroughs",
      pluralDisplayName: "walkthroughs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSiteWalkthrough,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkWalkthroughContains = defineLink({
  apiName: "walkthroughContains",
  one: {
    object: objSiteWalkthrough,
    metadata: {
      apiName: "checklistItems",
      displayName: "checklistItems",
      pluralDisplayName: "checklistItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyChecklistItem,
    metadata: {
      apiName: "walkthrough",
      displayName: "walkthrough",
      pluralDisplayName: "walkthrough",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "walkthroughId",
});

export const linkActorProposesTo = defineLink({
  apiName: "actorProposesTo",
  one: {
    object: objSupervisionActor,
    metadata: {
      apiName: "governedActors",
      displayName: "governedActors",
      pluralDisplayName: "governedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupervisionGovernor,
    metadata: {
      apiName: "governingActor",
      displayName: "governingActor",
      pluralDisplayName: "governingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkWalkthroughDocuments = defineLink({
  apiName: "walkthroughDocuments",
  one: {
    object: objSiteWalkthrough,
    metadata: {
      apiName: "progressRecords",
      displayName: "progressRecords",
      pluralDisplayName: "progressRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProgressRecord,
    metadata: {
      apiName: "walkthrough",
      displayName: "walkthrough",
      pluralDisplayName: "walkthrough",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "walkthroughId",
});

export const linkSiteContains = defineLink({
  apiName: "siteContains",
  one: {
    object: objConstructionSite,
    metadata: {
      apiName: "progressRecords",
      displayName: "progressRecords",
      pluralDisplayName: "progressRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProgressRecord,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const actionInitiateWalkthrough = defineCreateObjectAction({
  objectType: objSiteWalkthrough,
  apiName: "initiate-walkthrough",
  displayName: "Initiate Walkthrough",
  description: "Start a new robot-driven site walkthrough session for a construction site, triggering safety-checklist inspection and progress documentation.",
  status: "active",
  parameterConfiguration: {
    walkthroughId: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    robotId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGateProposedAction = defineCreateObjectAction({
  objectType: objSupervisionGovernor,
  apiName: "gate-proposed-action",
  displayName: "Gate Proposed Action",
  description: "Block or allow a robot-proposed action based on the governor's policy rules, requiring human sign-off for high-risk or safety-critical operations.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    policyVersion: reqStr(),
    humanSignoffRequired: reqBool(),
    lastPolicyUpdate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordSafetyFinding = defineCreateObjectAction({
  objectType: objSafetyChecklistItem,
  apiName: "record-safety-finding",
  displayName: "Record Safety Finding",
  description: "Log a safety finding from the walkthrough robot's inspection, including severity, evidence, and recommended remediation.",
  status: "active",
  parameterConfiguration: {
    checklistItemId: reqStr(),
    category: reqStr(),
    status: reqStr(),
    severity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApprovePhaseCompletion = defineCreateObjectAction({
  objectType: objConstructionSite,
  apiName: "approve-phase-completion",
  displayName: "Approve Phase Completion",
  description: "Sign off on the completion of a construction phase based on the walkthrough robot's progress documentation and safety inspection results.",
  status: "active",
  parameterConfiguration: {
    siteId: reqStr(),
    siteName: reqStr(),
    currentPhase: reqStr(),
    totalZones: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchiveProgressRecord = defineCreateObjectAction({
  objectType: objProgressRecord,
  apiName: "archive-progress-record",
  displayName: "Archive Progress Record",
  description: "Archive a completed progress record to the supervisor's independent audit ledger, ensuring the supervisor retains ownership of inspection and safety records.",
  status: "active",
  parameterConfiguration: {
    progressRecordId: reqStr(),
    phaseName: reqStr(),
    completionPercent: reqDbl(),
    photoUri: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
