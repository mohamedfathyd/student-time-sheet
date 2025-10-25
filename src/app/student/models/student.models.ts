export interface StudentRequest {
  id: string;
  sessionID: string;
}

export interface StudentInfo {
  id: string;
  name: string;
  department?: string;
  level?: string;
}

export interface ClassEntry {
  id: string;
  title: string;
  day?: string;
  start: string; // ISO
  end: string;   // ISO
  room?: string;
}

export interface StudentScheduleResponse {
  student: StudentInfo;
  classes: ClassEntry[];
}
