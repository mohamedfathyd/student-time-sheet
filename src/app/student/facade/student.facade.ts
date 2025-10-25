import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { StudentScheduleResponse, ClassEntry } from '../models/student.models';
import { MockStudentStrategy } from '../data/strategy/mock.strategy';
import { HttpStudentStrategy } from '../data/strategy/http.strategy';
import { environment } from '../../../environments/environment';

export interface ScheduleWithHighlight {
  response: StudentScheduleResponse;
  currentClass?: ClassEntry;
  nextClass?: ClassEntry;
}

@Injectable({ providedIn: 'root' })
export class StudentFacade {
  private strategy: MockStudentStrategy | HttpStudentStrategy;

  constructor(private mockStrategy: MockStudentStrategy, private httpStrategy: HttpStudentStrategy) {
    this.strategy = environment.useHttpStrategy ? this.httpStrategy : this.mockStrategy;
  }

  setUseHttp(useHttp: boolean): void {
    this.strategy = useHttp ? (this.httpStrategy) : (this.mockStrategy);
  }

  fetchScheduleAndHighlight(id: string, sessionID: string): Observable<ScheduleWithHighlight> {
    return this.strategy.fetchSchedule(id, sessionID).pipe(
      map((resp) => {
        const now = new Date();
        let current: ClassEntry | undefined;
        let next: ClassEntry | undefined;

        const processed = resp.classes
          .map(c => ({ ...c, _start: new Date(c.start), _end: new Date(c.end) }))
          .sort((a, b) => a._start.getTime() - b._start.getTime());

        for (const c of processed) {
          if (now >= c._start && now <= c._end) {
            current = { id: c.id, title: c.title, start: c.start, end: c.end, room: c.room };
            break;
          }
        }

        if (!current) {
          const future = processed.find(c => c._start.getTime() > now.getTime());
          console.log(future)
          if (future) {
            next = { id: future.id, title: future.title, start: future.start, end: future.end, room: future.room };
          }
        }

        return { response: resp, currentClass: current, nextClass: next } as ScheduleWithHighlight;
      })
    );
  }
}
