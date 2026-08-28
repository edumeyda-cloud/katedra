import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import confetti from 'canvas-confetti';
import {
  UserRole,
  Student,
  AcademicGroup,
  DisciplinaryIncident,
  FacultyChatMessage,
  StudentInboxMessage,
  AttendanceRecord,
  NotificationPreferences,
  InstitutionProfile,
  AttendanceStatus,
  RiskLevel
} from '../types';
import {
  mockStudents,
  mockAcademicGroups,
  mockDisciplinaryIncidents,
  mockFacultyChats,
  mockStudentInbox,
  mockInstitutionProfile
} from '../data/mockData';

interface AppContextType {
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  
  // Data State
  students: Student[];
  groups: AcademicGroup[];
  incidents: DisciplinaryIncident[];
  facultyChats: FacultyChatMessage[];
  studentInbox: StudentInboxMessage[];
  attendanceLogs: AttendanceRecord[];
  institution: InstitutionProfile;
  notificationPrefs: NotificationPreferences;
  
  // Sync Status
  isOfflineMode: boolean;
  setIsOfflineMode: (offline: boolean) => void;
  pendingSyncCount: number;
  syncOfflineData: () => void;
  
  // Modals & Overlays
  selectedStudentForDossier: Student | null;
  setSelectedStudentForDossier: (student: Student | null) => void;
  selectedStudentForPdf: Student | null;
  setSelectedStudentForPdf: (student: Student | null) => void;
  isTakingAttendanceForGroup: AcademicGroup | null;
  setIsTakingAttendanceForGroup: (group: AcademicGroup | null) => void;
  isNewIncidentModalOpen: boolean;
  setIsNewIncidentModalOpen: (open: boolean) => void;
  isLockScreenModalOpen: boolean;
  setIsLockScreenModalOpen: (open: boolean) => void;
  isSidebarOpenMobile: boolean;
  setIsSidebarOpenMobile: (open: boolean) => void;
  
