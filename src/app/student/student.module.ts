import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { StudentRoutingModule } from './student-routing.module';
import { StudentScheduleComponent } from './components/student-schedule/student-schedule.component';

@NgModule({
  declarations: [StudentScheduleComponent],
  imports: [CommonModule, ReactiveFormsModule, StudentRoutingModule]
})
export class StudentModule {}
