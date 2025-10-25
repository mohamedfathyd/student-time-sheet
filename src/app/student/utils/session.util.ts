export function createSessionID(studentId: string): string {
  const raw = `${Date.now()}:${studentId}`;
  return btoa(raw);
}
