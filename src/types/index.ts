export type UserRole = 'teacher' | 'counselor' | 'student' | 'admin' | 'parent';

export type RiskLevel = 'high' | 'medium' | 'low' | 'none';

export type AttendanceStatus = 'present' | 'absent' | 'late' | 'justified';

export interface Student {
  id: string;
  name: string;
  studentId: string;
  grade: string;
  group: string;
  avatar: string;
  riskLevel: RiskLevel;
  riskReason?: string;
  monthlyAttendance: number; // e.g. 78 (%)
  gpa: number; // e.g. 8.2
  status: 'active' | 'inactive';
  email: string;
  tutorName: string;
  tutorPhone: string;
  qrGenerated: boolean;
  qrRevoked?: boolean;
  consecutiveAbsences: number;
  reportCount: number;
  allergies?: string;
  bloodType?: string;
  lastPhysical?: string;
  emergencyContacts?: {
    name: string;
    relationship: string;
    phone: string;
    isPrimary: boolean;
  }[];
  subjectGrades: {
    subject: string;
    grade: number;
    attendance: number;
    teacher: string;
  }[];
}

export interface AcademicGroup {
  id: string;
  name: string;
  code: string;
  schedule: string;
  room: string;
  totalStudents: number;
  presentCount: number;
  teacherId: string;
  teacherName: string;
  date: string;
}

export interface DisciplinaryIncident {
  id: string;
  studentId: string;
  studentName: string;
  studentAvatar?: string;
  date: string;
  title: string;
  description: string;
  riskLevel: RiskLevel;
  status: 'Pending Parent Meeting' | 'Review Concluded' | 'Closed' | 'Under Review';
  reportedBy: string;
  notes?: string;
}

export interface FacultyChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: string;
  senderAvatar: string;
  timestamp: string;
  regardingStudent?: string;
  isUrgent?: boolean;
  preview: string;
  unreadCount?: number;
  isRead: boolean;
  conversation: {
    id: string;
    sender: string;
    text: string;
    time: string;
    isMe: boolean;
  }[];
}

export interface SchoolEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  type: 'festival' | 'exam' | 'meeting' | 'academic';
  description: string;
  location?: string;
}

export interface StudentInboxMessage {
  id: string;
  sender: string;
  senderAvatar?: string;
  senderRole?: string;
  subject: string;
  preview: string;
  body: string;
  time: string;
  date: string;
  category: 'academic' | 'direct' | 'events' | 'urgent';
  isUnread: boolean;
  actionRequired?: boolean;
  actionType?: 'pay_balance' | 'view_report' | 'schedule_meeting';
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  groupCode: string;
  timestamp: string;
  date: string;
  status: AttendanceStatus;
  notes?: string;
  scanMethod: 'qr' | 'manual';
}

export interface NotificationPreferences {
  realtimeAttendance: boolean;
  gradeReports: boolean;
  disciplinaryAlerts: boolean;
  dailySchoolSummary: boolean;
}

export interface InstitutionProfile {
  name: string;
  cct: string;
  address: string;
  logo: string;
  totalSeats: number;
  usedSeats: number;
  plan: string;
  renewDate: string;
  primaryColor: string;
  interfaceTheme: 'light' | 'dark';
}
