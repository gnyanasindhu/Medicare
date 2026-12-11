export type UserRole = "patient" | "admin"

export interface User {
  id: string
  email: string
  name: string
  phone: string
  role: UserRole
  hospitalId?: string
}

export interface Hospital {
  id: string
  name: string
  state: string
  district: string
  type: "government" | "private"
  address: string
  phone: string
  adminEmail: string
  adminPassword: string
}

export interface Doctor {
  id: string
  hospitalId: string
  name: string
  specialization: string
  experience: number
  available: boolean
  consultationFee: number
  rating: number
  totalRatings: number
}

export interface DoctorRating {
  id: string
  doctorId: string
  patientId: string
  bookingId: string
  rating: number
  review?: string
  createdAt: string
}

export interface ScanType {
  id: string
  name: string
  icon: string
  description: string
  baseFee: number
}

export interface Patient {
  id: string
  name: string
  email: string
  phone: string
  password: string
  bookingHistory: string[] // Array of booking IDs
  totalAppointments: number
  completedCheckups: number
  createdAt: string
  updatedAt: string
}

export interface Booking {
  id: string
  patientId: string
  patientName: string
  patientPhone: string
  patientEmail: string
  hospitalId: string
  hospitalName: string
  type: "doctor" | "scan"
  doctorId?: string
  doctorName?: string
  scanTypeId?: string
  scanTypeName?: string
  tokenNumber: string
  status: "pending" | "approved" | "completed" | "rejected"
  timeSlot?: string
  amount?: number
  paymentOption?: "home" | "hospital" | "now"
  paymentStatus?: "pending" | "completed" | "not_set"
  rated?: boolean
  rejectionReason?: string
  alternativeDoctorId?: string
  checkupCompletedAt?: string
  notes?: string
  createdAt: string
  updatedAt: string
}

export interface Payment {
  id: string
  bookingId: string
  amount: number
  status: "pending" | "completed" | "failed"
  method?: "home" | "hospital" | "now"
  paidAt?: string
}

export type BookingStep = 
  | "state"
  | "district" 
  | "hospitalType"
  | "hospital"
  | "specialization"
  | "doctor"
  | "confirm"

export type ScanBookingStep =
  | "state"
  | "district"
  | "hospital"
  | "scanType"
  | "confirm"
