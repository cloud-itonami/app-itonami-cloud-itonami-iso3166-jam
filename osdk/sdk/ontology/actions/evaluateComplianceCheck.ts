import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateComplianceCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkCode: {
      displayName: 'CheckCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    checkDescription: {
      displayName: 'CheckDescription';
      multiplicity: false;
      nullable: false;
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
    evaluatedAt: {
      displayName: 'EvaluatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    evidenceRefs: {
      displayName: 'EvidenceRefs';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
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
    verdict: {
      displayName: 'Verdict';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Executes a single Governor compliance check against a filing and records the verdict and evidence.
   */
  export interface Params {
    readonly checkCode: ActionParam.PrimitiveType<'string'>;

    readonly checkDescription: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evaluatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly evidenceRefs?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verdict: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes a single Governor compliance check against a filing and records the verdict and evidence.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateComplianceCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateComplianceCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes a single Governor compliance check against a filing and records the verdict and evidence.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} checkCode
 * @param {ActionParam.PrimitiveType<"string">} checkDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [evaluatedAt]
 * @param {ActionParam.PrimitiveType<"string">} [evidenceRefs]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verdict
 */
export interface evaluateComplianceCheck extends ActionDefinition<evaluateComplianceCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateComplianceCheck';
    description: 'Executes a single Governor compliance check against a filing and records the verdict and evidence.';
    displayName: 'Evaluate Compliance Check';
    modifiedEntities: {
      ComplianceCheck: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateComplianceCheck.ParamsDefinition;
    rid: 'ri.action.evaluate-compliance-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-compliance-check';

    signatures: evaluateComplianceCheck.Signatures;
  };
  apiName: 'evaluateComplianceCheck';
  type: 'action';
  unsanitizedApiName: 'evaluate-compliance-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateComplianceCheck: evaluateComplianceCheck = {
  apiName: 'evaluateComplianceCheck',
  type: 'action',
  unsanitizedApiName: 'evaluate-compliance-check',
  osdkMetadata: $osdkMetadata,
};
