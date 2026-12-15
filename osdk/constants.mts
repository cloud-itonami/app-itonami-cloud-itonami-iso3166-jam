export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-jam" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.jammarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Jam" as const;
export const ONTOLOGY_DISPLAY_NAME = "Jamaica Public-Sector Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Jamaica's public-procurement market-entry compliance pipeline, modelling the seven-check Governor, phase-gated filing lifecycle, and append-only audit ledger for GOJ tender participants." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/jam-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketEntryFiling": "entityId",
  "ComplianceCheck": "entityId",
  "FilingPhaseGate": "entityId",
  "AuditLedgerEntry": "entityId",
  "ProcurementRegulation": "entityId",
  "FilingParticipant": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-market-entry-filing": {
    "objectType": "MarketEntryFiling",
    "primaryKey": "entityId"
  },
  "submit-filing-for-governor-review": {
    "objectType": "MarketEntryFiling",
    "primaryKey": "entityId"
  },
  "approve-filing-commit": {
    "objectType": "MarketEntryFiling",
    "primaryKey": "entityId"
  },
  "record-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "evaluate-compliance-check": {
    "objectType": "ComplianceCheck",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
