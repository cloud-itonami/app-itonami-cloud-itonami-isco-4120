import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeFilingTask {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedRobotId: {
      displayName: 'AssignedRobotId';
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
    estimatedDurationMinutes: {
      displayName: 'EstimatedDurationMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    priorityRank: {
      displayName: 'PriorityRank';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    taskCategory: {
      displayName: 'TaskCategory';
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
  };

  /**
   * The document-handling robot proposes a new filing task for mail sorting, physical filing or meeting-room preparation. The task enters a pending state until the Governor Gate evalua
   */
  export interface Params {
    readonly assignedRobotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedDurationMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly priorityRank: ActionParam.PrimitiveType<'integer'>;

    readonly taskCategory: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * The document-handling robot proposes a new filing task for mail sorting, physical filing or meeting-room preparation. The task enters a pending state until the Governor Gate evalua
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeFilingTask.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeFilingTask.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * The document-handling robot proposes a new filing task for mail sorting, physical filing or meeting-room preparation. The task enters a pending state until the Governor Gate evalua
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assignedRobotId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} estimatedDurationMinutes
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompleted]
 * @param {ActionParam.PrimitiveType<"integer">} priorityRank
 * @param {ActionParam.PrimitiveType<"string">} taskCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeFilingTask extends ActionDefinition<proposeFilingTask.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeFilingTask';
    description: 'The document-handling robot proposes a new filing task for mail sorting, physical filing or meeting-room preparation. The task enters a pending state until the Governor Gate evalua';
    displayName: 'Propose Filing Task';
    modifiedEntities: {
      FilingTask: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeFilingTask.ParamsDefinition;
    rid: 'ri.action.propose-filing-task';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-filing-task';

    signatures: proposeFilingTask.Signatures;
  };
  apiName: 'proposeFilingTask';
  type: 'action';
  unsanitizedApiName: 'propose-filing-task';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeFilingTask: proposeFilingTask = {
  apiName: 'proposeFilingTask',
  type: 'action',
  unsanitizedApiName: 'propose-filing-task',
  osdkMetadata: $osdkMetadata,
};
