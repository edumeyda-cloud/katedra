import { Student, AcademicGroup, DisciplinaryIncident, FacultyChatMessage, SchoolEvent, StudentInboxMessage, InstitutionProfile } from '../types';

export const mockStudents: Student[] = [
  {
    id: 'stu-1',
    name: 'Leo Martinez',
    studentId: '#2024-089',
    grade: 'Grade 10',
    group: 'Group B',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=240&auto=format&fit=crop&q=80',
    riskLevel: 'high',
    riskReason: '4 inasistencias consecutivas esta semana.',
    monthlyAttendance: 78,
    gpa: 8.2,
    status: 'active',
    email: 'l.martinez@student.katedra.edu',
    tutorName: 'Maria Martinez',
    tutorPhone: '+1 (555) 123-4567',
    qrGenerated: true,
    qrRevoked: false,
    consecutiveAbsences: 4,
    reportCount: 1,
    allergies: 'Ninguna reportada',
    bloodType: 'O Positivo',
    lastPhysical: '12 de Agosto, 2023',
    emergencyContacts: [
      { name: 'Maria Martinez', relationship: 'Madre', phone: '+1 (555) 123-4567', isPrimary: true },
      { name: 'David Martinez', relationship: 'Padre', phone: '+1 (555) 987-6543', isPrimary: false }
    ],
    subjectGrades: [
      { subject: 'Matemáticas', grade: 8.5, attendance: 85, teacher: 'Prof. E. Vance' },
      { subject: 'Historia', grade: 7.8, attendance: 78, teacher: 'Prof. A. Miller' },
      { subject: 'Ciencias', grade: 9.1, attendance: 91, teacher: 'Prof. J. Doe' },
      { subject: 'Literatura', grade: 7.4, attendance: 74, teacher: 'Prof. S. Plath' }
    ]
  },
  {
    id: 'stu-2',
    name: 'Mateo Rojas',
    studentId: '#2024-012',
    grade: 'Grade 10',
    group: 'Group A',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=240&auto=format&fit=crop&q=80',
    riskLevel: 'high',
    riskReason: 'Altercado físico durante receso.',
    monthlyAttendance: 72,
    gpa: 7.3,
    status: 'active',
    email: 'm.rojas@student.katedra.edu',
    tutorName: 'Roberto Rojas',
    tutorPhone: '+1 (555) 234-5678',
    qrGenerated: true,
    consecutiveAbsences: 3,
    reportCount: 2,
    allergies: 'Penicilina',
    bloodType: 'A Positivo',
    lastPhysical: '15 de Julio, 2023',
    emergencyContacts: [
      { name: 'Roberto Rojas', relationship: 'Padre', phone: '+1 (555) 234-5678', isPrimary: true }
    ],
    subjectGrades: [
      { subject: 'Matemáticas', grade: 7.0, attendance: 70, teacher: 'Prof. E. Vance' },
      { subject: 'Historia', grade: 6.8, attendance: 75, teacher: 'Prof. A. Miller' },
      { subject: 'Ciencias', grade: 7.5, attendance: 80, teacher: 'Prof. J. Doe' },
      { subject: 'Educación Física', grade: 9.0, attendance: 95, teacher: 'Coach Henderson' }
    ]
  },
  {
    id: 'stu-3',
    name: 'Sofia Lin',
    studentId: '#2024-034',
    grade: 'Grade 11',
    group: 'Group B',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=240&auto=format&fit=crop&q=80',
    riskLevel: 'medium',
    riskReason: 'Presunta deshonestidad académica en ensayo de historia.',
    monthlyAttendance: 88,
    gpa: 8.9,
    status: 'active',
    email: 's.lin@student.katedra.edu',
    tutorName: 'Mei Lin',
    tutorPhone: '+1 (555) 345-6789',
    qrGenerated: true,
    consecutiveAbsences: 1,
    reportCount: 1,
    allergies: 'Nueces / Maní',
    bloodType: 'B Positivo',
    lastPhysical: '20 de Septiembre, 2023',
    subjectGrades: [
      { subject: 'Matemáticas', grade: 9.5, attendance: 95, teacher: 'Prof. E. Vance' },
      { subject: 'Historia', grade: 8.0, attendance: 85, teacher: 'Prof. A. Miller' },
      { subject: 'Química', grade: 9.2, attendance: 90, teacher: 'Sarah Jenkins' },
      { subject: 'Literatura', grade: 8.8, attendance: 88, teacher: 'Prof. S. Plath' }
    ]
  },
  {
    id: 'stu-4',
    name: 'Julian Vance',
    studentId: '#2024-055',
    grade: 'Grade 9',
    group: 'Group C',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=240&auto=format&fit=crop&q=80',
    riskLevel: 'low',
    riskReason: 'Retardos reiterados al aula matutina.',
    monthlyAttendance: 91,
    gpa: 8.6,
    status: 'active',
    email: 'j.vance@student.katedra.edu',
    tutorName: 'Clara Vance',
    tutorPhone: '+1 (555) 456-7890',
    qrGenerated: true,
    consecutiveAbsences: 0,
    reportCount: 1,
    allergies: 'Ninguna',
    bloodType: 'O Negativo',
    subjectGrades: [
      { subject: 'Matemáticas', grade: 8.4, attendance: 90, teacher: 'Prof. E. Vance' },
      { subject: 'Historia', grade: 8.7, attendance: 92, teacher: 'Prof. A. Miller' },
      { subject: 'Biología', grade: 8.9, attendance: 95, teacher: 'Sarah Jenkins' },
      { subject: 'Artes', grade: 9.4, attendance: 98, teacher: 'Prof. Garcia' }
    ]
  },
  {
    id: 'stu-5',
    name: 'Sarah Williams',
    studentId: '#2024-098',
    grade: 'Grade 11',
    group: 'Group A',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=240&auto=format&fit=crop&q=80',
    riskLevel: 'high',
    riskReason: '3 reportes de conducta en el último mes.',
    monthlyAttendance: 76,
    gpa: 7.9,
    status: 'active',
    email: 's.williams@student.katedra.edu',
    tutorName: 'James Williams',
    tutorPhone: '+1 (555) 567-8901',
    qrGenerated: true,
    consecutiveAbsences: 2,
    reportCount: 3,
    subjectGrades: [
      { subject: 'Matemáticas', grade: 7.5, attendance: 75, teacher: 'Prof. E. Vance' },
      { subject: 'Historia', grade: 7.2, attendance: 70, teacher: 'Prof. A. Miller' },
      { subject: 'Ciencias', grade: 8.4, attendance: 82, teacher: 'Prof. J. Doe' },
      { subject: 'Inglés', grade: 8.6, attendance: 85, teacher: 'Prof. Smith' }
    ]
  },
  {
    id: 'stu-6',
    name: 'David Chen',
    studentId: '#2024-110',
    grade: 'Grade 9',
    group: 'Group C',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=240&auto=format&fit=crop&q=80',
    riskLevel: 'medium',
    riskReason: '82% de asistencia global con justificaciones médicas pendientes.',
    monthlyAttendance: 82,
    gpa: 8.5,
    status: 'active',
    email: 'd.chen@student.katedra.edu',
    tutorName: 'Wei Chen',
    tutorPhone: '+1 (555) 678-9012',
    qrGenerated: true,
    consecutiveAbsences: 1,
    reportCount: 0,
    subjectGrades: [
      { subject: 'Matemáticas', grade: 9.0, attendance: 85, teacher: 'Prof. E. Vance' },
      { subject: 'Historia', grade: 8.2, attendance: 80, teacher: 'Prof. A. Miller' },
      { subject: 'Ciencias', grade: 8.8, attendance: 82, teacher: 'Prof. J. Doe' },
      { subject: 'Música', grade: 9.6, attendance: 90, teacher: 'Prof. Morales' }
    ]
  },
  {
    id: 'stu-7',
    name: 'Sofía Aguilar Morales',
    studentId: '2023-4012',
    grade: 'Grade 10',
    group: 'Group B',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=240&auto=format&fit=crop&q=80',
    riskLevel: 'none',
    monthlyAttendance: 96,
    gpa: 9.4,
    status: 'active',
    email: 's.aguilar@student.katedra.edu',
    tutorName: 'Teresa Morales',
    tutorPhone: '+1 (555) 789-0123',
    qrGenerated: true,
    consecutiveAbsences: 0,
    reportCount: 0,
    subjectGrades: [
      { subject: 'Matemáticas', grade: 9.8, attendance: 98, teacher: 'Prof. E. Vance' },
      { subject: 'Historia', grade: 9.2, attendance: 95, teacher: 'Prof. A. Miller' },
      { subject: 'Ciencias', grade: 9.5, attendance: 96, teacher: 'Prof. J. Doe' },
      { subject: 'Literatura', grade: 9.0, attendance: 95, teacher: 'Prof. S. Plath' }
    ]
  },
  {
    id: 'stu-8',
    name: 'Carlos Bautista Jiménez',
    studentId: '2023-4015',
    grade: 'Grade 10',
    group: 'Group B',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=240&auto=format&fit=crop&q=80',
    riskLevel: 'none',
    monthlyAttendance: 92,
    gpa: 8.7,
    status: 'active',
    email: 'c.bautista@student.katedra.edu',
    tutorName: 'Gonzalo Bautista',
    tutorPhone: '+1 (555) 890-1234',
    qrGenerated: false,
    consecutiveAbsences: 0,
    reportCount: 0,
    subjectGrades: [
      { subject: 'Matemáticas', grade: 8.6, attendance: 90, teacher: 'Prof. E. Vance' },
      { subject: 'Historia', grade: 8.8, attendance: 94, teacher: 'Prof. A. Miller' },
      { subject: 'Ciencias', grade: 8.5, attendance: 92, teacher: 'Prof. J. Doe' },
      { subject: 'Literatura', grade: 8.9, attendance: 92, teacher: 'Prof. S. Plath' }
    ]
  },
  {
    id: 'stu-9',
    name: 'Mateo Castillo Ruiz',
    studentId: '2023-4018',
    grade: 'Grade 10',
    group: 'Group B',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=240&auto=format&fit=crop&q=80',
    riskLevel: 'none',
    monthlyAttendance: 90,
    gpa: 8.3,
    status: 'active',
    email: 'm.castillo@student.katedra.edu',
    tutorName: 'Lucía Ruiz',
    tutorPhone: '+1 (555) 901-2345',
    qrGenerated: false,
    consecutiveAbsences: 0,
    reportCount: 0,
    subjectGrades: [
      { subject: 'Matemáticas', grade: 8.0, attendance: 88, teacher: 'Prof. E. Vance' },
      { subject: 'Historia', grade: 8.4, attendance: 90, teacher: 'Prof. A. Miller' },
      { subject: 'Ciencias', grade: 8.6, attendance: 92, teacher: 'Prof. J. Doe' },
      { subject: 'Literatura', grade: 8.2, attendance: 90, teacher: 'Prof. S. Plath' }
    ]
  },
  {
    id: 'stu-10',
    name: 'Valentina Díaz López',
    studentId: '2023-4022',
    grade: 'Grade 10',
    group: 'Group B',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=240&auto=format&fit=crop&q=80',
    riskLevel: 'none',
    monthlyAttendance: 98,
    gpa: 9.6,
    status: 'active',
    email: 'v.diaz@student.katedra.edu',
    tutorName: 'Mariana López',
    tutorPhone: '+1 (555) 012-3456',
    qrGenerated: true,
    consecutiveAbsences: 0,
    reportCount: 0,
    subjectGrades: [
      { subject: 'Matemáticas', grade: 9.7, attendance: 98, teacher: 'Prof. E. Vance' },
      { subject: 'Historia', grade: 9.5, attendance: 97, teacher: 'Prof. A. Miller' },
      { subject: 'Ciencias', grade: 9.9, attendance: 100, teacher: 'Prof. J. Doe' },
      { subject: 'Literatura', grade: 9.3, attendance: 96, teacher: 'Prof. S. Plath' }
    ]
  },
  {
    id: 'stu-11',
    name: 'Lucas Martínez',
    studentId: '20230190',
    grade: 'Grade 8',
    group: 'Group A',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=240&auto=format&fit=crop&q=80',
    riskLevel: 'high',
    riskReason: 'QR Revocado por pérdida de credencial y suspensión temporal.',
    monthlyAttendance: 68,
    gpa: 7.1,
    status: 'active',
    email: 'l.martinez8@student.katedra.edu',
    tutorName: 'Jorge Martínez',
    tutorPhone: '+1 (555) 111-2233',
    qrGenerated: false,
    qrRevoked: true,
    consecutiveAbsences: 5,
    reportCount: 2,
    subjectGrades: [
      { subject: 'Ciencias Naturales', grade: 7.0, attendance: 65, teacher: 'Prof. Alejandro' }
    ]
  }
];

