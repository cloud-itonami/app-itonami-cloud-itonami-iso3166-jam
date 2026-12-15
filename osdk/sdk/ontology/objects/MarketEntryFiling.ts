import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ComplianceCheck } from './ComplianceCheck.js';
import type { FilingParticipant } from './FilingParticipant.js';
import type { FilingPhaseGate } from './FilingPhaseGate.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MarketEntryFiling {
  export type PropertyKeys =
    | 'companiesOfficeStatus'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'filingPhase'
    | 'filingReference'
    | 'governanceStatus'
    | 'ppcRegistrationStatus'
    | 'submittedAt'
    | 'tenderValueJmd'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly auditLedgerEntries: AuditLedgerEntry.ObjectSet;
    readonly complianceChecks: ComplianceCheck.ObjectSet;
    readonly filings: FilingParticipant.ObjectSet;
    readonly phaseGate: $SingleLinkAccessor<FilingPhaseGate>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CompaniesOfficeStatus'
     */
    readonly companiesOfficeStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FilingPhase'
     */
    readonly filingPhase: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FilingReference'
     */
    readonly filingReference: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PpcRegistrationStatus'
     */
    readonly ppcRegistrationStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmittedAt'
     */
    readonly submittedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TenderValueJmd'
     */
    readonly tenderValueJmd: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MarketEntryFiling, MarketEntryFiling.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MarketEntryFiling.Props = keyof MarketEntryFiling.Props,
  > = $Osdk.Instance<MarketEntryFiling, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MarketEntryFiling.Props = keyof MarketEntryFiling.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MarketEntryFiling extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MarketEntryFiling';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MarketEntryFiling.ObjectSet;
    props: MarketEntryFiling.Props;
    linksType: MarketEntryFiling.Links;
    strictProps: MarketEntryFiling.StrictProps;
    requiredProps: 'entityId';
    apiName: 'MarketEntryFiling';
    description: 'A single market-entry filing submitted by a prospective GOJ tender participant, tracked through the intake-advise-govern-decide-commit lifecycle.';
    displayName: 'Market-Entry Filing';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      auditLedgerEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
      complianceChecks: $ObjectMetadata.Link<ComplianceCheck, true>;
      filings: $ObjectMetadata.Link<FilingParticipant, true>;
      phaseGate: $ObjectMetadata.Link<FilingPhaseGate, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CompaniesOfficeStatus'
       */
      companiesOfficeStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FilingPhase'
       */
      filingPhase: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FilingReference'
       */
      filingReference: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PpcRegistrationStatus'
       */
      ppcRegistrationStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmittedAt'
       */
      submittedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TenderValueJmd'
       */
      tenderValueJmd: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MarketEntryFiling';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MarketEntryFiling = {
  type: 'object',
  apiName: 'MarketEntryFiling',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MarketEntryFiling',
  },
} satisfies MarketEntryFiling & { internalDoNotUseMetadata: { rid: string } } as MarketEntryFiling;
