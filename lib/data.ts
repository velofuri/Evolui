// Tipos
export type PatientStatus = 'ativo' | 'inativo' | 'em-pausa'
export type GoalStatus = 'aberto' | 'em-andamento' | 'concluido'
export type ActivityType = 'sessao' | 'objetivo-criado' | 'objetivo-concluido' | 'avaliacao'

export interface Patient {
  id: string
  name: string
  email: string
  phone: string
  birthDate: string
  startDate: string
  status: PatientStatus
  reason: string
  notes: string
  lastSession: string | null
  nextSession: string | null
  goalsCount: number
  completedGoals: number
}

export interface Session {
  id: string
  patientId: string
  patientName: string
  date: string
  duration: number
  summary: string
  notes: string
}

export interface Goal {
  id: string
  patientId: string
  patientName: string
  title: string
  description: string
  status: GoalStatus
  createdAt: string
  completedAt: string | null
}

export interface Evaluation {
  id: string
  patientId: string
  patientName: string
  date: string
  anxiety: number
  mood: number
  sleep: number
  stress: number
  notes: string
}

export interface Activity {
  id: string
  type: ActivityType
  description: string
  patientName: string
  date: string
}

// Dados fictícios
export const patients: Patient[] = [
  {
    id: '1',
    name: 'Maria Silva',
    email: 'maria.silva@email.com',
    phone: '(11) 99999-1234',
    birthDate: '1990-05-15',
    startDate: '2024-01-10',
    status: 'ativo',
    reason: 'Ansiedade e dificuldades no trabalho',
    notes: 'Paciente colaborativa, boa adesão ao tratamento',
    lastSession: '2026-05-28',
    nextSession: '2026-06-04',
    goalsCount: 4,
    completedGoals: 2,
  },
  {
    id: '2',
    name: 'João Santos',
    email: 'joao.santos@email.com',
    phone: '(11) 98888-5678',
    birthDate: '1985-08-22',
    startDate: '2023-11-05',
    status: 'ativo',
    reason: 'Depressão e problemas de relacionamento',
    notes: 'Progresso significativo nos últimos meses',
    lastSession: '2026-05-25',
    nextSession: '2026-06-01',
    goalsCount: 3,
    completedGoals: 1,
  },
  {
    id: '3',
    name: 'Ana Costa',
    email: 'ana.costa@email.com',
    phone: '(11) 97777-9012',
    birthDate: '1995-03-10',
    startDate: '2024-03-20',
    status: 'ativo',
    reason: 'Autoestima e autoconfiança',
    notes: 'Respondendo bem às técnicas de TCC',
    lastSession: '2026-05-30',
    nextSession: '2026-06-06',
    goalsCount: 5,
    completedGoals: 3,
  },
  {
    id: '4',
    name: 'Pedro Oliveira',
    email: 'pedro.oliveira@email.com',
    phone: '(11) 96666-3456',
    birthDate: '1978-12-01',
    startDate: '2023-08-15',
    status: 'em-pausa',
    reason: 'Estresse ocupacional e burnout',
    notes: 'Pausou tratamento por viagem de trabalho',
    lastSession: '2026-04-15',
    nextSession: null,
    goalsCount: 6,
    completedGoals: 4,
  },
  {
    id: '5',
    name: 'Carla Mendes',
    email: 'carla.mendes@email.com',
    phone: '(11) 95555-7890',
    birthDate: '1992-07-18',
    startDate: '2025-01-08',
    status: 'ativo',
    reason: 'Transtorno de ansiedade generalizada',
    notes: 'Iniciando processo terapêutico',
    lastSession: '2026-05-29',
    nextSession: '2026-06-05',
    goalsCount: 2,
    completedGoals: 0,
  },
  {
    id: '6',
    name: 'Roberto Lima',
    email: 'roberto.lima@email.com',
    phone: '(11) 94444-1122',
    birthDate: '1988-09-25',
    startDate: '2022-06-10',
    status: 'inativo',
    reason: 'Fobia social',
    notes: 'Alta terapêutica em março de 2026',
    lastSession: '2026-03-20',
    nextSession: null,
    goalsCount: 8,
    completedGoals: 8,
  },
]