export const mockAcademicGroups: AcademicGroup[] = [
  {
    id: 'grp-1',
    name: 'Matemáticas',
    code: '5ºB',
    schedule: '08:00 - 09:30',
    room: 'Aula 302',
    totalStudents: 30,
    presentCount: 24,
    teacherId: 'tch-1',
    teacherName: 'Prof. Elena Vance',
    date: 'Hoy, 24 Oct'
  },
  {
    id: 'grp-2',
    name: 'Historia Universal',
    code: '3ºA',
    schedule: '10:00 - 11:30',
    room: 'Aula 105',
    totalStudents: 28,
    presentCount: 15,
    teacherId: 'tch-2',
    teacherName: 'Prof. Sarah Miller',
    date: 'Hoy, 24 Oct'
  },
  {
    id: 'grp-3',
    name: 'Física Clásica',
    code: '6ºC',
    schedule: '12:00 - 13:30',
    room: 'Lab 2',
    totalStudents: 26,
    presentCount: 0,
    teacherId: 'tch-3',
    teacherName: 'Prof. David Miller',
    date: 'Hoy, 24 Oct'
  }
];

export const mockDisciplinaryIncidents: DisciplinaryIncident[] = [
  {
    id: 'inc-1',
    studentId: 'stu-2',
    studentName: 'Mateo Rojas',
    studentAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=240&auto=format&fit=crop&q=80',
    date: 'Oct 24, 2023',
    title: 'Altercado Físico en Patio Sur',
    description: 'Involucrado en un conato de riña durante el receso en las canchas principales. Intervención inmediata por prefectura.',
    riskLevel: 'high',
    status: 'Pending Parent Meeting',
    reportedBy: 'Prof. David Miller',
    notes: 'Se citó a los tutores para el día viernes a las 11:00 AM.'
  },
  {
    id: 'inc-2',
    studentId: 'stu-3',
    studentName: 'Sofia Lin',
    studentAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=240&auto=format&fit=crop&q=80',
    date: 'Oct 22, 2023',
    title: 'Deshonestidad Académica en Ensayo',
    description: 'Presunto uso indebido de fuentes no citadas en el ensayo final de Historia. En revisión con la coordinación departamental.',
    riskLevel: 'medium',
    status: 'Review Concluded',
    reportedBy: 'Prof. Sarah Miller',
    notes: 'La alumna presentó justificación y entregará versión corregida bajo supervisión.'
  },
  {
    id: 'inc-3',
    studentId: 'stu-4',
    studentName: 'Julian Vance',
    studentAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=240&auto=format&fit=crop&q=80',
    date: 'Oct 18, 2023',
    title: 'Retardos Consecutivos Matutinos',
    description: 'Retardo al inicio de la jornada escolar por tres días consecutivos en la misma semana. Amonestación verbal registrada.',
    riskLevel: 'low',
    status: 'Closed',
    reportedBy: 'Prefectura Central',
    notes: 'Compromiso firmado por el estudiante para regularizar transporte.'
  },
  {
    id: 'inc-4',
    studentId: 'stu-1',
    studentName: 'Leo Martinez',
    studentAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=240&auto=format&fit=crop&q=80',
    date: 'Oct 12, 2023',
    title: 'Inasistencias Sin Justificante',
    description: 'Acumulación de 4 faltas en el bloque matutino sin justificante médico oficial presentado en coordinación.',
    riskLevel: 'high',
    status: 'Under Review',
    reportedBy: 'Prof. Elena Vance',
    notes: 'Pendiente entrega de constancia médica por parte del tutor.'
  }
];

