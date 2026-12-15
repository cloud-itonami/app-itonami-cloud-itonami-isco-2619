export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2619" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-261-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.legalcompliancepractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2619" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Legal Support & Compliance Practice" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an ISCO-08 2619 legal support and compliance practice where a governor-gated actor manages document notarization, certification records, and physical stamping operations." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/legal-compliance-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CertificationRecord": "entityId",
  "ComplianceActorRun": "entityId",
  "PhysicalStampingOperation": "entityId",
  "GovernorPolicy": "entityId",
  "AuditLedgerEntry": "entityId",
  "IdentityCredential": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-certification-run": {
    "objectType": "ComplianceActorRun",
    "primaryKey": "entityId"
  },
  "approve-escalation": {
    "objectType": "ComplianceActorRun",
    "primaryKey": "entityId"
  },
  "hold-actor-run": {
    "objectType": "ComplianceActorRun",
    "primaryKey": "entityId"
  },
  "execute-stamping-operation": {
    "objectType": "PhysicalStampingOperation",
    "primaryKey": "entityId"
  },
  "revoke-identity-credential": {
    "objectType": "IdentityCredential",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
