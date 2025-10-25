import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { IStudentDataStrategy } from './i-student-data.strategy';
import { StudentScheduleResponse } from '../../models/student.models';

@Injectable({ providedIn: 'root' })
export class MockStudentStrategy implements IStudentDataStrategy {
  fetchSchedule(id: string, sessionID: string): Observable<StudentScheduleResponse> {
    const now = new Date();
    const sample1: StudentScheduleResponse = {
      student: { id: 'S1001', name: 'Moh Fathy', department: 'Software Engineering', level: '3' },
      classes: [
        {
          id: 'C101',
          title: 'Algorithms',
          start: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 8, 0).toISOString(),
          end: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 11, 30).toISOString(),
          room: 'B201'
        },
        {
          id: 'C102',
          title: 'Databases',
          start: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 11, 30).toISOString(),
          end: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 13, 0).toISOString(),
          room: 'A104'
        }
      ]
    };

    const sample2: StudentScheduleResponse = {
      student: { id: 'S1002', name: 'Yassin Ahmed', department: 'Information Systems', level: '2' },
      classes: [
        {
          id: 'C201',
          title: 'Information Security',
          start: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 9, 0).toISOString(),
          end: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 10, 30).toISOString(),
          room: 'C301'
        }
      ]
    };

    if (id === 'S1002') return of(sample2);
    return of(sample1);
  }
}