export const mockFacultyChats: FacultyChatMessage[] = [
  {
    id: 'chat-1',
    senderId: 'tch-david',
    senderName: 'Prof. David Miller',
    senderRole: 'Física y Matemáticas',
    senderAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=240&auto=format&fit=crop&q=80',
    timestamp: '09:41 AM',
    regardingStudent: 'Mateo Rojas (10ºA)',
    isUrgent: true,
    preview: 'Faltó a las dos primeras horas nuevamente hoy. Requerimos agendar una intervención urgente.',
    unreadCount: 2,
    isRead: false,
    conversation: [
      {
        id: 'msg-1',
        sender: 'Prof. David Miller',
        text: 'Hola Elena, te escribo porque Mateo Rojas no se presentó a clase de Física a primera hora.',
        time: '09:35 AM',
        isMe: false
      },
      {
        id: 'msg-2',
        sender: 'Prof. David Miller',
        text: 'Faltó a las dos primeras horas nuevamente hoy. Requerimos agendar una intervención urgente con su tutor.',
        time: '09:41 AM',
        isMe: false
      }
    ]
  },
  {
    id: 'chat-2',
    senderId: 'tch-sarah',
    senderName: 'Sarah Jenkins (Bio)',
    senderRole: 'Ciencias Biológicas',
    senderAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=240&auto=format&fit=crop&q=80',
    timestamp: 'Ayer',
    regardingStudent: 'Proyecto Grupo 11B',
    isUrgent: false,
    preview: 'La dinámica en el grupo 3 mejoró bastante. Sofia asumió el liderazgo del laboratorio con mucho éxito.',
    isRead: true,
    conversation: [
      {
        id: 'msg-3',
        sender: 'Sarah Jenkins',
        text: 'La dinámica en el grupo 3 mejoró bastante. Sofia asumió el liderazgo del laboratorio con mucho éxito.',
        time: 'Ayer, 4:20 PM',
        isMe: false
      }
    ]
  },
  {
    id: 'chat-3',
    senderId: 'tch-coach',
    senderName: 'Coach Henderson',
    senderRole: 'Educación Física & Deportes',
    senderAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=240&auto=format&fit=crop&q=80',
    timestamp: 'Martes',
    isUrgent: false,
    preview: '¿Tienes 10 minutos libres para una breve consulta durante la hora del almuerzo?',
    unreadCount: 1,
    isRead: false,
    conversation: [
      {
        id: 'msg-4',
        sender: 'Coach Henderson',
        text: '¿Tienes 10 minutos libres para una breve consulta durante la hora del almuerzo sobre el torneo inter-escolar?',
        time: 'Martes, 11:15 AM',
        isMe: false
      }
    ]
  },
  {
    id: 'chat-4',
    senderId: 'tch-art',
    senderName: 'Art Dept Sync',
    senderRole: '3 Docentes vinculados',
    senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=240&auto=format&fit=crop&q=80',
    timestamp: 'Lunes',
    isUrgent: false,
    preview: 'Excelente plan para el montaje de la exposición de fin de semestre en el auditorio.',
    isRead: true,
    conversation: [
      {
        id: 'msg-5',
        sender: 'Prof. Ramirez',
        text: 'Excelente plan para el montaje de la exposición de fin de semestre en el auditorio.',
        time: 'Lunes, 3:00 PM',
        isMe: false
      }
    ]
  }
];

