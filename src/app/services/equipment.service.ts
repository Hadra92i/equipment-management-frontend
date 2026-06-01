import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  Equipment,
  EquipmentRequest,
  EquipmentStatus,
  StatusHistoryEntry,
  StatusUpdateRequest,
  StatusUpdateResponse,
} from '../models/equipment.model';

@Injectable({ providedIn: 'root' })
export class EquipmentService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/v1/equipments';

  createEquipment(request: EquipmentRequest): Observable<Equipment> {
    return this.http.post<Equipment>(this.baseUrl, request);
  }

  getAllEquipments(status?: EquipmentStatus): Observable<Equipment[]> {
    let params = new HttpParams();
    if (status) params = params.set('status', status);
    return this.http.get<Equipment[]>(this.baseUrl, { params });
  }

  getEquipmentById(id: number): Observable<Equipment> {
    return this.http.get<Equipment>(`${this.baseUrl}/${id}`);
  }

  updateStatus(id: number, request: StatusUpdateRequest): Observable<StatusUpdateResponse> {
    return this.http.patch<StatusUpdateResponse>(`${this.baseUrl}/${id}/status`, request);
  }

  getStatusHistory(id: number): Observable<StatusHistoryEntry[]> {
    return this.http.get<StatusHistoryEntry[]>(`${this.baseUrl}/${id}/history`);
  }

  deleteEquipment(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
