import {
  Component,
  ElementRef,
  HostListener,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import {
  EQUIPMENT_STATUSES,
  EquipmentStatus,
  STATUS_CSS_CLASS,
  STATUS_LABELS,
} from '../../models/equipment.model';

@Component({
  selector: 'app-equipment-status',
  imports: [],
  templateUrl: './equipment-status.component.html',
  styleUrl: './equipment-status.component.scss',
})
export class EquipmentStatusComponent {
  private readonly el = inject(ElementRef);

  readonly currentStatus = input.required<EquipmentStatus>();
  readonly disabled = input(false);
  readonly statusChanged = output<EquipmentStatus>();

  protected readonly isOpen = signal(false);
  protected readonly statuses = EQUIPMENT_STATUSES;
  protected readonly statusLabels = STATUS_LABELS;
  protected readonly statusCssClass = STATUS_CSS_CLASS;

  toggleDropdown(): void {
    if (!this.disabled()) {
      this.isOpen.update((v) => !v);
    }
  }

  selectStatus(status: EquipmentStatus): void {
    if (status !== this.currentStatus()) {
      this.statusChanged.emit(status);
    }
    this.isOpen.set(false);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    if (!this.el.nativeElement.contains(event.target)) {
      this.isOpen.set(false);
    }
  }
}