export const mockSchoolEvents: SchoolEvent[] = [
  {
    id: 'evt-1',
    title: 'Festival de Otoño',
    date: 'Octubre 20, 2023',
    time: '3:00 PM',
    type: 'festival',
    description: 'Juegos tradicionales, kermés y muestra artística en la explanada central del campus.',
    location: 'Patio Central'
  },
  {
    id: 'evt-2',
    title: 'Exámenes Parciales de Periodo',
    date: 'Octubre 23 - 27, 2023',
    time: '08:00 AM - 01:00 PM',
    type: 'exam',
    description: 'Evaluaciones troncales del segundo bloque. Se solicita asistencia puntual y descansada.',
    location: 'Aulas Asignadas'
  },
  {
    id: 'evt-3',
    title: 'Reunión General de Padres y Docentes',
    date: 'Octubre 18, 2023',
    time: '04:00 PM',
    type: 'meeting',
    description: 'Revisión individualizada de avances académicos y semáforo de riesgo por grupo.',
    location: 'Auditorio & Aulas'
  },
  {
    id: 'evt-4',
    title: 'Feria de Ciencias & Robótica',
    date: 'Octubre 28, 2023',
    time: '10:00 AM',
    type: 'academic',
    description: 'Presentación de proyectos científicos y demostración de prototipos por grado.',
    location: 'Laboratorios de Ciencias'
  }
];

