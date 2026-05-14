// src/types/auth.types.ts
export type UserRole =
  | 'student' | 'faculty' | 'hod' | 'dean' | 'exam_controller' 
  | 'academic_registrar' | 'resident_intern' | 'clinical_supervisor' 
  | 'hospital_admin' | 'nursing_staff' | 'hr_manager' | 'finance_officer' 
  | 'librarian' | 'hostel_warden' | 'system_admin' | 'management_trustee' 
  | 'compliance_officer' | 'research_committee' | 'parent_guardian' 
  | 'regulatory_inspector' | 'alumni';

export type ModuleKey = 'sis' | 'academic' | 'clinical' | 'hr' | 'exam' | 'finance' | 'library' | 'hostel' | 'research' | 'compliance' | 'communication' | 'admin';
export type ActionType = 'view' | 'create' | 'edit' | 'delete' | 'approve' | 'export';

export interface Permission {
  module: ModuleKey;
  actions: ActionType[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  employeeId?: string;
  studentId?: string;
  avatar?: string;
  roles: UserRole[];
  activeRole: UserRole;
  permissions: Permission[];
}