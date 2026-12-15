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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7514 under ADR-2608130100 and ADR-0093.",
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

export const objPreservationShop = defineObject({
  apiName: "PreservationShop",
  displayName: "Preservation Shop",
  pluralDisplayName: "Preservation Shops",
  description: "A physical preservation-shop facility where fruit and vegetable processing occurs.",
  primaryKeyPropertyApiName: "shopId",
  titlePropertyApiName: "shopId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shopId: str(),
    shopName: str(),
    regionCode: str(),
    capacityPerDay: int(),
    isActive: bool(),
    lastInspection: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPreservationCrew = defineObject({
  apiName: "PreservationCrew",
  displayName: "Preservation Crew",
  pluralDisplayName: "Preservation Crews",
  description: "A group of workers assigned to a preservation shop for scheduling and task execution.",
  primaryKeyPropertyApiName: "crewId",
  titlePropertyApiName: "crewId",
  implementsInterfaces: interfaceMapping,
  properties: {
    crewId: str(),
    crewName: str(),
    memberCount: int(),
    shiftStart: ts(),
    shiftEnd: ts(),
    safetyCertified: bool(),
    shopId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A procurement or delivery order for raw fruit, vegetable, or related inputs to a preservation shop.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    supplierName: str(),
    itemCategory: str(),
    quantityUnits: int(),
    unitPrice: dbl(),
    expectedDelivery: ts(),
    isFulfilled: bool(),
    shopId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoordinationTask = defineObject({
  apiName: "CoordinationTask",
  displayName: "Coordination Task",
  pluralDisplayName: "Coordination Tasks",
  description: "A discrete scheduling or logistics task managed by the preservation-shop coordination robot.",
  primaryKeyPropertyApiName: "taskId",
  titlePropertyApiName: "taskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskId: str(),
    taskType: str(),
    priority: int(),
    assignedCrewId: str(),
    estimatedDurationMin: int(),
    status: str(),
    crewId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An auditable decision record produced by the PreserveCoordGovernor under the itonami actor pattern.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionOutcome: str(),
    governorVersion: str(),
    physicsScore: dbl(),
    requiresApproval: bool(),
    decidedAt: ts(),
    taskId: str(),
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
  description: "An immutable append-only record in the audit ledger for traceability of all governed actions.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actorId: str(),
    actionType: str(),
    payloadHash: str(),
    recordedAt: ts(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkShopHasCrew = defineLink({
  apiName: "shopHasCrew",
  one: {
    object: objPreservationShop,
    metadata: {
      apiName: "crewMembers",
      displayName: "crewMembers",
      pluralDisplayName: "crewMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPreservationCrew,
    metadata: {
      apiName: "operatingShop",
      displayName: "operatingShop",
      pluralDisplayName: "operatingShop",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "shopId",
});

export const linkCrewAssignedToTask = defineLink({
  apiName: "crewAssignedToTask",
  one: {
    object: objPreservationCrew,
    metadata: {
      apiName: "assignedTasks",
      displayName: "assignedTasks",
      pluralDisplayName: "assignedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoordinationTask,
    metadata: {
      apiName: "assigningCrew",
      displayName: "assigningCrew",
      pluralDisplayName: "assigningCrew",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "crewId",
});

export const linkShopReceivesSupply = defineLink({
  apiName: "shopReceivesSupply",
  one: {
    object: objPreservationShop,
    metadata: {
      apiName: "incomingOrders",
      displayName: "incomingOrders",
      pluralDisplayName: "incomingOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyOrder,
    metadata: {
      apiName: "receivingShop",
      displayName: "receivingShop",
      pluralDisplayName: "receivingShop",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "shopId",
});

export const linkTaskProducesDecision = defineLink({
  apiName: "taskProducesDecision",
  one: {
    object: objCoordinationTask,
    metadata: {
      apiName: "resultingDecisions",
      displayName: "resultingDecisions",
      pluralDisplayName: "resultingDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "sourceTask",
      displayName: "sourceTask",
      pluralDisplayName: "sourceTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "taskId",
});

export const linkDecisionLoggedInLedger = defineLink({
  apiName: "decisionLoggedInLedger",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "loggedDecision",
      displayName: "loggedDecision",
      pluralDisplayName: "loggedDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const actionRegisterPreservationShop = defineCreateObjectAction({
  objectType: objPreservationShop,
  apiName: "register-preservation-shop",
  displayName: "Register Preservation Shop",
  description: "Create a new preservation shop record with initial capacity and inspection data.",
  status: "active",
  parameterConfiguration: {
    shopId: reqStr(),
    shopName: reqStr(),
    regionCode: reqStr(),
    capacityPerDay: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignCrewToShop = defineCreateObjectAction({
  objectType: objPreservationCrew,
  apiName: "assign-crew-to-shop",
  displayName: "Assign Crew to Shop",
  description: "Link a preservation crew to a shop and validate safety certification.",
  status: "active",
  parameterConfiguration: {
    crewId: reqStr(),
    crewName: reqStr(),
    memberCount: reqInt(),
    shiftStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "submit-supply-order",
  displayName: "Submit Supply Order",
  description: "Create a new supply order for produce inputs with pricing and delivery expectations.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    supplierName: reqStr(),
    itemCategory: reqStr(),
    quantityUnits: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateCoordinationTask = defineCreateObjectAction({
  objectType: objCoordinationTask,
  apiName: "escalate-coordination-task",
  displayName: "Escalate Coordination Task",
  description: "Flag a task for human-in-the-loop review when the governor cannot auto-decide.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    taskType: reqStr(),
    priority: reqInt(),
    assignedCrewId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Append a governor decision with physics score and approval requirement.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionOutcome: reqStr(),
    governorVersion: reqStr(),
    physicsScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Write an immutable audit entry capturing actor, action type, and payload hash.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    actorId: reqStr(),
    actionType: reqStr(),
    payloadHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
