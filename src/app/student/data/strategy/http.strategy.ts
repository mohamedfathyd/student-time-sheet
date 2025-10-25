import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IStudentDataStrategy } from './i-student-data.strategy';
import { StudentApiService } from '../../services/student-api.service';
import { StudentScheduleResponse } from '../../models/student.models';

@Injectable({ providedIn: 'root' })
export class HttpStudentStrategy implements IStudentDataStrategy {
  constructor(private api: StudentApiService) {}

  fetchSchedule(id: string, sessionID: string): Observable<StudentScheduleResponse> {
    return this.api.getSchedule(id, sessionID);
  }
}
