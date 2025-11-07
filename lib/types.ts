export interface User {
  _id?: string
  telegramId: number
  firstName: string
  lastName: string
  username?: string
  phone?: string
  room?: string
  email?: string
  photoUrl?: string
  isAdmin?: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Question {
  id: string
  text: string
  type: "text" | "radio" | "checkbox" | "textarea"
  options?: string[]
  required: boolean
}

export interface Survey {
  _id?: string
  title: string
  description: string
  questions: Question[]
  createdBy: string // User telegramId
  deadline?: Date
  status: "active" | "closed"
  responses: {
    userId: string
    telegramId: number
    answers: Record<string, any>
    submittedAt: Date
  }[]
  createdAt: Date
  updatedAt: Date
}

export interface Event {
  _id?: string
  title: string
  description: string
  image?: string
  date: Date
  location: string
  createdBy: string
  participants: {
    userId: string
    telegramId: number
    joinedAt: Date
  }[]
  createdAt: Date
  updatedAt: Date
}

export interface Competition {
  _id?: string
  title: string
  description: string
  rules: string
  startDate: Date
  endDate: Date
  prize: string
  createdBy: string
  participants: {
    userId: string
    telegramId: number
    score: number
    joinedAt: Date
  }[]
  createdAt: Date
  updatedAt: Date
}

export interface Admin {
  _id?: string
  telegramId: number
  role: "super_admin" | "admin"
  permissions: string[]
  createdAt: Date
}
