export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7514" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-751-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.preservecoordisco7514" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7514" as const;
export const ONTOLOGY_DISPLAY_NAME = "Preservation Shop Scheduling & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 7514 (Fruit, Vegetable and Related Preservers) covering preservation-shop crew scheduling, supply-chain coordination, and governor-gated decision records." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/preserve-coord-isco-7514-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PreservationShop": "shopId",
  "PreservationCrew": "crewId",
  "SupplyOrder": "orderId",
  "CoordinationTask": "taskId",
  "GovernorDecision": "decisionId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "register-preservation-shop": {
    "objectType": "PreservationShop",
    "primaryKey": "shopId"
  },
  "assign-crew-to-shop": {
    "objectType": "PreservationCrew",
    "primaryKey": "crewId"
  },
  "submit-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "orderId"
  },
  "escalate-coordination-task": {
    "objectType": "CoordinationTask",
    "primaryKey": "taskId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
