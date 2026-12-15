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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-jam under ADR-2608130100 and ADR-0093.",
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

export const objMarketEntryFiling = defineObject({
  apiName: "MarketEntryFiling",
  displayName: "Market-Entry Filing",
  pluralDisplayName: "Market-Entry Filings",
  description: "A single market-entry filing submitted by a prospective GOJ tender participant, tracked through the intake-advise-govern-decide-commit lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filingReference: str(),
    tenderValueJmd: dbl(),
    ppcRegistrationStatus: str(),
    companiesOfficeStatus: str(),
    filingPhase: str(),
    submittedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceCheck = defineObject({
  apiName: "ComplianceCheck",
  displayName: "Governor Compliance Check",
  pluralDisplayName: "Governor Compliance Checks",
  description: "A single check executed by the Market-Entry Compliance Governor against a filing, producing a pass/fail verdict with evidence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkCode: str(),
    checkDescription: str(),
    verdict: str(),
    evidenceRefs: str(),
    evaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFilingPhaseGate = defineObject({
  apiName: "FilingPhaseGate",
  displayName: "Phase Rollout Gate",
  pluralDisplayName: "Phase Rollout Gates",
  description: "A phase-gate definition (0 through 3) controlling whether filings at a given phase may auto-commit or require manual approval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseNumber: int(),
    phaseLabel: str(),
    autoCommitAllowed: bool(),
    approvalRequired: bool(),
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
  description: "An append-only immutable record in the audit ledger capturing state transitions, decisions, and approvals.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventCode: str(),
    actorId: str(),
    payloadHash: str(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementRegulation = defineObject({
  apiName: "ProcurementRegulation",
  displayName: "Procurement Regulation",
  pluralDisplayName: "Procurement Regulations",
  description: "A statutory or regulatory provision from Jamaica's Public Procurement Act 2015 or related legislation that governs a compliance check.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regulationCode: str(),
    regulationTitle: str(),
    thresholdJmd: dbl(),
    issuingAuthority: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFilingParticipant = defineObject({
  apiName: "FilingParticipant",
  displayName: "Filing Participant",
  pluralDisplayName: "Filing Participants",
  description: "An entity (company or individual) that submits a market-entry filing to the GOJ procurement system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    participantName: str(),
    companiesOfficeNumber: str(),
    ppcRegistrationNumber: str(),
    registrationDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFilingHasComplianceCheck = defineLink({
  apiName: "filingHasComplianceCheck",
  one: {
    object: objMarketEntryFiling,
    metadata: {
      apiName: "complianceChecks",
      displayName: "complianceChecks",
      pluralDisplayName: "complianceChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceCheck,
    metadata: {
      apiName: "filing",
      displayName: "filing",
      pluralDisplayName: "filing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplianceCheckGovernedByRegulation = defineLink({
  apiName: "complianceCheckGovernedByRegulation",
  one: {
    object: objComplianceCheck,
    metadata: {
      apiName: "governingRegulations",
      displayName: "governingRegulations",
      pluralDisplayName: "governingRegulations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRegulation,
    metadata: {
      apiName: "complianceChecks",
      displayName: "complianceChecks",
      pluralDisplayName: "complianceChecks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFilingSubmittedByParticipant = defineLink({
  apiName: "filingSubmittedByParticipant",
  one: {
    object: objMarketEntryFiling,
    metadata: {
      apiName: "filings",
      displayName: "filings",
      pluralDisplayName: "filings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilingParticipant,
    metadata: {
      apiName: "filing",
      displayName: "filing",
      pluralDisplayName: "filing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFilingPhaseGateControlsFiling = defineLink({
  apiName: "filingPhaseGateControlsFiling",
  one: {
    object: objFilingPhaseGate,
    metadata: {
      apiName: "controlledFilings",
      displayName: "controlledFilings",
      pluralDisplayName: "controlledFilings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryFiling,
    metadata: {
      apiName: "phaseGate",
      displayName: "phaseGate",
      pluralDisplayName: "phaseGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFilingHasAuditLedgerEntry = defineLink({
  apiName: "filingHasAuditLedgerEntry",
  one: {
    object: objMarketEntryFiling,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "filing",
      displayName: "filing",
      pluralDisplayName: "filing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterMarketEntryFiling = defineCreateObjectAction({
  objectType: objMarketEntryFiling,
  apiName: "register-market-entry-filing",
  displayName: "Register Market-Entry Filing",
  description: "Creates a new market-entry filing at the filing/draft phase, capturing tender value and participant details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filingReference: reqStr(),
    tenderValueJmd: reqDbl(),
    ppcRegistrationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitFilingForGovernorReview = defineCreateObjectAction({
  objectType: objMarketEntryFiling,
  apiName: "submit-filing-for-governor-review",
  displayName: "Submit Filing for Governor Review",
  description: "Transitions a filing from filing/draft to filing/submit, triggering the seven-check Governor evaluation pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filingReference: reqStr(),
    tenderValueJmd: reqDbl(),
    ppcRegistrationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveFilingCommit = defineCreateObjectAction({
  objectType: objMarketEntryFiling,
  apiName: "approve-filing-commit",
  displayName: "Approve Filing Commit",
  description: "Manually approves a held filing for commit when auto-commit is blocked by the phase gate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filingReference: reqStr(),
    tenderValueJmd: reqDbl(),
    ppcRegistrationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-ledger-entry",
  displayName: "Record Audit Ledger Entry",
  description: "Appends an immutable entry to the audit ledger capturing a state transition or decision event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventCode: reqStr(),
    actorId: reqStr(),
    payloadHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateComplianceCheck = defineCreateObjectAction({
  objectType: objComplianceCheck,
  apiName: "evaluate-compliance-check",
  displayName: "Evaluate Compliance Check",
  description: "Executes a single Governor compliance check against a filing and records the verdict and evidence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkCode: reqStr(),
    checkDescription: reqStr(),
    verdict: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