  // Actions
  recordStudentAttendance: (studentId: string, status?: AttendanceStatus, groupCode?: string, method?: 'qr' | 'manual') => { success: boolean; studentName: string; message: string };
  undoLastAttendance: () => void;
  lastScannedStudent: { name: string; group: string; time: string } | null;
  generateCredentialForStudent: (studentId: string) => void;
  generateAllCredentials: (groupCode: string) => void;
  addDisciplinaryIncident: (incident: Omit<DisciplinaryIncident, 'id' | 'date'>) => void;
  sendChatMessage: (chatId: string, text: string) => void;
  markInboxAsRead: (messageId: string) => void;
  updateNotificationPrefs: (key: keyof NotificationPreferences, value: boolean) => void;
  updateInstitutionProfile: (profile: Partial<InstitutionProfile>) => void;
  saveGroupAttendance: (groupId: string, attendanceMap: Record<string, AttendanceStatus>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentRole, setCurrentRole] = useState<UserRole>('teacher');
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('katedra_students');
    return saved ? JSON.parse(saved) : mockStudents;
  });

  const [groups, setGroups] = useState<AcademicGroup[]>(() => {
    const saved = localStorage.getItem('katedra_groups');
    return saved ? JSON.parse(saved) : mockAcademicGroups;
  });

  const [incidents, setIncidents] = useState<DisciplinaryIncident[]>(() => {
    const saved = localStorage.getItem('katedra_incidents');
    return saved ? JSON.parse(saved) : mockDisciplinaryIncidents;
  });

  const [facultyChats, setFacultyChats] = useState<FacultyChatMessage[]>(() => {
    const saved = localStorage.getItem('katedra_chats');
    return saved ? JSON.parse(saved) : mockFacultyChats;
  });

  const [studentInbox, setStudentInbox] = useState<StudentInboxMessage[]>(() => {
    const saved = localStorage.getItem('katedra_inbox');
    return saved ? JSON.parse(saved) : mockStudentInbox;
  });

  const [attendanceLogs, setAttendanceLogs] = useState<AttendanceRecord[]>(() => {
    const saved = localStorage.getItem('katedra_attendance');
    return saved ? JSON.parse(saved) : [
      {
        id: 'att-1',
        studentId: 'stu-1',
        studentName: 'Leo Martinez',
        groupCode: '5ºB',
        timestamp: '08:05 AM',
        date: '2023-10-24',
        status: 'present',
        scanMethod: 'qr'
      },
      {
        id: 'att-2',
        studentId: 'stu-7',
        studentName: 'Sofía Aguilar Morales',
        groupCode: '5ºB',
        timestamp: '08:45 AM',
        date: '2023-10-24',
        status: 'present',
        scanMethod: 'qr'
      }
    ];
  });

  const [institution, setInstitution] = useState<InstitutionProfile>(() => {
    const saved = localStorage.getItem('katedra_institution');
    return saved ? JSON.parse(saved) : mockInstitutionProfile;
  });

  const [notificationPrefs, setNotificationPrefs] = useState<NotificationPreferences>({
    realtimeAttendance: true,
    gradeReports: true,
    disciplinaryAlerts: true,
    dailySchoolSummary: false
  });

  const [isOfflineMode, setIsOfflineMode] = useState<boolean>(false);
  const [pendingSyncCount, setPendingSyncCount] = useState<number>(12);
  const [lastScannedStudent, setLastScannedStudent] = useState<{ name: string; group: string; time: string } | null>({
    name: 'Juan Pérez',
    group: '5ºB',
    time: '08:45 AM'
  });

  // Modal State
  const [selectedStudentForDossier, setSelectedStudentForDossier] = useState<Student | null>(null);
  const [selectedStudentForPdf, setSelectedStudentForPdf] = useState<Student | null>(null);
  const [isTakingAttendanceForGroup, setIsTakingAttendanceForGroup] = useState<AcademicGroup | null>(null);
  const [isNewIncidentModalOpen, setIsNewIncidentModalOpen] = useState<boolean>(false);
  const [isLockScreenModalOpen, setIsLockScreenModalOpen] = useState<boolean>(false);
  const [isSidebarOpenMobile, setIsSidebarOpenMobile] = useState<boolean>(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('katedra_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('katedra_groups', JSON.stringify(groups));
  }, [groups]);

  useEffect(() => {
    localStorage.setItem('katedra_incidents', JSON.stringify(incidents));
  }, [incidents]);

  useEffect(() => {
    localStorage.setItem('katedra_chats', JSON.stringify(facultyChats));
  }, [facultyChats]);

  useEffect(() => {
    localStorage.setItem('katedra_inbox', JSON.stringify(studentInbox));
  }, [studentInbox]);

  useEffect(() => {
    localStorage.setItem('katedra_attendance', JSON.stringify(attendanceLogs));
  }, [attendanceLogs]);

  useEffect(() => {
    localStorage.setItem('katedra_institution', JSON.stringify(institution));
  }, [institution]);

  // When changing role, set logical default activeTab
  useEffect(() => {
    if (currentRole === 'teacher') setActiveTab('scanner');
    else if (currentRole === 'counselor') setActiveTab('semaphore');
    else if (currentRole === 'student') setActiveTab('dashboard');
    else if (currentRole === 'admin') setActiveTab('dashboard');
    else if (currentRole === 'parent') setActiveTab('activity');
  }, [currentRole]);

  // Attendance recording with audio/confetti feedback
  const recordStudentAttendance = (studentId: string, status: AttendanceStatus = 'present', groupCode = '5ºB', method: 'qr' | 'manual' = 'qr') => {
    const student = students.find(s => s.id === studentId || s.studentId === studentId);
    if (!student) {
      return { success: false, studentName: 'Desconocido', message: 'Estudiante no encontrado en la matrícula' };
    }

    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const dateStr = now.toISOString().split('T')[0];

    const newRecord: AttendanceRecord = {
      id: `att-${Date.now()}`,
      studentId: student.id,
      studentName: student.name,
      groupCode: groupCode || student.group,
      timestamp: timeStr,
      date: dateStr,
      status,
      scanMethod: method
    };

    setAttendanceLogs(prev => [newRecord, ...prev]);
    setLastScannedStudent({
      name: student.name,
      group: groupCode || student.group,
      time: timeStr
    });

    if (isOfflineMode) {
      setPendingSyncCount(c => c + 1);
    }

    // Update group present counter if present
    if (status === 'present') {
      setGroups(prev => prev.map(g => {
        if (g.code === groupCode) {
          return { ...g, presentCount: Math.min(g.totalStudents, g.presentCount + 1) };
        }
        return g;
      }));

      // Trigger celebratory mini confetti
      try {
        confetti({
          particleCount: 25,
          spread: 45,
          origin: { y: 0.8 },
          colors: ['#4a7c59', '#78a886', '#c8e8d0']
        });
      } catch (e) {
        // ignore if not supported
      }
    }

    return {
      success: true,
      studentName: student.name,
      message: `Asistencia registrada correctamente (${timeStr})`
    };
  };

  const undoLastAttendance = () => {
    if (attendanceLogs.length === 0) return;
    const [removed, ...rest] = attendanceLogs;
    setAttendanceLogs(rest);
    if (rest.length > 0) {
      setLastScannedStudent({
        name: rest[0].studentName,
        group: rest[0].groupCode,
        time: rest[0].timestamp
      });
    } else {
      setLastScannedStudent(null);
    }
  };

  const syncOfflineData = () => {
    setPendingSyncCount(0);
    try {
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.5 },
        colors: ['#4a7c59', '#c4a66a', '#ffffff']
      });
    } catch (e) {}
  };

  const generateCredentialForStudent = (studentId: string) => {
    setStudents(prev => prev.map(s => s.id === studentId ? { ...s, qrGenerated: true, qrRevoked: false } : s));
  };

  const generateAllCredentials = (groupCode: string) => {
    setStudents(prev => prev.map(s => {
      if (groupCode === 'Todos' || s.group.includes(groupCode) || groupCode === '5ºB') {
        return { ...s, qrGenerated: true, qrRevoked: false };
      }
      return s;
    }));
  };

  const addDisciplinaryIncident = (incidentData: Omit<DisciplinaryIncident, 'id' | 'date'>) => {
    const now = new Date();
    const dateFormatted = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const newInc: DisciplinaryIncident = {
      ...incidentData,
      id: `inc-${Date.now()}`,
      date: dateFormatted
    };
    setIncidents(prev => [newInc, ...prev]);

    // If high risk, update student risk level
    if (incidentData.riskLevel === 'high') {
      setStudents(prev => prev.map(s => {
        if (s.id === incidentData.studentId || s.name === incidentData.studentName) {
          return { ...s, riskLevel: 'high', reportCount: s.reportCount + 1, riskReason: incidentData.title };
        }
        return s;
      }));
    }
  };

  const sendChatMessage = (chatId: string, text: string) => {
    if (!text.trim()) return;
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setFacultyChats(prev => prev.map(chat => {
      if (chat.id === chatId) {
        return {
          ...chat,
          preview: `Tú: ${text}`,
          timestamp: timeStr,
          conversation: [
            ...chat.conversation,
            {
              id: `msg-${Date.now()}`,
              sender: 'Tú (Elena Vance)',
              text,
              time: timeStr,
              isMe: true
            }
          ]
        };
      }
      return chat;
    }));
  };

  const markInboxAsRead = (messageId: string) => {
    setStudentInbox(prev => prev.map(msg => msg.id === messageId ? { ...msg, isUnread: false } : msg));
  };

  const updateNotificationPrefs = (key: keyof NotificationPreferences, value: boolean) => {
    setNotificationPrefs(prev => ({ ...prev, [key]: value }));
  };

  const updateInstitutionProfile = (profile: Partial<InstitutionProfile>) => {
    setInstitution(prev => ({ ...prev, ...profile }));
  };

  const saveGroupAttendance = (groupId: string, attendanceMap: Record<string, AttendanceStatus>) => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const dateStr = now.toISOString().split('T')[0];

    const group = groups.find(g => g.id === groupId);
    const groupCode = group?.code || '5ºB';

    let presents = 0;
    const newRecords: AttendanceRecord[] = [];

    Object.entries(attendanceMap).forEach(([stuId, status]) => {
      const student = students.find(s => s.id === stuId);
      if (student) {
        if (status === 'present') presents++;
        newRecords.push({
          id: `att-${Date.now()}-${stuId}`,
          studentId: stuId,
          studentName: student.name,
          groupCode,
          timestamp: timeStr,
          date: dateStr,
          status,
          scanMethod: 'manual'
        });
      }
    });

    setAttendanceLogs(prev => [...newRecords, ...prev]);
    setGroups(prev => prev.map(g => g.id === groupId ? { ...g, presentCount: presents } : g));
    setIsTakingAttendanceForGroup(null);
  };

  return (
    <AppContext.Provider
      value={{
        currentRole,
        setCurrentRole,
        activeTab,
        setActiveTab,
        students,
        groups,
        incidents,
        facultyChats,
        studentInbox,
        attendanceLogs,
        institution,
        notificationPrefs,
        isOfflineMode,
        setIsOfflineMode,
        pendingSyncCount,
        syncOfflineData,
        selectedStudentForDossier,
        setSelectedStudentForDossier,
        selectedStudentForPdf,
        setSelectedStudentForPdf,
        isTakingAttendanceForGroup,
        setIsTakingAttendanceForGroup,
        isNewIncidentModalOpen,
        setIsNewIncidentModalOpen,
        isLockScreenModalOpen,
        setIsLockScreenModalOpen,
        isSidebarOpenMobile,
        setIsSidebarOpenMobile,
        recordStudentAttendance,
        undoLastAttendance,
        lastScannedStudent,
        generateCredentialForStudent,
        generateAllCredentials,
        addDisciplinaryIncident,
        sendChatMessage,
        markInboxAsRead,
        updateNotificationPrefs,
        updateInstitutionProfile,
        saveGroupAttendance
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
