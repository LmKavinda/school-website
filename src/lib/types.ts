export type Role = 'admin' | 'teacher' | 'parent'
export interface Profile { id: string; full_name: string; role: Role }
export interface Settings {
  school_name: string | null; motto: string | null; about: string | null; address: string | null
  phone: string | null; email: string | null; principal_name: string | null; academic_year: number | null
}
export interface News { id: string; title: string; body: string | null; created_at: string }
export interface SchoolEvent { id: string; title: string; event_date: string; place: string | null; description: string | null }
export interface Photo { id: string; path: string; caption: string | null }
export interface Student {
  id: string; adm_no: string; name: string; grade: string | null; cls: string | null
  father_name: string | null; father_phone: string | null
}
