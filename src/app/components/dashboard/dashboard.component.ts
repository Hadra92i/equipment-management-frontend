import { Component, OnInit, computed, inject, signal } from '@angular/core';
import {
  EQUIPMENT_STATUSES,
  Equipment,
  EquipmentStatus,
  STATUS_LABELS,
} from '../../models/equipment.model';
import { EquipmentService } from '../../services/equipment.service';
import { EquipmentStateService } from '../../services/equipment-state.service';
import { AlertService } from '../../services/alert.service';
import { EquipmentList } from '../equipment-list/equipment-list.component';
import { EquipmentForm } from '../equipment-form/equipment-form.component';

@Component({
  selector: 'app-dashboard',
  imports: [EquipmentList, EquipmentForm],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class Dashboard implements OnInit {
  private readonly equipmentService = inject(EquipmentService);
  protected readonly state = inject(EquipmentStateService);
  private readonly alertService = inject(AlertService);

  protected readonly statuses = EQUIPMENT_STATUSES;
  protected readonly statusLabels = STATUS_LABELS;

  protected readonly searchQuery = signal('');
  protected readonly activeFilter = signal<EquipmentStatus | null>(null);
  protected readonly showForm = signal(false);
  protected readonly error = signal<string | null>(null);

  protected readonly filteredEquipments = computed(() => {
    let list = this.state.equipments();
    const q = this.searchQuery().toLowerCase().trim();
    const filter = this.activeFilter();

    if (filter) list = list.filter((e) => e.status === filter);
    if (q) {
      list = list.filter(
        (e) =>
          e.name.toLowerCase().includes(q) ||
          e.type.toLowerCase().includes(q) ||
          e.location.toLowerCase().includes(q),
      );
    }
    return list;
  });

  ngOnInit(): void {
    this.loadEquipments();
  }

  loadEquipments(): void {
    this.state.loading.set(true);
    this.error.set(null);
    this.equipmentService.getAllEquipments().subscribe({
      next: (list) => {
        this.state.updateEquipments(list);
        this.state.loading.set(false);
      },
      error: () => {
        this.state.loading.set(false);
        this.error.set('Could not connect to the server. Make sure the backend is running on port 8081.');
      },
    });
  }

  onSearch(event: Event): void {
    this.searchQuery.set((event.target as HTMLInputElement).value);
  }

  setFilter(status: EquipmentStatus | null): void {
    this.activeFilter.set(status);
  }

  openForm(): void {
    this.showForm.set(true);
  }

  onEquipmentCreated(equipment: Equipment): void {
    this.state.upsertEquipment(equipment);
    this.showForm.set(false);
  }

  onFormCancelled(): void {
    this.showForm.set(false);
  }

  onStatusChanged(event: { id: number; status: EquipmentStatus }): void {
    this.equipmentService.updateStatus(event.id, { status: event.status }).subscribe({
      next: (response) => {
        this.state.upsertEquipment(response.equipment);
        if (response.alert) {
          this.alertService.show(response.alert);
        }
      },
      error: () => {

        this.loadEquipments();
      },
    });
  }

  onDelete(id: number): void {
    this.equipmentService.deleteEquipment(id).subscribe({
      next: () => {
        this.state.removeEquipment(id);
      },
      error: () => {
        this.error.set('Failed to delete equipment. Please try again.');
      },
    });
  }

  countByStatus(status: EquipmentStatus): number {
    return this.state.equipments().filter((e) => e.status === status).length;
  }
}
