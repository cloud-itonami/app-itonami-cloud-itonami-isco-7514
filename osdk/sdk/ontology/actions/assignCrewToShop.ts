import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignCrewToShop {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    crewId: {
      displayName: 'CrewId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    crewName: {
      displayName: 'CrewName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    memberCount: {
      displayName: 'MemberCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    safetyCertified: {
      displayName: 'SafetyCertified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    shiftEnd: {
      displayName: 'ShiftEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    shiftStart: {
      displayName: 'ShiftStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    shopId: {
      displayName: 'ShopId';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Link a preservation crew to a shop and validate safety certification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crewId: ActionParam.PrimitiveType<'string'>;

    readonly crewName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly memberCount: ActionParam.PrimitiveType<'integer'>;

    readonly safetyCertified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly shiftEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly shiftStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly shopId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Link a preservation crew to a shop and validate safety certification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignCrewToShop.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignCrewToShop.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Link a preservation crew to a shop and validate safety certification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} crewId
 * @param {ActionParam.PrimitiveType<"string">} crewName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} memberCount
 * @param {ActionParam.PrimitiveType<"boolean">} [safetyCertified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [shiftEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} shiftStart
 * @param {ActionParam.PrimitiveType<"string">} [shopId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignCrewToShop extends ActionDefinition<assignCrewToShop.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignCrewToShop';
    description: 'Link a preservation crew to a shop and validate safety certification.';
    displayName: 'Assign Crew to Shop';
    modifiedEntities: {
      PreservationCrew: {
        created: true;
        modified: false;
      };
    };
    parameters: assignCrewToShop.ParamsDefinition;
    rid: 'ri.action.assign-crew-to-shop';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-crew-to-shop';

    signatures: assignCrewToShop.Signatures;
  };
  apiName: 'assignCrewToShop';
  type: 'action';
  unsanitizedApiName: 'assign-crew-to-shop';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignCrewToShop: assignCrewToShop = {
  apiName: 'assignCrewToShop',
  type: 'action',
  unsanitizedApiName: 'assign-crew-to-shop',
  osdkMetadata: $osdkMetadata,
};