export const sessions: Session[] = [
  {
    id: '1',
    patientId: '1',
    patientName: 'Maria Silva',
    date: '2026-05-28',
    duration: 50,
    summary: 'Discussão sobre técnicas de respiração para ansiedade',
    notes:
      'Paciente relatou melhora significativa após praticar técnicas diariamente. Apresentou situação de conflito no trabalho que gerou ansiedade.',
  },
  {
    id: '2',
    patientId: '2',
    patientName: 'João Santos',
    date: '2026-05-25',
    duration: 50,
    summary: 'Análise de padrões de pensamento negativos',
    notes:
      'Identificamos padrões cognitivos disfuncionais relacionados ao relacionamento. Paciente demonstrou insight sobre comportamentos autodestrutivos.',
  },
  {
    id: '3',
    patientId: '3',
    patientName: 'Ana Costa',
    date: '2026-05-30',
    duration: 45,
    summary: 'Exercícios de autoafirmação e valorização',
    notes:
      'Paciente completou diário de conquistas da semana. Relatou episódio de sucesso no trabalho onde aplicou técnicas discutidas.',
  },
  {
    id: '4',
    patientId: '5',
    patientName: 'Carla Mendes',
    date: '2026-05-29',
    duration: 50,
    summary: 'Introdução à técnica de exposição gradual',
    notes:
      'Construímos hierarquia de situações ansiogênicas. Paciente demonstrou resistência inicial mas aceitou começar com exposições leves.',
  },
  {
    id: '5',
    patientId: '1',
    patientName: 'Maria Silva',
    date: '2026-05-21',
    duration: 50,
    summary: 'Revisão de progresso e ajuste de metas',
    notes:
      'Revisamos objetivos terapêuticos. Paciente demonstrou progresso consistente na gestão da ansiedade no ambiente de trabalho.',
  },
]

export const goals: Goal[] = [
  {
    id: '1',
    patientId: '1',
    patientName: 'Maria Silva',
    title: 'Reduzir episódios de ansiedade no trabalho',
    description: 'Diminuir de 5 para 2 episódios semanais de ansiedade intensa no ambiente profissional',
    status: 'em-andamento',
    createdAt: '2024-01-15',
    completedAt: null,
  },
  {
    id: '2',
    patientId: '1',
    patientName: 'Maria Silva',
    title: 'Praticar técnicas de respiração diariamente',
    description: 'Realizar exercícios de respiração por pelo menos 10 minutos todos os dias',
    status: 'concluido',
    createdAt: '2024-01-15',
    completedAt: '2024-03-20',
  },
  {
    id: '3',
    patientId: '2',
    patientName: 'João Santos',
    title: 'Identificar gatilhos emocionais',
    description: 'Reconhecer e documentar situações que desencadeiam episódios depressivos',
    status: 'em-andamento',
    createdAt: '2023-11-10',
    completedAt: null,
  },
  {
    id: '4',
    patientId: '3',
    patientName: 'Ana Costa',
    title: 'Diário de autoafirmação',
    description: 'Manter registro diário de conquistas e qualidades positivas',
    status: 'concluido',
    createdAt: '2024-03-25',
    completedAt: '2024-06-15',
  },
  {
    id: '5',
    patientId: '5',
    patientName: 'Carla Mendes',
    title: 'Exposição gradual a situações sociais',
    description: 'Participar de pelo menos uma atividade social por semana',
    status: 'aberto',
    createdAt: '2025-01-15',
    completedAt: null,
  },
  {
    id: '6',
    patientId: '3',
    patientName: 'Ana Costa',
    title: 'Estabelecer limites saudáveis',
    description: 'Aprender a dizer não em situações que causam desconforto',
    status: 'em-andamento',
    createdAt: '2024-04-10',
    completedAt: null,
  },
]

