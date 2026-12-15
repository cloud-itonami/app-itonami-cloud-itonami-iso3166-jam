import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerMarketEntryFiling {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    companiesOfficeStatus: {
      displayName: 'CompaniesOfficeStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filingPhase: {
      displayName: 'FilingPhase';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    filingReference: {
      displayName: 'FilingReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ppcRegistrationStatus: {
      displayName: 'PpcRegistrationStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    tenderValueJmd: {
      displayName: 'TenderValueJmd';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new market-entry filing at the filing/draft phase, capturing tender value and participant details.
   */
  export interface Params {
    readonly companiesOfficeStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filingPhase?: ActionParam.PrimitiveType<'string'> | null;

    readonly filingReference: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ppcRegistrationStatus: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly tenderValueJmd: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new market-entry filing at the filing/draft phase, capturing tender value and participant details.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerMarketEntryFiling.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerMarketEntryFiling.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new market-entry filing at the filing/draft phase, capturing tender value and participant details.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [companiesOfficeStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [filingPhase]
 * @param {ActionParam.PrimitiveType<"string">} filingReference
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} ppcRegistrationStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"double">} tenderValueJmd
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerMarketEntryFiling extends ActionDefinition<registerMarketEntryFiling.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMarketEntryFiling';
    description: 'Creates a new market-entry filing at the filing/draft phase, capturing tender value and participant details.';
    displayName: 'Register Market-Entry Filing';
    modifiedEntities: {
      MarketEntryFiling: {
        created: true;
        modified: false;
      };
    };
    parameters: registerMarketEntryFiling.ParamsDefinition;
    rid: 'ri.action.register-market-entry-filing';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-market-entry-filing';

    signatures: registerMarketEntryFiling.Signatures;
  };
  apiName: 'registerMarketEntryFiling';
  type: 'action';
  unsanitizedApiName: 'register-market-entry-filing';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerMarketEntryFiling: registerMarketEntryFiling = {
  apiName: 'registerMarketEntryFiling',
  type: 'action',
  unsanitizedApiName: 'register-market-entry-filing',
  osdkMetadata: $osdkMetadata,
};
