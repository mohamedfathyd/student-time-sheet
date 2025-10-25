import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StudentScheduleResponse } from '../models/student.models';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class StudentApiService {
  private base = environment.apiBase;

  constructor(private http: HttpClient) {}

  getSchedule(id: string, sessionID: string): Observable<StudentScheduleResponse> {
    const url = `${this.base}/api/student/schedule`;
    const headers = new HttpHeaders({ 'Content-Type': 'application/json', sessionID });
    return this.http.post<StudentScheduleResponse>(url, { id }, { headers });
  }
}
