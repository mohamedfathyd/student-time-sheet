import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StudentScheduleComponent } from './components/student-schedule/student-schedule.component';

const routes: Routes = [ { path: '', component: StudentScheduleComponent } ];

@NgModule({ imports: [RouterModule.forChild(routes)], exports: [RouterModule] })
export class StudentRoutingModule {}
