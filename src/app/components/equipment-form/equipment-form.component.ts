import { Component, inject, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  EQUIPMENT_STATUSES,
  Equipment,
  EquipmentStatus,
  STATUS_LABELS,
} from '../../models/equipment.model';
import { EquipmentService } from '../../services/equipment.service';

@Component({
  selector: 'app-equipment-form',
  imports: [ReactiveFormsModule],
  templateUrl: './equipment-form.component.html',
  styleUrl: './equipment-form.component.scss',
})
export class EquipmentForm {
  private readonly fb = inject(FormBuilder);
  private readonly equipmentService = inject(EquipmentService);

  readonly created = output<Equipment>();
  readonly cancelled = output<void>();

  protected readonly statuses = EQUIPMENT_STATUSES;
  protected readonly statusLabels = STATUS_LABELS;
  protected readonly submitting = signal(false);
  protected readonly errorMessage = signal<string | null>(null);

  protected readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    type: ['', [Validators.required, Validators.minLength(2)]],
    location: ['', [Validators.required, Validators.minLength(2)]],
    status: ['OPERATIONAL' as EquipmentStatus, Validators.required],
  });

  submit(): void {
    if (this.form.invalid || this.submitting()) return;
    this.submitting.set(true);
    this.errorMessage.set(null);

    this.equipmentService.createEquipment(this.form.value as any).subscribe({
      next: (equipment) => {
        this.submitting.set(false);
        this.created.emit(equipment);
      },
      error: (err) => {
        this.submitting.set(false);
        const msg = err?.error?.message ?? err?.error ?? 'Failed to create equipment. Please try again.';
        this.errorMessage.set(typeof msg === 'string' ? msg : JSON.stringify(msg));
      },
    });
  }

  cancel(): void {
    this.cancelled.emit();
  }

  isInvalid(field: string): boolean {
    const c = this.form.get(field);
    return !!(c && c.invalid && (c.dirty || c.touched));
  }
}
