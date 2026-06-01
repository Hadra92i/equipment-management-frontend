import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EquipmentService } from '../../services/equipment.service';
import {
  Equipment,
  StatusHistoryEntry,
  STATUS_CSS_CLASS,
  STATUS_LABELS,
} from '../../models/equipment.model';

@Component({
  selector: 'app-status-history',
  imports: [RouterLink],
  templateUrl: './status-history.component.html',
  styleUrl: './status-history.component.scss',
})
export class StatusHistory implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly equipmentService = inject(EquipmentService);

  protected readonly equipment = signal<Equipment | null>(null);
  protected readonly history = signal<StatusHistoryEntry[]>([]);
  protected readonly loading = signal(true);
  protected readonly error = signal<string | null>(null);

  protected readonly statusLabels = STATUS_LABELS;
  protected readonly statusCssClass = STATUS_CSS_CLASS;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadData(id);
  }

  private loadData(id: number): void {
    this.loading.set(true);
    this.error.set(null);

    this.equipmentService.getEquipmentById(id).subscribe({
      next: (equip) => {
        this.equipment.set(equip);
        this.equipmentService.getStatusHistory(id).subscribe({
          next: (hist) => {
            this.history.set(hist);
            this.loading.set(false);
          },
          error: () => {
            this.error.set('Failed to load status history.');
            this.loading.set(false);
          },
        });
      },
      error: () => {
        this.error.set('Equipment not found.');
        this.loading.set(false);
      },
    });
  }

  formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  formatDateRelative(dateStr: string): string {
    const diff = Date.now() - new Date(dateStr).getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return 'Just now';
  }
}
