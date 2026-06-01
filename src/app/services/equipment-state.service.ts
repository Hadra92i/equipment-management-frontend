import { Injectable, computed, signal } from '@angular/core';
import { Equipment } from '../models/equipment.model';

@Injectable({ providedIn: 'root' })
export class EquipmentStateService {
  readonly equipments = signal<Equipment[]>([]);
  readonly loading = signal(false);

  readonly total = computed(() => this.equipments().length);
  readonly operationalCount = computed(
    () => this.equipments().filter((e) => e.status === 'OPERATIONAL').length,
  );
  readonly maintenanceCount = computed(
    () => this.equipments().filter((e) => e.status === 'MAINTENANCE').length,
  );
  readonly brokenCount = computed(
    () => this.equipments().filter((e) => e.status === 'BROKEN').length,
  );
  readonly oosCount = computed(
    () => this.equipments().filter((e) => e.status === 'OUT_OF_SERVICE').length,
  );

  updateEquipments(list: Equipment[]): void {
    this.equipments.set(list);
  }

  upsertEquipment(updated: Equipment): void {
    this.equipments.update((list) => {
      const idx = list.findIndex((e) => e.id === updated.id);
      if (idx === -1) return [...list, updated];
      const next = [...list];
      next[idx] = updated;
      return next;
    });
  }

  removeEquipment(id: number): void {
    this.equipments.update((list) => list.filter((e) => e.id !== id));
  }
}
