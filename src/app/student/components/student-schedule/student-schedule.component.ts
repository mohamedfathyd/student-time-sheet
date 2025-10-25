import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Subscription } from 'rxjs';
import { StudentFacade, ScheduleWithHighlight } from '../../facade/student.facade';
import { createSessionID } from '../../utils/session.util';

@Component({
  selector: 'app-student-schedule',
  templateUrl: './student-schedule.component.html',
  styleUrls: ['./student-schedule.component.css']
})
export class StudentScheduleComponent implements OnInit, OnDestroy {
  form!: FormGroup;
  viewData: ScheduleWithHighlight | null = null;
  private sub: Subscription | null = null;

  constructor(private fb: FormBuilder, private facade: StudentFacade) {}

  ngOnInit(): void {
    this.form = this.fb.group({ id: [''] });
  }

  search(): void {
    const id = this.form.get('id')?.value;
    if (!id) return;
    const sessionID = createSessionID(id);
    this.sub?.unsubscribe();
    this.sub = this.facade.fetchScheduleAndHighlight(id, sessionID).subscribe({
      next: data => { this.viewData = data; },
      error: err => { console.error(err); }
    });
  }

  isCurrent(cId: string): boolean {
    return !!(this.viewData?.currentClass && this.viewData.currentClass.id === cId);
  }

  isNext(cId: string): boolean {
    return !!(this.viewData?.nextClass && this.viewData.nextClass.id === cId);
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}
