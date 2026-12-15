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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2619 under ADR-2608130100 and ADR-0093.",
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

export const objCertificationRecord = defineObject({
  apiName: "CertificationRecord",
  displayName: "Certification Record",
  pluralDisplayName: "Certification Records",
  description: "A notarization or certification artifact produced by the practice, tracked through the governor-gated actor pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentHash: str(),
    certificationType: str(),
    issuedAt: ts(),
    status: str(),
    governorDecision: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceActorRun = defineObject({
  apiName: "ComplianceActorRun",
  displayName: "Compliance Actor Run",
  pluralDisplayName: "Compliance Actor Runs",
  description: "A single execution of the LegalComplianceActor state graph (intake → advise → govern → decide → commit/escalate/hold).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runId: str(),
    currentState: str(),
    startedAt: ts(),
    completedAt: ts(),
    humanApprovalRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysicalStampingOperation = defineObject({
  apiName: "PhysicalStampingOperation",
  displayName: "Physical Stamping Operation",
  pluralDisplayName: "Physical Stamping Operations",
  description: "A robotics-driven physical stamping or binding operation performed by the certification-support robot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationId: str(),
    robotId: str(),
    stampCount: int(),
    measuredForce: dbl(),
    executedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A policy rule enforced by the LegalComplianceGovernor to gate actor decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyId: str(),
    ruleType: str(),
    thresholdValue: dbl(),
    isActive: bool(),
    lastModifiedAt: ts(),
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
  description: "An immutable entry in the audit ledger recording state transitions and decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryId: str(),
    eventType: str(),
    recordedAt: ts(),
    actorId: str(),
    payloadHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentityCredential = defineObject({
  apiName: "IdentityCredential",
  displayName: "Identity Credential",
  pluralDisplayName: "Identity Credentials",
  description: "An identity credential used for authentication and authorization within the practice.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    credentialId: str(),
    credentialType: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    isRevoked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCertificationRecordHasActorRun = defineLink({
  apiName: "certificationRecordHasActorRun",
  one: {
    object: objCertificationRecord,
    metadata: {
      apiName: "actorRuns",
      displayName: "actorRuns",
      pluralDisplayName: "actorRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceActorRun,
    metadata: {
      apiName: "certificationRecord",
      displayName: "certificationRecord",
      pluralDisplayName: "certificationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplianceActorRunExecutedOperation = defineLink({
  apiName: "complianceActorRunExecutedOperation",
  one: {
    object: objComplianceActorRun,
    metadata: {
      apiName: "stampingOperations",
      displayName: "stampingOperations",
      pluralDisplayName: "stampingOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhysicalStampingOperation,
    metadata: {
      apiName: "complianceActorRun",
      displayName: "complianceActorRun",
      pluralDisplayName: "complianceActorRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorPolicyGatesActorRun = defineLink({
  apiName: "governorPolicyGatesActorRun",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "gatedActorRuns",
      displayName: "gatedActorRuns",
      pluralDisplayName: "gatedActorRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceActorRun,
    metadata: {
      apiName: "governorPolicy",
      displayName: "governorPolicy",
      pluralDisplayName: "governorPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplianceActorRunProducedLedgerEntry = defineLink({
  apiName: "complianceActorRunProducedLedgerEntry",
  one: {
    object: objComplianceActorRun,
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
      apiName: "complianceActorRun",
      displayName: "complianceActorRun",
      pluralDisplayName: "complianceActorRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIdentityCredentialAuthorizesOperation = defineLink({
  apiName: "identityCredentialAuthorizesOperation",
  one: {
    object: objIdentityCredential,
    metadata: {
      apiName: "authorizedOperations",
      displayName: "authorizedOperations",
      pluralDisplayName: "authorizedOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhysicalStampingOperation,
    metadata: {
      apiName: "identityCredential",
      displayName: "identityCredential",
      pluralDisplayName: "identityCredential",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionInitiateCertificationRun = defineCreateObjectAction({
  objectType: objComplianceActorRun,
  apiName: "initiate-certification-run",
  displayName: "Initiate Certification Run",
  description: "Start a new compliance actor run for a certification request, entering the :intake state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runId: reqStr(),
    currentState: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveEscalation = defineCreateObjectAction({
  objectType: objComplianceActorRun,
  apiName: "approve-escalation",
  displayName: "Approve Escalation",
  description: "Human-in-the-loop approval of an escalated actor run, allowing it to proceed to :commit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runId: reqStr(),
    currentState: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionHoldActorRun = defineCreateObjectAction({
  objectType: objComplianceActorRun,
  apiName: "hold-actor-run",
  displayName: "Hold Actor Run",
  description: "Place an actor run into :hold state due to a hard governor gate violation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runId: reqStr(),
    currentState: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteStampingOperation = defineCreateObjectAction({
  objectType: objPhysicalStampingOperation,
  apiName: "execute-stamping-operation",
  displayName: "Execute Stamping Operation",
  description: "Trigger the physical-AI bot to perform a stamping or binding operation under governor approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationId: reqStr(),
    robotId: reqStr(),
    stampCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeIdentityCredential = defineCreateObjectAction({
  objectType: objIdentityCredential,
  apiName: "revoke-identity-credential",
  displayName: "Revoke Identity Credential",
  description: "Revoke an identity credential, preventing further authorized operations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    credentialId: reqStr(),
    credentialType: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
