export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3123" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-312-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.constructionsupervisionisco3123" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3123" as const;
export const ONTOLOGY_DISPLAY_NAME = "Construction Supervision Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for independent construction site supervision where a walkthrough robot performs safety-checklist inspection and progress documentation under a governor-gated actor model." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/construction-supervision-isco-3123-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SiteWalkthrough": "walkthroughId",
  "SafetyChecklistItem": "checklistItemId",
  "SupervisionGovernor": "governorId",
  "SupervisionActor": "actorId",
  "ConstructionSite": "siteId",
  "ProgressRecord": "progressRecordId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-walkthrough": {
    "objectType": "SiteWalkthrough",
    "primaryKey": "walkthroughId"
  },
  "gate-proposed-action": {
    "objectType": "SupervisionGovernor",
    "primaryKey": "governorId"
  },
  "record-safety-finding": {
    "objectType": "SafetyChecklistItem",
    "primaryKey": "checklistItemId"
  },
  "approve-phase-completion": {
    "objectType": "ConstructionSite",
    "primaryKey": "siteId"
  },
  "archive-progress-record": {
    "objectType": "ProgressRecord",
    "primaryKey": "progressRecordId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
