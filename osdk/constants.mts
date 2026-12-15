export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-4120" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-412-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.secretarialpracticeisco4120" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco4120" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Secretarial Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an ISCO-08 4120 secretarial practice where a document-handling robot performs filing, mail sorting and meeting-room preparation under a Secretarial Governor that gates high-risk" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/secretarial-practice-isco-4120-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CorrespondenceRecord": "entityId",
  "FilingTask": "entityId",
  "GovernorGate": "entityId",
  "PracticeSchedule": "entityId",
  "AuditLedgerEntry": "entityId",
  "PracticeIdentity": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "propose-filing-task": {
    "objectType": "FilingTask",
    "primaryKey": "entityId"
  },
  "approve-governor-gate": {
    "objectType": "GovernorGate",
    "primaryKey": "entityId"
  },
  "archive-correspondence": {
    "objectType": "CorrespondenceRecord",
    "primaryKey": "entityId"
  },
  "schedule-practice-event": {
    "objectType": "PracticeSchedule",
    "primaryKey": "entityId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
