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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-4120 under ADR-2608130100 and ADR-0093.",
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

export const objCorrespondenceRecord = defineObject({
  apiName: "CorrespondenceRecord",
  displayName: "Correspondence Record",
  pluralDisplayName: "Correspondence Records",
  description: "A single piece of incoming or outgoing correspondence managed by the secretarial practice, tracked from receipt through filing and archival.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subjectLine: str(),
    originatingChannel: str(),
    receivedAt: ts(),
    confidentialityLevel: str(),
    isArchived: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFilingTask = defineObject({
  apiName: "FilingTask",
  displayName: "Filing Task",
  pluralDisplayName: "Filing Tasks",
  description: "A discrete document-handling task assigned to the robot for physical filing, mail sorting or meeting-room preparation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskCategory: str(),
    priorityRank: int(),
    estimatedDurationMinutes: int(),
    isCompleted: bool(),
    assignedRobotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorGate = defineObject({
  apiName: "GovernorGate",
  displayName: "Governor Gate",
  pluralDisplayName: "Governor Gates",
  description: "A governance checkpoint that the Secretarial Governor evaluates before allowing a high-risk or safety-critical action to proceed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateLevel: str(),
    requiresHumanSignOff: bool(),
    lastEvaluatedAt: ts(),
    evaluationOutcome: str(),
    auditTrailCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPracticeSchedule = defineObject({
  apiName: "PracticeSchedule",
  displayName: "Practice Schedule",
  pluralDisplayName: "Practice Schedules",
  description: "A scheduling record for the independent secretarial practice, covering appointments, meetings and recurring operational windows.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduleType: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    attendeeCount: int(),
    isRobotManaged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable record in the audit ledger capturing a governance decision, action execution or state transition within the practice.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorIdentity: str(),
    occurredAt: ts(),
    outcomeStatus: str(),
    evidenceHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPracticeIdentity = defineObject({
  apiName: "PracticeIdentity",
  displayName: "Practice Identity",
  pluralDisplayName: "Practice Identitys",
  description: "The identity record for the independent secretarial practice, including operator credentials, governance profile and ISCO-08 4120 classification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iscoCode: str(),
    practiceName: str(),
    licenseType: str(),
    governorProfileId: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCorrespondenceFilingTask = defineLink({
  apiName: "correspondenceFilingTask",
  one: {
    object: objCorrespondenceRecord,
    metadata: {
      apiName: "filingTasks",
      displayName: "filingTasks",
      pluralDisplayName: "filingTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilingTask,
    metadata: {
      apiName: "sourceCorrespondence",
      displayName: "sourceCorrespondence",
      pluralDisplayName: "sourceCorrespondence",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFilingTaskGovernorGate = defineLink({
  apiName: "filingTaskGovernorGate",
  one: {
    object: objFilingTask,
    metadata: {
      apiName: "governorGates",
      displayName: "governorGates",
      pluralDisplayName: "governorGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorGate,
    metadata: {
      apiName: "triggeringTask",
      displayName: "triggeringTask",
      pluralDisplayName: "triggeringTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorGateAuditEntry = defineLink({
  apiName: "governorGateAuditEntry",
  one: {
    object: objGovernorGate,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governorGate",
      displayName: "governorGate",
      pluralDisplayName: "governorGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPracticeIdentitySchedule = defineLink({
  apiName: "practiceIdentitySchedule",
  one: {
    object: objPracticeIdentity,
    metadata: {
      apiName: "practiceSchedules",
      displayName: "practiceSchedules",
      pluralDisplayName: "practiceSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPracticeSchedule,
    metadata: {
      apiName: "owningPractice",
      displayName: "owningPractice",
      pluralDisplayName: "owningPractice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPracticeIdentityCorrespondence = defineLink({
  apiName: "practiceIdentityCorrespondence",
  one: {
    object: objPracticeIdentity,
    metadata: {
      apiName: "correspondenceRecords",
      displayName: "correspondenceRecords",
      pluralDisplayName: "correspondenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCorrespondenceRecord,
    metadata: {
      apiName: "owningPractice",
      displayName: "owningPractice",
      pluralDisplayName: "owningPractice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionProposeFilingTask = defineCreateObjectAction({
  objectType: objFilingTask,
  apiName: "propose-filing-task",
  displayName: "Propose Filing Task",
  description: "The document-handling robot proposes a new filing task for mail sorting, physical filing or meeting-room preparation. The task enters a pending state until the Governor Gate evalua",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskCategory: reqStr(),
    priorityRank: reqInt(),
    estimatedDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorGate = defineCreateObjectAction({
  objectType: objGovernorGate,
  apiName: "approve-governor-gate",
  displayName: "Approve Governor Gate",
  description: "A human operator approves a high-risk or safety-critical action that has been flagged by the Secretarial Governor, recording the approval in the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateLevel: reqStr(),
    requiresHumanSignOff: reqBool(),
    lastEvaluatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchiveCorrespondence = defineCreateObjectAction({
  objectType: objCorrespondenceRecord,
  apiName: "archive-correspondence",
  displayName: "Archive Correspondence",
  description: "Moves a correspondence record to long-term archival storage after all associated filing tasks have been completed and the governor gate has been cleared.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subjectLine: reqStr(),
    originatingChannel: reqStr(),
    receivedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSchedulePracticeEvent = defineCreateObjectAction({
  objectType: objPracticeSchedule,
  apiName: "schedule-practice-event",
  displayName: "Schedule Practice Event",
  description: "Creates a new appointment, meeting or recurring operational window in the practice schedule, optionally triggering robot-managed meeting-room preparation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduleType: reqStr(),
    scheduledStart: reqTs(),
    scheduledEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Appends an immutable entry to the audit ledger capturing a governance decision, action execution or state transition, with cryptographic evidence hashing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorIdentity: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
