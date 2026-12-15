import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PreservationShop } from './PreservationShop.js';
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

export namespace SupplyOrder {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'expectedDelivery'
    | 'governanceStatus'
    | 'isFulfilled'
    | 'itemCategory'
    | 'orderId'
    | 'quantityUnits'
    | 'shopId'
    | 'supplierName'
    | 'unitPrice'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly receivingShop: $SingleLinkAccessor<PreservationShop>;
  }

  export interface Props {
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExpectedDelivery'
     */
    readonly expectedDelivery: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsFulfilled'
     */
    readonly isFulfilled: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ItemCategory'
     */
    readonly itemCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrderId'
     */
    readonly orderId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'QuantityUnits'
     */
    readonly quantityUnits: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShopId'
     */
    readonly shopId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SupplierName'
     */
    readonly supplierName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnitPrice'
     */
    readonly unitPrice: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SupplyOrder, SupplyOrder.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SupplyOrder.Props = keyof SupplyOrder.Props,
  > = $Osdk.Instance<SupplyOrder, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SupplyOrder.Props = keyof SupplyOrder.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SupplyOrder extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SupplyOrder';
  primaryKeyApiName: 'orderId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SupplyOrder.ObjectSet;
    props: SupplyOrder.Props;
    linksType: SupplyOrder.Links;
    strictProps: SupplyOrder.StrictProps;
    requiredProps: 'orderId';
    apiName: 'SupplyOrder';
    description: 'A procurement or delivery order for raw fruit, vegetable, or related inputs to a preservation shop.';
    displayName: 'Supply Order';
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
      receivingShop: $ObjectMetadata.Link<PreservationShop, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'orderId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExpectedDelivery'
       */
      expectedDelivery: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsFulfilled'
       */
      isFulfilled: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ItemCategory'
       */
      itemCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrderId'
       */
      orderId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuantityUnits'
       */
      quantityUnits: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShopId'
       */
      shopId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SupplierName'
       */
      supplierName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnitPrice'
       */
      unitPrice: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.SupplyOrder';
    status: 'ACTIVE';
    titleProperty: 'orderId';
    type: 'object';
    visibility: undefined;
  };
}

export const SupplyOrder = {
  type: 'object',
  apiName: 'SupplyOrder',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'orderId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SupplyOrder',
  },
} satisfies SupplyOrder & { internalDoNotUseMetadata: { rid: string } } as SupplyOrder;
