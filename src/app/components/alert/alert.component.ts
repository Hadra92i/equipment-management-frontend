import { Component, input, output } from '@angular/core';
import { Alert } from '../../models/equipment.model';

@Component({
  selector: 'app-alert-toast',
  imports: [],
  templateUrl: './alert.component.html',
  styleUrl: './alert.component.scss',
})
export class AlertToast {
  readonly alert = input<Alert | null>(null);
  readonly dismissed = output<void>();

  dismiss(): void {
    this.dismissed.emit();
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
}
