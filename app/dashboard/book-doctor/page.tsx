"use client"

import { useState, useEffect, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  Building2, 
  MapPin, 
  Stethoscope,
  Clock,
  IndianRupee,
  User,
  Star,
  CreditCard,
  Home
} from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { 
  getStates, 
  getDistricts, 
  getHospitals, 
  getHospitalById,
  getSpecializations,
  getDoctorsBySpecialization,
  getDoctorById,
  createBooking
} from "@/lib/data-store"
import type { Hospital, Doctor, BookingStep } from "@/lib/types"

const steps: { key: BookingStep; label: string }[] = [
  { key: "state", label: "State" },
  { key: "district", label: "District" },
  { key: "hospitalType", label: "Type" },
  { key: "hospital", label: "Hospital" },
  { key: "specialization", label: "Specialization" },
  { key: "doctor", label: "Doctor" },
  { key: "confirm", label: "Confirm" },
]

function BookDoctorContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user } = useAuth()
  
  const [currentStep, setCurrentStep] = useState<BookingStep>("state")
  const [selectedState, setSelectedState] = useState("")
  const [selectedDistrict, setSelectedDistrict] = useState("")
  const [selectedType, setSelectedType] = useState<"government" | "private" | "">("")
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(null)
  const [selectedSpecialization, setSelectedSpecialization] = useState("")
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [bookingComplete, setBookingComplete] = useState(false)
  const [tokenNumber, setTokenNumber] = useState("")

  // Check if hospital was passed via URL
  useEffect(() => {
    const hospitalId = searchParams.get("hospital")
    if (hospitalId) {
      const hospital = getHospitalById(hospitalId)
      if (hospital) {
        setSelectedState(hospital.state)
        setSelectedDistrict(hospital.district)
        setSelectedType(hospital.type)
        setSelectedHospital(hospital)
        setCurrentStep("specialization")
      }
    }
  }, [searchParams])

  const states = getStates()
  const districts = selectedState ? getDistricts(selectedState) : []
  const hospitals = selectedState && selectedDistrict 
    ? getHospitals(selectedState, selectedDistrict, selectedType || undefined)
    : []
  const specializations = selectedHospital 
    ? getSpecializations(selectedHospital.id)
    : []
  const doctors = selectedHospital && selectedSpecialization
    ? getDoctorsBySpecialization(selectedHospital.id, selectedSpecialization)
    : []

  const currentStepIndex = steps.findIndex(s => s.key === currentStep)

  const goBack = () => {
    const prevStep = steps[currentStepIndex - 1]
    if (prevStep) {
      setCurrentStep(prevStep.key)
    } else {
      router.push("/dashboard")
    }
  }

  const goNext = () => {
    const nextStep = steps[currentStepIndex + 1]
    if (nextStep) {
      setCurrentStep(nextStep.key)
    }
  }

  const handleConfirm = async () => {
    if (!user || !selectedHospital || !selectedDoctor) return

    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    const booking = createBooking({
      patientId: user.id,
      patientName: user.name,
      patientPhone: user.phone,
      patientEmail: user.email,
      hospitalId: selectedHospital.id,
      hospitalName: selectedHospital.name,
      type: "doctor",
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
    })

    setTokenNumber(booking.tokenNumber)
    setBookingComplete(true)
    setIsSubmitting(false)
  }

  if (bookingComplete) {
    return (
      <div className="max-w-lg mx-auto">
        <Card className="text-center">
          <CardContent className="pt-8 pb-6">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
              <Check className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Booking Confirmed!</h2>
            <p className="text-muted-foreground mb-6">
              Your appointment request has been submitted successfully
            </p>

            <div className="bg-muted/50 rounded-xl p-6 mb-6">
              <p className="text-sm text-muted-foreground mb-2">Your Token Number</p>
              <p className="text-3xl font-bold text-primary">{tokenNumber}</p>
            </div>

            <div className="space-y-3 text-left mb-6">
              <div className="flex justify-between py-2 border-b">
                <span className="text-muted-foreground">Doctor</span>
                <span className="font-medium">{selectedDoctor?.name}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-muted-foreground">Hospital</span>
                <span className="font-medium">{selectedHospital?.name}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-muted-foreground">Status</span>
                <Badge variant="outline">Pending Approval</Badge>
              </div>
            </div>

            <p className="text-sm text-muted-foreground mb-6">
              The hospital will review your appointment request and assign a time slot. 
              You will be notified once approved.
            </p>

            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => router.push("/dashboard/bookings")}
              >
                View Bookings
              </Button>
              <Button 
                className="flex-1"
                onClick={() => router.push("/dashboard")}
              >
                Go to Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Button variant="ghost" size="icon" onClick={goBack}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Book Doctor Appointment</h1>
          <p className="text-muted-foreground">Step {currentStepIndex + 1} of {steps.length}</p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.key} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                index < currentStepIndex 
                  ? "bg-primary text-primary-foreground" 
                  : index === currentStepIndex
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
              }`}>
                {index < currentStepIndex ? (
                  <Check className="h-4 w-4" />
                ) : (
                  index + 1
                )}
              </div>
              {index < steps.length - 1 && (
                <div className={`hidden sm:block w-12 h-1 mx-1 rounded ${
                  index < currentStepIndex ? "bg-primary" : "bg-muted"
                }`} />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-2">
          {steps.map((step) => (
            <span key={step.key} className="text-xs text-muted-foreground hidden sm:block">
              {step.label}
            </span>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <Card>
        <CardHeader>
          <CardTitle>
            {currentStep === "state" && "Select State"}
            {currentStep === "district" && "Select District"}
            {currentStep === "hospitalType" && "Select Hospital Type"}
            {currentStep === "hospital" && "Select Hospital"}
            {currentStep === "specialization" && "Select Specialization"}
            {currentStep === "doctor" && "Select Doctor"}
            {currentStep === "confirm" && "Confirm Booking"}
          </CardTitle>
          <CardDescription>
            {currentStep === "state" && "Choose your state to find nearby hospitals"}
            {currentStep === "district" && "Select your district"}
            {currentStep === "hospitalType" && "Choose between government or private hospitals"}
            {currentStep === "hospital" && "Select a hospital for your appointment"}
            {currentStep === "specialization" && "What type of treatment do you need?"}
            {currentStep === "doctor" && "Choose your preferred doctor"}
            {currentStep === "confirm" && "Review and confirm your appointment details"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* State Selection */}
          {currentStep === "state" && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {states.map((state) => (
                <Button
                  key={state}
                  variant={selectedState === state ? "default" : "outline"}
                  className="h-auto py-4"
                  onClick={() => {
                    setSelectedState(state)
                    setSelectedDistrict("")
                    setSelectedHospital(null)
                    goNext()
                  }}
                >
                  <MapPin className="h-4 w-4 mr-2" />
                  {state}
                </Button>
              ))}
            </div>
          )}

          {/* District Selection */}
          {currentStep === "district" && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {districts.map((district) => (
                <Button
                  key={district}
                  variant={selectedDistrict === district ? "default" : "outline"}
                  className="h-auto py-4"
                  onClick={() => {
                    setSelectedDistrict(district)
                    setSelectedHospital(null)
                    goNext()
                  }}
                >
                  <MapPin className="h-4 w-4 mr-2" />
                  {district}
                </Button>
              ))}
            </div>
          )}

          {/* Hospital Type Selection */}
          {currentStep === "hospitalType" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Button
                variant={selectedType === "government" ? "default" : "outline"}
                className="h-auto py-6 flex-col gap-2"
                onClick={() => {
                  setSelectedType("government")
                  setSelectedHospital(null)
                  goNext()
                }}
              >
                <Building2 className="h-8 w-8" />
                <span className="text-lg">Government</span>
                <span className="text-xs text-muted-foreground">Affordable healthcare</span>
              </Button>
              <Button
                variant={selectedType === "private" ? "default" : "outline"}
                className="h-auto py-6 flex-col gap-2"
                onClick={() => {
                  setSelectedType("private")
                  setSelectedHospital(null)
                  goNext()
                }}
              >
                <Building2 className="h-8 w-8" />
                <span className="text-lg">Private</span>
                <span className="text-xs text-muted-foreground">Premium facilities</span>
              </Button>
              <Button
                variant="ghost"
                className="col-span-full"
                onClick={() => {
                  setSelectedType("")
                  setSelectedHospital(null)
                  goNext()
                }}
              >
                Show All Types
              </Button>
            </div>
          )}

          {/* Hospital Selection */}
          {currentStep === "hospital" && (
            <div className="space-y-3">
              {hospitals.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">
                  No hospitals found. Try changing your filters.
                </p>
              ) : (
                hospitals.map((hospital) => (
                  <div
                    key={hospital.id}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      selectedHospital?.id === hospital.id 
                        ? "border-primary bg-primary/5" 
                        : "border-transparent bg-muted/50 hover:bg-muted"
                    }`}
                    onClick={() => {
                      setSelectedHospital(hospital)
                      setSelectedSpecialization("")
                      setSelectedDoctor(null)
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <Building2 className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{hospital.name}</h3>
                          <Badge variant="outline" className="capitalize">
                            {hospital.type}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          {hospital.address}
                        </p>
                      </div>
                      {selectedHospital?.id === hospital.id && (
                        <Check className="h-5 w-5 text-primary shrink-0" />
                      )}
                    </div>
                  </div>
                ))
              )}
              {selectedHospital && (
                <Button className="w-full mt-4" onClick={goNext}>
                  Continue with {selectedHospital.name}
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              )}
            </div>
          )}

          {/* Specialization Selection */}
          {currentStep === "specialization" && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {specializations.map((spec) => (
                <Button
                  key={spec}
                  variant={selectedSpecialization === spec ? "default" : "outline"}
                  className="h-auto py-4"
                  onClick={() => {
                    setSelectedSpecialization(spec)
                    setSelectedDoctor(null)
                    goNext()
                  }}
                >
                  <Stethoscope className="h-4 w-4 mr-2" />
                  {spec}
                </Button>
              ))}
            </div>
          )}

          {/* Doctor Selection */}
          {currentStep === "doctor" && (
            <div className="space-y-3">
              {doctors.map((doctor) => (
                <div
                  key={doctor.id}
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    selectedDoctor?.id === doctor.id 
                      ? "border-primary bg-primary/5" 
                      : "border-transparent bg-muted/50 hover:bg-muted"
                  }`}
                  onClick={() => setSelectedDoctor(doctor)}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <User className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{doctor.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {doctor.specialization}
                      </p>
                      <div className="flex items-center gap-4 mt-2 text-sm">
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          {doctor.experience} years
                        </span>
                        <span className="flex items-center gap-1">
                          <IndianRupee className="h-4 w-4 text-muted-foreground" />
                          {doctor.consultationFee}
                        </span>
                        <span className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                          {doctor.rating.toFixed(1)} ({doctor.totalRatings})
                        </span>
                      </div>
                    </div>
                    {selectedDoctor?.id === doctor.id && (
                      <Check className="h-5 w-5 text-primary shrink-0" />
                    )}
                  </div>
                </div>
              ))}
              {selectedDoctor && (
                <Button className="w-full mt-4" onClick={goNext}>
                  Continue with {selectedDoctor.name}
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              )}
            </div>
          )}

          {/* Confirmation */}
          {currentStep === "confirm" && selectedHospital && selectedDoctor && (
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-xl">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">{selectedDoctor.name}</p>
                    <p className="text-sm text-muted-foreground">{selectedDoctor.specialization}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-xl">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                    <Building2 className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <p className="font-semibold">{selectedHospital.name}</p>
                    <p className="text-sm text-muted-foreground">{selectedHospital.address}</p>
                  </div>
                </div>
              </div>

              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Consultation Fee</span>
                  <span className="font-semibold flex items-center">
                    <IndianRupee className="h-4 w-4" />
                    {selectedDoctor.consultationFee}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  * Final amount will be confirmed by the hospital
                </p>
              </div>

              <Button 
                className="w-full h-12 text-base" 
                onClick={handleConfirm}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : "Confirm Booking"}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default function BookDoctorPage() {
  return (
    <Suspense fallback={
      <div className="max-w-3xl mx-auto">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-64 bg-muted rounded" />
          <div className="h-64 bg-muted rounded-xl" />
        </div>
      </div>
    }>
      <BookDoctorContent />
    </Suspense>
  )
}
