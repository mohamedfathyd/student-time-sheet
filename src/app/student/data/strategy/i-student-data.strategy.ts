import { Observable } from 'rxjs';
import { StudentScheduleResponse } from '../../models/student.models';

export interface IStudentDataStrategy {
  fetchSchedule(id: string, sessionID: string): Observable<StudentScheduleResponse>;
}
