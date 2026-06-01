import { Component, input, output, signal } from '@angular/core';
import { Equipment, EquipmentStatus, STATUS_CSS_CLASS, STATUS_LABELS } from '../../models/equipment.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-equipment-list',
  imports: [RouterLink],
  templateUrl: './equipment-list.component.html',
  styleUrl: './equipment-list.component.scss',
})
export class EquipmentList {
  readonly equipments = input<Equipment[]>([]);
  readonly loading = input(false);

  readonly statusChanged = output<{ id: number; status: EquipmentStatus }>();
  readonly deleted = output<number>();

  protected readonly statusLabels = STATUS_LABELS;
  protected readonly statusCssClass = STATUS_CSS_CLASS;

  protected readonly pendingDelete = signal<number | null>(null);

  protected readonly pendingStatusChange = signal<Equipment | null>(null);

  openStatusModal(equip: Equipment): void {
    this.pendingStatusChange.set(equip);
  }

  closeStatusModal(): void {
    this.pendingStatusChange.set(null);
  }

  confirmStatusChange(status: EquipmentStatus): void {
    const equip = this.pendingStatusChange();
    if (equip && equip.status !== status) {
      this.statusChanged.emit({ id: equip.id, status });
    }
    this.pendingStatusChange.set(null);
  }

  onStatusChanged(id: number, status: EquipmentStatus): void {
    this.statusChanged.emit({ id, status });
  }

  confirmDelete(id: number): void {
    this.pendingDelete.set(id);
  }

  cancelDelete(): void {
    this.pendingDelete.set(null);
  }

  doDelete(id: number): void {
    this.pendingDelete.set(null);
    this.deleted.emit(id);
  }

  formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  }

  getAccentClass(status: EquipmentStatus): string {
    const map: Record<EquipmentStatus, string> = {
      OPERATIONAL: 'accent-operational',
      MAINTENANCE: 'accent-maintenance',
      BROKEN: 'accent-broken',
      OUT_OF_SERVICE: 'accent-oos',
    };
    return map[status];
  }
}
