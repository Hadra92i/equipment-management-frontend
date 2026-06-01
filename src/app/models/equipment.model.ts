export type EquipmentStatus = 'OPERATIONAL' | 'MAINTENANCE' | 'BROKEN' | 'OUT_OF_SERVICE';

export const EQUIPMENT_STATUSES: EquipmentStatus[] = [
  'OPERATIONAL',
  'MAINTENANCE',
  'BROKEN',
  'OUT_OF_SERVICE',
];

export const STATUS_LABELS: Record<EquipmentStatus, string> = {
  OPERATIONAL: 'Operational',
  MAINTENANCE: 'Maintenance',
  BROKEN: 'Broken',
  OUT_OF_SERVICE: 'Out of Service',
};

export const STATUS_CSS_CLASS: Record<EquipmentStatus, string> = {
  OPERATIONAL: 'status-operational',
  MAINTENANCE: 'status-maintenance',
  BROKEN: 'status-broken',
  OUT_OF_SERVICE: 'status-oos',
};

export interface Equipment {
  id: number;
  name: string;
  type: string;
  location: string;
  status: EquipmentStatus;
  broken: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface EquipmentRequest {
  name: string;
  type: string;
  location: string;
  status: EquipmentStatus;
}

export interface StatusUpdateRequest {
  status: EquipmentStatus;
}

export interface Alert {
  equipmentId: number;
  equipmentName: string;
  location: string;
  message: string;
  alertTime: string;
}

export interface StatusHistoryEntry {
  id: number;
  equipmentId: number;
  equipmentName: string;
  oldStatus: EquipmentStatus | null;
  newStatus: EquipmentStatus;
  changedAt: string;
}

export interface StatusUpdateResponse {
  equipment: Equipment;
  alert: Alert | null;
  historyEntry: StatusHistoryEntry;
}
