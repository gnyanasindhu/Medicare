import type { Hospital, Doctor, ScanType, Booking, Payment, User, DoctorRating, Patient } from "./types"

// Mock Users (mutable to allow dynamic patient registration)
export let mockUsers: User[] = [
  {
    id: "user-1",
    email: "patient@medicare.com",
    name: "John Doe",
    phone: "9876543210",
    role: "patient",
  },
  {
    id: "admin-1",
    email: "admin@cityhospital.com",
    name: "Dr. Admin",
    phone: "9876543211",
    role: "admin",
    hospitalId: "hosp-1",
  },
  {
    id: "admin-2",
    email: "admin@apollo.com",
    name: "Apollo Admin",
    phone: "9876543212",
    role: "admin",
    hospitalId: "hosp-2",
  },
]

// Mock Patients with booking history
export let mockPatients: Patient[] = [
  {
    id: "user-1",
    name: "John Doe",
    email: "patient@medicare.com",
    phone: "9876543210",
    password: "1234",
    bookingHistory: [],
    totalAppointments: 0,
    completedCheckups: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
]

// Mock Hospitals with unique admin credentials
export const mockHospitals: Hospital[] = [
  {
    id: "hosp-1",
    name: "City General Hospital",
    state: "Karnataka",
    district: "Bangalore Urban",
    type: "government",
    address: "MG Road, Bangalore - 560001",
    phone: "080-12345678",
    adminEmail: "admin@citygeneral.com",
    adminPassword: "city1234",
  },
  {
    id: "hosp-2",
    name: "Apollo Hospital",
    state: "Karnataka",
    district: "Bangalore Urban",
    type: "private",
    address: "Bannerghatta Road, Bangalore - 560076",
    phone: "080-23456789",
    adminEmail: "admin@apolloblr.com",
    adminPassword: "apollo1234",
  },
  {
    id: "hosp-3",
    name: "District Government Hospital",
    state: "Karnataka",
    district: "Mysore",
    type: "government",
    address: "Irwin Road, Mysore - 570001",
    phone: "0821-12345678",
    adminEmail: "admin@districtmysore.com",
    adminPassword: "mysore1234",
  },
  {
    id: "hosp-4",
    name: "Manipal Hospital",
    state: "Karnataka",
    district: "Mysore",
    type: "private",
    address: "KRS Road, Mysore - 570016",
    phone: "0821-23456789",
    adminEmail: "admin@manipalmysore.com",
    adminPassword: "manipal1234",
  },
  {
    id: "hosp-5",
    name: "Government Medical College",
    state: "Tamil Nadu",
    district: "Chennai",
    type: "government",
    address: "Park Town, Chennai - 600003",
    phone: "044-12345678",
    adminEmail: "admin@gmcchennai.com",
    adminPassword: "gmc1234",
  },
  {
    id: "hosp-6",
    name: "Fortis Malar Hospital",
    state: "Tamil Nadu",
    district: "Chennai",
    type: "private",
    address: "Adyar, Chennai - 600020",
    phone: "044-23456789",
    adminEmail: "admin@fortischennai.com",
    adminPassword: "fortis1234",
  },
  {
    id: "hosp-7",
    name: "Government General Hospital",
    state: "Tamil Nadu",
    district: "Coimbatore",
    type: "government",
    address: "Avinashi Road, Coimbatore - 641018",
    phone: "0422-12345678",
    adminEmail: "admin@gghcbe.com",
    adminPassword: "ggh1234",
  },
  {
    id: "hosp-8",
    name: "KMCH Hospital",
    state: "Tamil Nadu",
    district: "Coimbatore",
    type: "private",
    address: "Avinashi Road, Coimbatore - 641014",
    phone: "0422-23456789",
    adminEmail: "admin@kmch.com",
    adminPassword: "kmch1234",
  },
  {
    id: "hosp-9",
    name: "AIIMS Delhi",
    state: "Delhi",
    district: "New Delhi",
    type: "government",
    address: "Ansari Nagar, New Delhi - 110029",
    phone: "011-12345678",
    adminEmail: "admin@aiimsdelhi.com",
    adminPassword: "aiims1234",
  },
  {
    id: "hosp-10",
    name: "Max Super Specialty Hospital",
    state: "Delhi",
    district: "New Delhi",
    type: "private",
    address: "Saket, New Delhi - 110017",
    phone: "011-23456789",
    adminEmail: "admin@maxdelhi.com",
    adminPassword: "max1234",
  },
  {
    id: "hosp-11",
    name: "King Edward Memorial Hospital",
    state: "Maharashtra",
    district: "Mumbai",
    type: "government",
    address: "Parel, Mumbai - 400012",
    phone: "022-12345678",
    adminEmail: "admin@kemmumbai.com",
    adminPassword: "kem1234",
  },
  {
    id: "hosp-12",
    name: "Lilavati Hospital",
    state: "Maharashtra",
    district: "Mumbai",
    type: "private",
    address: "Bandra West, Mumbai - 400050",
    phone: "022-23456789",
    adminEmail: "admin@lilavatimumbai.com",
    adminPassword: "lilavati1234",
  },
  {
    id: "hosp-13",
    name: "Safdarjung Hospital",
    state: "Delhi",
    district: "New Delhi",
    type: "government",
    address: "Safdarjung, New Delhi - 110011",
    phone: "011-12345678",
    adminEmail: "admin@safdarjung.com",
    adminPassword: "safdar1234",
  },
  {
    id: "hosp-14",
    name: "Jaslok Hospital",
    state: "Maharashtra",
    district: "Mumbai",
    type: "private",
    address: "Peddar Road, Mumbai - 400026",
    phone: "022-23456789",
    adminEmail: "admin@jaslokmumbai.com",
    adminPassword: "jaslok1234",
  },
  {
    id: "hosp-15",
    name: "IGMC Chandigarh",
    state: "Punjab",
    district: "Chandigarh",
    type: "government",
    address: "Sector 32, Chandigarh - 160030",
    phone: "0172-12345678",
    adminEmail: "admin@igmcchandigarh.com",
    adminPassword: "igmc1234",
  },
  {
    id: "hosp-16",
    name: "Fortis Hospital Mohali",
    state: "Punjab",
    district: "Mohali",
    type: "private",
    address: "Sector 62, Mohali - 160062",
    phone: "0172-12345678",
    adminEmail: "admin@fortismohali.com",
    adminPassword: "fortismohali1234",
  },
  {
    id: "hosp-17",
    name: "NIMHANS Bangalore",
    state: "Karnataka",
    district: "Bangalore Rural",
    type: "government",
    address: "Hosur Road, Bangalore - 560029",
    phone: "080-12345678",
    adminEmail: "admin@nimhans.com",
    adminPassword: "nimhans1234",
  },
  {
    id: "hosp-18",
    name: "Columbia Asia Hospital",
    state: "Karnataka",
    district: "Bangalore Rural",
    type: "private",
    address: "Yelahanka, Bangalore - 560064",
    phone: "080-12345678",
    adminEmail: "admin@columbiablr.com",
    adminPassword: "columbia1234",
  }
]

// Mock Doctors
export let mockDoctors: Doctor[] = [
  // City General Hospital
  {
    id: "doc-1",
    hospitalId: "hosp-1",
    name: "Dr. Rajesh Kumar",
    specialization: "General Medicine",
    experience: 15,
    available: true,
    consultationFee: 200,
    rating: 4.5,
    totalRatings: 128,
  },
  {
    id: "doc-2",
    hospitalId: "hosp-1",
    name: "Dr. Priya Sharma",
    specialization: "Cardiology",
    experience: 12,
    available: true,
    consultationFee: 500,
    rating: 4.8,
    totalRatings: 95,
  },
  {
    id: "doc-3",
    hospitalId: "hosp-1",
    name: "Dr. Anil Verma",
    specialization: "Orthopedics",
    experience: 10,
    available: true,
    consultationFee: 400,
    rating: 4.2,
    totalRatings: 67,
  },
  {
    id: "doc-3a",
    hospitalId: "hosp-1",
    name: "Dr. Sarah Johnson",
    specialization: "Pediatrics",
    experience: 8,
    available: true,
    consultationFee: 350,
    rating: 4.7,
    totalRatings: 89,
  },
  {
    id: "doc-3b",
    hospitalId: "hosp-1",
    name: "Dr. Michael Chen",
    specialization: "Neurology",
    experience: 14,
    available: true,
    consultationFee: 800,
    rating: 4.6,
    totalRatings: 73,
  },
  // Apollo Hospital
  {
    id: "doc-4",
    hospitalId: "hosp-2",
    name: "Dr. Meera Reddy",
    specialization: "General Medicine",
    experience: 18,
    available: true,
    consultationFee: 800,
    rating: 4.9,
    totalRatings: 210,
  },
  {
    id: "doc-5",
    hospitalId: "hosp-2",
    name: "Dr. Suresh Nair",
    specialization: "Cardiology",
    experience: 20,
    available: true,
    consultationFee: 1200,
    rating: 4.7,
    totalRatings: 175,
  },
  {
    id: "doc-6",
    hospitalId: "hosp-2",
    name: "Dr. Kavitha Menon",
    specialization: "Dermatology",
    experience: 8,
    available: true,
    consultationFee: 700,
    rating: 4.4,
    totalRatings: 89,
  },
  {
    id: "doc-7",
    hospitalId: "hosp-2",
    name: "Dr. Vikram Patel",
    specialization: "Neurology",
    experience: 14,
    available: true,
    consultationFee: 1500,
    rating: 4.6,
    totalRatings: 132,
  },
  {
    id: "doc-7a",
    hospitalId: "hosp-2",
    name: "Dr. Anita Desai",
    specialization: "Gynecology",
    experience: 16,
    available: true,
    consultationFee: 900,
    rating: 4.8,
    totalRatings: 94,
  },
  // District Government Hospital
  {
    id: "doc-8",
    hospitalId: "hosp-3",
    name: "Dr. Ramesh Gowda",
    specialization: "General Medicine",
    experience: 20,
    available: true,
    consultationFee: 100,
    rating: 4.3,
    totalRatings: 245,
  },
  {
    id: "doc-9",
    hospitalId: "hosp-3",
    name: "Dr. Lakshmi Devi",
    specialization: "Gynecology",
    experience: 16,
    available: true,
    consultationFee: 150,
    rating: 4.6,
    totalRatings: 78,
  },
  // Manipal Hospital
  {
    id: "doc-10",
    hospitalId: "hosp-4",
    name: "Dr. Ashok Hegde",
    specialization: "Oncology",
    experience: 22,
    available: true,
    consultationFee: 2000,
    rating: 4.7,
    totalRatings: 95,
  },
  {
    id: "doc-11",
    hospitalId: "hosp-4",
    name: "Dr. Shweta Rao",
    specialization: "Pediatrics",
    experience: 10,
    available: true,
    consultationFee: 600,
    rating: 4.5,
    totalRatings: 112,
  },
  // More doctors for other hospitals
  {
    id: "doc-12",
    hospitalId: "hosp-5",
    name: "Dr. Karthik Rajan",
    specialization: "General Medicine",
    experience: 25,
    available: true,
    consultationFee: 150,
    rating: 4.4,
    totalRatings: 156,
  },
  {
    id: "doc-13",
    hospitalId: "hosp-6",
    name: "Dr. Ananya Iyer",
    specialization: "Cardiology",
    experience: 15,
    available: true,
    consultationFee: 1000,
    rating: 4.8,
    totalRatings: 87,
  },
  {
    id: "doc-14",
    hospitalId: "hosp-7",
    name: "Dr. Senthil Kumar",
    specialization: "Orthopedics",
    experience: 18,
    available: true,
    consultationFee: 200,
    rating: 4.3,
    totalRatings: 92,
  },
  {
    id: "doc-15",
    hospitalId: "hosp-8",
    name: "Dr. Deepa Murthy",
    specialization: "Dermatology",
    experience: 12,
    available: true,
    consultationFee: 800,
    rating: 4.6,
    totalRatings: 103,
  },
  // AIIMS Delhi doctors
  {
    id: "doc-16",
    hospitalId: "hosp-9",
    name: "Dr. Arvind Kumar",
    specialization: "General Medicine",
    experience: 30,
    available: true,
    consultationFee: 300,
    rating: 4.9,
    totalRatings: 412,
  },
  {
    id: "doc-17",
    hospitalId: "hosp-9",
    name: "Dr. Preeti Singh",
    specialization: "Pediatrics",
    experience: 12,
    available: true,
    consultationFee: 250,
    rating: 4.7,
    totalRatings: 198,
  },
  {
    id: "doc-18",
    hospitalId: "hosp-9",
    name: "Dr. Rajat Gupta",
    specialization: "Cardiology",
    experience: 25,
    available: true,
    consultationFee: 800,
    rating: 4.8,
    totalRatings: 287,
  },
  {
    id: "doc-19",
    hospitalId: "hosp-9",
    name: "Dr. Meena Patel",
    specialization: "Neurology",
    experience: 20,
    available: true,
    consultationFee: 1000,
    rating: 4.5,
    totalRatings: 156,
  },
  // Max Super Specialty Hospital doctors
  {
    id: "doc-20",
    hospitalId: "hosp-10",
    name: "Dr. Sanjay Kapoor",
    specialization: "Orthopedics",
    experience: 28,
    available: true,
    consultationFee: 1500,
    rating: 4.6,
    totalRatings: 203,
  },
  {
    id: "doc-21",
    hospitalId: "hosp-10",
    name: "Dr. Ritu Malhotra",
    specialization: "Gynecology",
    experience: 15,
    available: true,
    consultationFee: 1200,
    rating: 4.9,
    totalRatings: 178,
  },
]

// Mock Scan Types
export const mockScanTypes: ScanType[] = [
  {
    id: "scan-1",
    name: "Pregnancy Scan",
    icon: "Baby",
    description: "Ultrasound scan for pregnancy monitoring",
    baseFee: 1500,
  },
  {
    id: "scan-2",
    name: "Ultrasound",
    icon: "Waves",
    description: "General ultrasound examination",
    baseFee: 800,
  },
  {
    id: "scan-3",
    name: "MRI",
    icon: "Scan",
    description: "Magnetic Resonance Imaging",
    baseFee: 5000,
  },
  {
    id: "scan-4",
    name: "CT Scan",
    icon: "CircleDot",
    description: "Computed Tomography scan",
    baseFee: 3000,
  },
  {
    id: "scan-5",
    name: "X-Ray",
    icon: "Bone",
    description: "X-Ray imaging",
    baseFee: 500,
  },
  {
    id: "scan-6",
    name: "Blood Test",
    icon: "Droplet",
    description: "Complete blood count and analysis",
    baseFee: 400,
  },
  {
    id: "scan-7",
    name: "ECG",
    icon: "Activity",
    description: "Electrocardiogram heart test",
    baseFee: 300,
  },
]

// In-memory store for bookings and payments
export let bookings: Booking[] = [
  {
    id: "booking-1",
    patientId: "user-1",
    patientName: "John Doe",
    patientPhone: "9876543210",
    patientEmail: "patient@medicare.com",
    hospitalId: "hosp-1",
    hospitalName: "City General Hospital",
    type: "doctor",
    doctorId: "doc-1",
    doctorName: "Dr. Rajesh Kumar",
    tokenNumber: "TOK001",
    status: "pending",
    paymentStatus: "not_set",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "booking-2",
    patientId: "user-1",
    patientName: "John Doe",
    patientPhone: "9876543210",
    patientEmail: "patient@medicare.com",
    hospitalId: "hosp-2",
    hospitalName: "Apollo Hospital",
    type: "doctor",
    doctorId: "doc-2",
    doctorName: "Dr. Priya Sharma",
    tokenNumber: "TOK002",
    status: "approved",
    timeSlot: "10:00 AM - 11:00 AM",
    amount: 5000,
    paymentStatus: "pending",
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
  },
]

let payments: Payment[] = [
  {
    id: "pay-1",
    bookingId: "booking-2",
    amount: 5000,
    status: "pending",
  },
]

let tokenCounter = 3

// In-memory store for doctor ratings
let doctorRatings: DoctorRating[] = []

// Helper functions
export function getStates(): string[] {
  return [...new Set(mockHospitals.map((h) => h.state))]
}

export function getDistricts(state: string): string[] {
  return [
    ...new Set(
      mockHospitals.filter((h) => h.state === state).map((h) => h.district)
    ),
  ]
}

export function getHospitals(
  state: string,
  district: string,
  type?: "government" | "private"
): Hospital[] {
  return mockHospitals.filter(
    (h) =>
      h.state === state && h.district === district && (!type || h.type === type)
  )
}

export function getHospitalById(id: string): Hospital | undefined {
  return mockHospitals.find((h) => h.id === id)
}

export function getDoctors(hospitalId: string): Doctor[] {
  return mockDoctors.filter((d) => d.hospitalId === hospitalId)
}

export function getDoctorsBySpecialization(
  hospitalId: string,
  specialization: string
): Doctor[] {
  return mockDoctors.filter(
    (d) => d.hospitalId === hospitalId && d.specialization === specialization
  )
}

export function getSpecializations(hospitalId: string): string[] {
  return [
    ...new Set(
      mockDoctors
        .filter((d) => d.hospitalId === hospitalId)
        .map((d) => d.specialization)
    ),
  ]
}

export function getDoctorById(id: string): Doctor | undefined {
  return mockDoctors.find((d) => d.id === id)
}

export function getScanTypes(): ScanType[] {
  return mockScanTypes
}

export function getScanTypeById(id: string): ScanType | undefined {
  return mockScanTypes.find((s) => s.id === id)
}

// Booking functions
export function getBookings(): Booking[] {
  return bookings
}

export function getBookingsByPatient(patientId: string): Booking[] {
  return bookings.filter((b) => b.patientId === patientId)
}

export function getBookingsByHospital(hospitalId: string): Booking[] {
  return bookings.filter((b) => b.hospitalId === hospitalId)
}

export function getBookingById(id: string): Booking | undefined {
  return bookings.find((b) => b.id === id)
}

export function createBooking(booking: Omit<Booking, "id" | "tokenNumber" | "status" | "createdAt" | "updatedAt">): Booking {
  const newBooking: Booking = {
    ...booking,
    id: `booking-${Date.now()}`,
    tokenNumber: `TOK${String(tokenCounter++).padStart(3, "0")}`,
    status: "pending",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  bookings = [...bookings, newBooking]
  
  // Update patient booking history
  updatePatientBookingHistory(booking.patientId, newBooking.id)
  
  return newBooking
}

export function updateBooking(
  id: string,
  updates: Partial<Booking>
): Booking | undefined {
  const index = bookings.findIndex((b) => b.id === id)
  if (index === -1) return undefined

  bookings[index] = { ...bookings[index], ...updates }
  return bookings[index]
}

export function approveBooking(
  id: string,
  timeSlot: string,
  amount: number
): Booking | undefined {
  const booking = updateBooking(id, {
    status: "approved",
    timeSlot,
    amount,
    paymentStatus: "pending",
    updatedAt: new Date().toISOString(),
  })

  if (booking) {
    // Create payment record
    const payment: Payment = {
      id: `pay-${Date.now()}`,
      bookingId: id,
      amount,
      status: "pending",
    }
    payments = [...payments, payment]
  }

  return booking
}

export function rejectBooking(
  id: string,
  reason: string
): Booking | undefined {
  return updateBooking(id, {
    status: "rejected",
    rejectionReason: reason,
    updatedAt: new Date().toISOString(),
  })
}

export function suggestAlternativeDoctor(
  id: string,
  alternativeDoctorId: string
): Booking | undefined {
  return updateBooking(id, {
    alternativeDoctorId,
  })
}

// Payment functions
export function getPaymentByBookingId(bookingId: string): Payment | undefined {
  return payments.find((p) => p.bookingId === bookingId)
}

export function updatePayment(
  bookingId: string,
  updates: Partial<Payment>
): Payment | undefined {
  const index = payments.findIndex((p) => p.bookingId === bookingId)
  if (index === -1) return undefined

  payments[index] = { ...payments[index], ...updates }
  return payments[index]
}

export function completePayment(
  bookingId: string,
  method: "home" | "hospital" | "now"
): { payment: Payment; booking: Booking } | undefined {
  const payment = updatePayment(bookingId, {
    status: "completed",
    method,
    paidAt: new Date().toISOString(),
  })

  if (!payment) return undefined

  const booking = updateBooking(bookingId, {
    status: "completed",
    updatedAt: new Date().toISOString(),
  })

  if (!booking) return undefined

  return { payment, booking }
}

// Auth functions
export function authenticateUser(
  email: string,
  password: string
): User | undefined {
  // Simple mock authentication - in production, use proper auth
  // First check if this is an existing user
  const existingUser = mockUsers.find((u) => u.email === email && u.role === "patient")
  if (existingUser && password.length >= 4) {
    return existingUser
  }
  
  // Allow any email/password for patient login (mock signup/login)
  if (email && email.includes("@") && password.length >= 4) {
    // Create a new patient user dynamically
    const newUser: User = {
      id: `user-${Date.now()}`,
      email: email,
      name: email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
      phone: "0000000000",
      role: "patient",
    }
    // Add to mock users for session persistence
    mockUsers.push(newUser)
    return newUser
  }
  return undefined
}

export function authenticateHospitalAdmin(
  hospitalId: string,
  email: string,
  password: string
): User | undefined {
  const hospital = mockHospitals.find((h) => h.id === hospitalId)
  if (!hospital) return undefined
  
  if (hospital.adminEmail === email && hospital.adminPassword === password) {
    // Create an admin user for this hospital
    return {
      id: `admin-${hospitalId}`,
      email: hospital.adminEmail,
      name: `${hospital.name} Admin`,
      phone: hospital.phone,
      role: "admin",
      hospitalId: hospital.id,
    }
  }
  return undefined
}

export function getAllHospitals(): Hospital[] {
  return mockHospitals
}

export function getUserById(id: string): User | undefined {
  return mockUsers.find((u) => u.id === id)
}

// Rating functions
export function getDoctorRatings(doctorId: string): DoctorRating[] {
  return doctorRatings.filter((r) => r.doctorId === doctorId)
}

export function createDoctorRating(
  rating: Omit<DoctorRating, "id" | "createdAt">
): DoctorRating {
  const newRating: DoctorRating = {
    ...rating,
    id: `rating-${Date.now()}`,
    createdAt: new Date().toISOString(),
  }
  doctorRatings = [...doctorRatings, newRating]
  
  // Update doctor's rating and totalRatings
  const doctor = mockDoctors.find((d) => d.id === rating.doctorId)
  if (doctor) {
    const allRatings = getDoctorRatings(rating.doctorId)
    const totalRating = allRatings.reduce((sum, r) => sum + r.rating, 0)
    doctor.rating = totalRating / allRatings.length
    doctor.totalRatings = allRatings.length
  }
  
  return newRating
}

export function hasPatientRatedDoctor(patientId: string, doctorId: string): boolean {
  return doctorRatings.some(
    (rating) => rating.patientId === patientId && rating.doctorId === doctorId
  )
}

// Patient booking history functions
export function getPatientByEmail(email: string): Patient | undefined {
  return mockPatients.find((p) => p.email === email)
}

export function updatePatientBookingHistory(patientId: string, bookingId: string): void {
  const patient = mockPatients.find((p) => p.id === patientId)
  if (patient && !patient.bookingHistory.includes(bookingId)) {
    patient.bookingHistory.push(bookingId)
    patient.totalAppointments += 1
    patient.updatedAt = new Date().toISOString()
  }
}

export function markCheckupCompleted(bookingId: string): void {
  const booking = bookings.find((b) => b.id === bookingId)
  if (booking) {
    booking.status = "completed"
    booking.checkupCompletedAt = new Date().toISOString()
    booking.updatedAt = new Date().toISOString()
    
    // Update patient's completed checkups count
    const patient = mockPatients.find((p) => p.id === booking.patientId)
    if (patient) {
      patient.completedCheckups += 1
      patient.updatedAt = new Date().toISOString()
    }
  }
}

export function getPatientBookingHistory(patientId: string): Booking[] {
  const patient = mockPatients.find((p) => p.id === patientId)
  if (!patient) return []
  
  return bookings
    .filter((booking) => patient.bookingHistory.includes(booking.id))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}
