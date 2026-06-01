import { Injectable, signal } from '@angular/core';
import { Alert } from '../models/equipment.model';

@Injectable({ providedIn: 'root' })
export class AlertService {
  readonly currentAlert = signal<Alert | null>(null);
  private timeoutId: ReturnType<typeof setTimeout> | null = null;

  show(alert: Alert): void {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
    this.currentAlert.set(alert);
    this.timeoutId = setTimeout(() => this.dismiss(), 6000);
  }

  dismiss(): void {
    this.currentAlert.set(null);
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
  }
}