export const evaluations: Evaluation[] = [
  {
    id: '1',
    patientId: '1',
    patientName: 'Maria Silva',
    date: '2026-05-28',
    anxiety: 4,
    mood: 7,
    sleep: 6,
    stress: 5,
    notes: 'Melhora na qualidade do sono após início de técnicas de relaxamento',
  },
  {
    id: '2',
    patientId: '1',
    patientName: 'Maria Silva',
    date: '2026-04-28',
    anxiety: 6,
    mood: 5,
    sleep: 4,
    stress: 7,
    notes: 'Período de maior estresse devido a projeto no trabalho',
  },
  {
    id: '3',
    patientId: '1',
    patientName: 'Maria Silva',
    date: '2026-03-28',
    anxiety: 7,
    mood: 4,
    sleep: 4,
    stress: 8,
    notes: 'Início de novo projeto aumentou níveis de ansiedade',
  },
  {
    id: '4',
    patientId: '2',
    patientName: 'João Santos',
    date: '2026-05-25',
    anxiety: 5,
    mood: 6,
    sleep: 5,
    stress: 4,
    notes: 'Estabilização do humor após ajuste de rotina',
  },
  {
    id: '5',
    patientId: '3',
    patientName: 'Ana Costa',
    date: '2026-05-30',
    anxiety: 3,
    mood: 8,
    sleep: 7,
    stress: 3,
    notes: 'Excelente progresso em todas as áreas',
  },
  {
    id: '6',
    patientId: '5',
    patientName: 'Carla Mendes',
    date: '2026-05-29',
    anxiety: 7,
    mood: 5,
    sleep: 5,
    stress: 6,
    notes: 'Ansiedade ainda elevada, mas com sinais de melhora',
  },
]

export const activities: Activity[] = [
  {
    id: '1',
    type: 'sessao',
    description: 'Sessão realizada',
    patientName: 'Ana Costa',
    date: '2026-05-30',
  },
  {
    id: '2',
    type: 'avaliacao',
    description: 'Avaliação registrada',
    patientName: 'Ana Costa',
    date: '2026-05-30',
  },
  {
    id: '3',
    type: 'sessao',
    description: 'Sessão realizada',
    patientName: 'Carla Mendes',
    date: '2026-05-29',
  },
  {
    id: '4',
    type: 'objetivo-criado',
    description: 'Novo objetivo criado: Exposição gradual a situações sociais',
    patientName: 'Carla Mendes',
    date: '2026-05-29',
  },
  {
    id: '5',
    type: 'sessao',
    description: 'Sessão realizada',
    patientName: 'Maria Silva',
    date: '2026-05-28',
  },
  {
    id: '6',
    type: 'objetivo-concluido',
    description: 'Objetivo concluído: Diário de autoafirmação',
    patientName: 'Ana Costa',
    date: '2026-05-27',
  },
  {
    id: '7',
    type: 'sessao',
    description: 'Sessão realizada',
    patientName: 'João Santos',
    date: '2026-05-25',
  },
]

// Dados para gráfico de evolução
export const evolutionData = [
  { month: 'Jan', media: 5.2 },
  { month: 'Fev', media: 5.5 },
  { month: 'Mar', media: 5.8 },
  { month: 'Abr', media: 6.2 },
  { month: 'Mai', media: 6.5 },
  { month: 'Jun', media: 6.8 },
]

// Funções auxiliares
export function getPatientById(id: string): Patient | undefined {
  return patients.find((p) => p.id === id)
}

export function getSessionsByPatient(patientId: string): Session[] {
  return sessions.filter((s) => s.patientId === patientId)
}

export function getGoalsByPatient(patientId: string): Goal[] {
  return goals.filter((g) => g.patientId === patientId)
}

export function getEvaluationsByPatient(patientId: string): Evaluation[] {
  return evaluations.filter((e) => e.patientId === patientId)
}

export function getStatusLabel(status: PatientStatus): string {
  const labels = {
    ativo: 'Ativo',
    inativo: 'Inativo',
    'em-pausa': 'Em Pausa',
  }
  return labels[status]
}

export function getGoalStatusLabel(status: GoalStatus): string {
  const labels = {
    aberto: 'Aberto',
    'em-andamento': 'Em Andamento',
    concluido: 'Concluído',
  }
  return labels[status]
}
