"use client"

import { useState, useEffect, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  Building2, 
  MapPin,
  IndianRupee,
  Baby,
  Waves,
  Scan as ScanIcon,
  CircleDot,
  Bone,
  Droplet,
  Activity
} from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { 
  getStates, 
  getDistricts, 
  getHospitals, 
  getHospitalById,
  getScanTypes,
  getScanTypeById,
  createBooking
} from "@/lib/data-store"
import type { Hospital, ScanType, ScanBookingStep } from "@/lib/types"

const steps: { key: ScanBookingStep; label: string }[] = [
  { key: "state", label: "State" },
  { key: "district", label: "District" },
  { key: "hospital", label: "Hospital" },
  { key: "scanType", label: "Scan Type" },
  { key: "confirm", label: "Confirm" },
]

const iconMap: Record<string, React.ReactNode> = {
  Baby: <Baby className="h-6 w-6" />,
  Waves: <Waves className="h-6 w-6" />,
  Scan: <ScanIcon className="h-6 w-6" />,
  CircleDot: <CircleDot className="h-6 w-6" />,
  Bone: <Bone className="h-6 w-6" />,
  Droplet: <Droplet className="h-6 w-6" />,
  Activity: <Activity className="h-6 w-6" />,
}

function BookScanContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user } = useAuth()
  
  const [currentStep, setCurrentStep] = useState<ScanBookingStep>("state")
  const [selectedState, setSelectedState] = useState("")
  const [selectedDistrict, setSelectedDistrict] = useState("")
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(null)
  const [selectedScanType, setSelectedScanType] = useState<ScanType | null>(null)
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
        setSelectedHospital(hospital)
        setCurrentStep("scanType")
      }
    }
  }, [searchParams])

  const states = getStates()
  const districts = selectedState ? getDistricts(selectedState) : []
  const hospitals = selectedState && selectedDistrict 
    ? getHospitals(selectedState, selectedDistrict)
    : []
  const scanTypes = getScanTypes()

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
    if (!user || !selectedHospital || !selectedScanType) return

    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    const booking = createBooking({
      patientId: user.id,
      patientName: user.name,
      patientPhone: user.phone,
      hospitalId: selectedHospital.id,
      hospitalName: selectedHospital.name,
      type: "scan",
      scanTypeId: selectedScanType.id,
      scanTypeName: selectedScanType.name,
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
            <h2 className="text-2xl font-bold mb-2">Scan Booking Confirmed!</h2>
            <p className="text-muted-foreground mb-6">
              Your scan request has been submitted successfully
            </p>

            <div className="bg-muted/50 rounded-xl p-6 mb-6">
              <p className="text-sm text-muted-foreground mb-2">Your Token Number</p>
              <p className="text-3xl font-bold text-secondary">{tokenNumber}</p>
            </div>

            <div className="space-y-3 text-left mb-6">
              <div className="flex justify-between py-2 border-b">
                <span className="text-muted-foreground">Scan Type</span>
                <span className="font-medium">{selectedScanType?.name}</span>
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
              The hospital will review your scan request and assign a time slot. 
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
          <h1 className="text-2xl font-bold">Book Diagnostic Scan</h1>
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
                  ? "bg-secondary text-secondary-foreground" 
                  : index === currentStepIndex
                    ? "bg-secondary text-secondary-foreground"
                    : "bg-muted text-muted-foreground"
              }`}>
                {index < currentStepIndex ? (
                  <Check className="h-4 w-4" />
                ) : (
                  index + 1
                )}
              </div>
              {index < steps.length - 1 && (
                <div className={`hidden sm:block w-16 h-1 mx-1 rounded ${
                  index < currentStepIndex ? "bg-secondary" : "bg-muted"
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
            {currentStep === "hospital" && "Select Hospital"}
            {currentStep === "scanType" && "Select Scan Type"}
            {currentStep === "confirm" && "Confirm Booking"}
          </CardTitle>
          <CardDescription>
            {currentStep === "state" && "Choose your state to find nearby hospitals"}
            {currentStep === "district" && "Select your district"}
            {currentStep === "hospital" && "Select a hospital for your scan"}
            {currentStep === "scanType" && "What type of scan do you need?"}
            {currentStep === "confirm" && "Review and confirm your scan booking"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* State Selection */}
          {currentStep === "state" && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {states.map((state) => (
                <Button
                  key={state}
                  variant={selectedState === state ? "secondary" : "outline"}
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
                  variant={selectedDistrict === district ? "secondary" : "outline"}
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
                        ? "border-secondary bg-secondary/5" 
                        : "border-transparent bg-muted/50 hover:bg-muted"
                    }`}
                    onClick={() => {
                      setSelectedHospital(hospital)
                      setSelectedScanType(null)
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                        <Building2 className="h-6 w-6 text-secondary" />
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
                        <Check className="h-5 w-5 text-secondary shrink-0" />
                      )}
                    </div>
                  </div>
                ))
              )}
              {selectedHospital && (
                <Button variant="secondary" className="w-full mt-4" onClick={goNext}>
                  Continue with {selectedHospital.name}
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              )}
            </div>
          )}

          {/* Scan Type Selection */}
          {currentStep === "scanType" && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {scanTypes.map((scan) => (
                <div
                  key={scan.id}
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-all text-center ${
                    selectedScanType?.id === scan.id 
                      ? "border-secondary bg-secondary/5" 
                      : "border-transparent bg-muted/50 hover:bg-muted"
                  }`}
                  onClick={() => setSelectedScanType(scan)}
                >
                  <div className={`w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center ${
                    selectedScanType?.id === scan.id 
                      ? "bg-secondary text-secondary-foreground" 
                      : "bg-secondary/10 text-secondary"
                  }`}>
                    {iconMap[scan.icon] || <ScanIcon className="h-6 w-6" />}
                  </div>
                  <h3 className="font-medium text-sm">{scan.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1 flex items-center justify-center">
                    <IndianRupee className="h-3 w-3" />
                    {scan.baseFee}
                  </p>
                </div>
              ))}
            </div>
          )}

          {selectedScanType && currentStep === "scanType" && (
            <Button variant="secondary" className="w-full mt-6" onClick={goNext}>
              Continue with {selectedScanType.name}
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          )}

          {/* Confirmation */}
          {currentStep === "confirm" && selectedHospital && selectedScanType && (
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-xl">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                    {iconMap[selectedScanType.icon] || <ScanIcon className="h-6 w-6 text-secondary" />}
                  </div>
                  <div>
                    <p className="font-semibold">{selectedScanType.name}</p>
                    <p className="text-sm text-muted-foreground">{selectedScanType.description}</p>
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
                  <span className="text-muted-foreground">Base Fee</span>
                  <span className="font-semibold flex items-center">
                    <IndianRupee className="h-4 w-4" />
                    {selectedScanType.baseFee}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  * Final amount will be confirmed by the hospital
                </p>
              </div>

              <Button 
                variant="secondary"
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

export default function BookScanPage() {
  return (
    <Suspense fallback={
      <div className="max-w-3xl mx-auto">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-64 bg-muted rounded" />
          <div className="h-64 bg-muted rounded-xl" />
        </div>
      </div>
    }>
      <BookScanContent />
    </Suspense>
  )
}
