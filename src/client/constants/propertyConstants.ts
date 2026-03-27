/**
 * propertyConstants.ts
 * Single source of truth for property types and operation types.
 * Used by: Home (search), PropertyWizard (create), backend schema.
 */

export const PROPERTY_TYPES = [
  'Casas',
  'Lotes',
  'Finca',
  'Condominios Horizontal',
  'Condominios Vertical',
  'Complejos de Apartamentos',
  'Comercial Alquileres',
  'Comercial Ventas',
] as const;

export const OPERATION_TYPES = ['Venta', 'Alquiler'] as const;

export type PropertyType = typeof PROPERTY_TYPES[number];
export type OperationType = typeof OPERATION_TYPES[number];