export const mockStudentInbox: StudentInboxMessage[] = [
  {
    id: 'inbox-1',
    sender: "Oficina de Registro Escolar",
    senderRole: 'Servicios Escolares',
    subject: 'Acción Requerida: Retención por Pago de Biblioteca',
    preview: 'Cuentas con una retención administrativa por adeudo en cuota de material bibliográfico ($150.00 MXN).',
    body: 'Estimado alumno, le informamos que actualmente su cuenta presenta una retención temporal por concepto de cuota de biblioteca por un monto de $150.00 MXN. Por favor liquide este saldo en ventanilla o en línea antes de la apertura del periodo de inscripciones de materias para asegurar sus horarios preferenciales.',
    time: '10:42 AM',
    date: 'Hoy',
    category: 'urgent',
    isUnread: true,
    actionRequired: true,
    actionType: 'pay_balance'
  },
  {
    id: 'inbox-2',
    sender: 'Prof. Sarah Miller',
    senderRole: 'Docente de Historia',
    subject: 'Retroalimentación sobre el Ensayo Parcial',
    preview: 'Hola Leo, excelente análisis en tu entrega. Te dejé comentarios puntuales en el capítulo 3...',
    body: 'Hola Leo, excelente trabajo en tu reciente entrega de historia. Quería compartirte algunas sugerencias sobre la fundamentación del tercer capítulo para que puedas pulir tu proyecto final y aspirar a la mención honorífica.',
    time: 'Ayer',
    date: 'Ayer',
    category: 'direct',
    isUnread: true
  },
  {
    id: 'inbox-3',
    sender: 'Actividades Estudiantiles',
    senderRole: 'Coordinación Cultural',
    subject: 'Próximo: Festival de Otoño en el Campus',
    preview: 'Acompáñanos este viernes para la tradicional convivencia con música en vivo y stands...',
    body: 'Te invitamos a participar en el Festival de Otoño. Habrá torneos relámpago, presentaciones musicales y stands de comida tradicional organizados por las diferentes academias.',
    time: '12 Oct',
    date: '12 Octubre',
    category: 'events',
    isUnread: false
  },
  {
    id: 'inbox-4',
    sender: 'Departamento de Ciencias',
    senderRole: 'Laboratorios',
    subject: 'Actualización de Horario de Laboratorio',
    preview: 'Las sesiones vespertinas de BIO201 se trasladarán al Aula 402 por mantenimiento de equipo.',
    body: 'Por medio de la presente se notifica a todos los alumnos inscritos que a partir del próximo lunes las prácticas se realizarán en el aula 402 debido a trabajos de calibración en el laboratorio principal.',
    time: '10 Oct',
    date: '10 Octubre',
    category: 'academic',
    isUnread: false
  }
];

export const mockInstitutionProfile: InstitutionProfile = {
  name: 'Terra Academy',
  cct: '09DST0001Z',
  address: 'Av. de los Insurgentes Sur 123, Roma Norte, Cuauhtémoc, 06700 Ciudad de México, CDMX',
  logo: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=240&auto=format&fit=crop&q=80',
  totalSeats: 500,
  usedSeats: 342,
  plan: 'Plan Institucional Premium',
  renewDate: '24 de Octubre, 2024',
  primaryColor: '#4a7c59',
  interfaceTheme: 'light'
};
