"use client"

import { use } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { 
  ArrowLeft,
  Stethoscope, 
  Scan, 
  Building2, 
  Clock, 
  Calendar,
  IndianRupee,
  CreditCard,
  User,
  Phone,
  AlertCircle,
  Wallet,
  Star,
  Home
} from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { 
  getBookingById, 
  getPaymentByBookingId, 
  completePayment,
  getDoctorById,
  createDoctorRating,
  hasPatientRatedDoctor,
  updateBooking
} from "@/lib/data-store"
import { RatingDialog } from "@/components/rating-dialog"
import type { Booking } from "@/lib/types"

export default function BookingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const router = useRouter()
  const { user } = useAuth()
  const booking = getBookingById(resolvedParams.id)
  const payment = booking ? getPaymentByBookingId(booking.id) : undefined
  
  // Get doctor info for rating
  const doctor = booking?.type === "doctor" && booking.doctorId ? getDoctorById(booking.doctorId) : null
  const hasRated = user && booking?.type === "doctor" && booking.doctorId 
    ? hasPatientRatedDoctor(user.id, booking.doctorId) 
    : false

  if (!booking) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardContent className="py-12 text-center">
            <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-semibold mb-2">Booking Not Found</h3>
            <p className="text-muted-foreground text-sm mb-6">
              The booking you are looking for does not exist
            </p>
            <Button onClick={() => router.push("/dashboard/bookings")}>
              View All Bookings
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const getStatusColor = (status: Booking["status"]) => {
    switch (status) {
      case "pending": return "bg-amber-100 text-amber-800"
      case "approved": return "bg-green-100 text-green-800"
      case "rejected": return "bg-red-100 text-red-800"
      case "completed": return "bg-blue-100 text-blue-800"
    }
  }

  const handlePayOnline = () => {
    if (payment) {
      completePayment(booking.id, "now")
      router.refresh()
      window.location.reload()
    }
  }

  const handlePayAtHome = () => {
    if (payment) {
      completePayment(booking.id, "home")
      router.refresh()
      window.location.reload()
    }
  }

  const handlePayAtHospital = () => {
    if (payment) {
      completePayment(booking.id, "hospital")
      router.refresh()
      window.location.reload()
    }
  }

  const handleRatingSubmit = async (rating: number, review?: string) => {
    if (!user || !booking || booking.type !== "doctor" || !booking.doctorId) {
      throw new Error("Invalid booking for rating")
    }

    createDoctorRating({
      doctorId: booking.doctorId,
      patientId: user.id,
      bookingId: booking.id,
      rating,
      review
    })

    // Mark booking as rated
    updateBooking(booking.id, { rated: true })
    
    // Refresh the page to show updated state
    router.refresh()
    window.location.reload()
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.push("/dashboard/bookings")}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Booking Details</h1>
          <p className="text-muted-foreground">{booking.tokenNumber}</p>
        </div>
      </div>

      {/* Status Card */}
      <Card>
        <CardContent className="py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                booking.type === "doctor" ? "bg-primary/10" : "bg-secondary/10"
              }`}>
                {booking.type === "doctor" ? (
                  <Stethoscope className="h-7 w-7 text-primary" />
                ) : (
                  <Scan className="h-7 w-7 text-secondary" />
                )}
              </div>
              <div>
                <h2 className="text-xl font-semibold">
                  {booking.type === "doctor" ? booking.doctorName : booking.scanTypeName}
                </h2>
                <p className="text-muted-foreground capitalize">
                  {booking.type} {booking.type === "doctor" ? "Appointment" : "Booking"}
                </p>
              </div>
            </div>
            <Badge className={`${getStatusColor(booking.status)} text-sm px-3 py-1`}>
              {booking.status}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Booking Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Booking Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
            <Building2 className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Hospital</p>
              <p className="font-medium">{booking.hospitalName}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
            <Calendar className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Booking Date</p>
              <p className="font-medium">
                {new Date(booking.createdAt).toLocaleDateString("en-IN", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric"
                })}
              </p>
            </div>
          </div>

          {booking.timeSlot && (
            <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
              <Clock className="h-5 w-5 text-green-600" />
              <div>
                <p className="text-sm text-green-700">Assigned Time Slot</p>
                <p className="font-medium text-green-800">{booking.timeSlot}</p>
              </div>
            </div>
          )}

          {booking.rejectionReason && (
            <div className="flex items-start gap-3 p-3 bg-red-50 rounded-lg border border-red-200">
              <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
              <div>
                <p className="text-sm text-red-700">Rejection Reason</p>
                <p className="font-medium text-red-800">{booking.rejectionReason}</p>
              </div>
            </div>
          )}

          {booking.amount && (
            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              <IndianRupee className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Fee Amount</p>
                <p className="font-medium text-lg">{booking.amount}</p>
              </div>
            </div>
          )}

          {booking.paymentOption && (
            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              {booking.paymentOption === "home" ? (
                <Home className="h-5 w-5 text-muted-foreground" />
              ) : (
                <Building2 className="h-5 w-5 text-muted-foreground" />
              )}
              <div>
                <p className="text-sm text-muted-foreground">Payment Option</p>
                <p className="font-medium">
                  {booking.paymentOption === "home" ? "Pay at Home" : "Pay at Hospital"}
                </p>
              </div>
            </div>
          )}

          {booking.paymentStatus && (
            <div className={`flex items-center gap-3 p-3 rounded-lg border ${
              booking.paymentStatus === "completed" 
                ? "bg-green-50 border-green-200" 
                : "bg-amber-50 border-amber-200"
            }`}>
              <Wallet className={`h-5 w-5 ${
                booking.paymentStatus === "completed" ? "text-green-600" : "text-amber-600"
              }`} />
              <div>
                <p className={`text-sm ${
                  booking.paymentStatus === "completed" ? "text-green-700" : "text-amber-700"
                }`}>Payment Status</p>
                <p className={`font-medium ${
                  booking.paymentStatus === "completed" ? "text-green-800" : "text-amber-800"
                }`}>
                  {booking.paymentStatus === "completed" ? "Paid" : 
                   booking.paymentStatus === "pending" ? "Payment Pending" : "Not Set"}
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Payment Method Selection - Only show when confirmed and payment not set */}
      {booking.status === "approved" && (!booking.paymentOption || booking.paymentStatus === "not_set") && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Select Payment Method</CardTitle>
            <CardDescription>
              Choose how you would like to pay for your appointment
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <RadioGroup 
              value={booking.paymentOption || ""} 
              onValueChange={(value) => {
                // Update booking with payment option
                updateBooking(booking.id, { 
                  paymentOption: value as "now" | "hospital",
                  updatedAt: new Date().toISOString()
                })
                router.refresh()
              }}
              className="grid grid-cols-2 gap-4"
            >
              <div>
                <RadioGroupItem
                  value="now"
                  id="pay-now"
                  className="peer sr-only"
                />
                <Label
                  htmlFor="pay-now"
                  className="flex flex-col items-center justify-center rounded-lg border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                >
                  <CreditCard className="h-6 w-6 mb-2" />
                  <span className="text-sm font-medium">Pay Now</span>
                  <span className="text-xs text-muted-foreground">Complete payment immediately</span>
                </Label>
              </div>
              <div>
                <RadioGroupItem
                  value="hospital"
                  id="pay-visit"
                  className="peer sr-only"
                />
                <Label
                  htmlFor="pay-visit"
                  className="flex flex-col items-center justify-center rounded-lg border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                >
                  <Building2 className="h-6 w-6 mb-2" />
                  <span className="text-sm font-medium">Pay Visit</span>
                  <span className="text-xs text-muted-foreground">Pay during hospital visit</span>
                </Label>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>
      )}

      {/* Patient Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Patient Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
            <User className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Name</p>
              <p className="font-medium">{booking.patientName}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
            <Phone className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Phone</p>
              <p className="font-medium">{booking.patientPhone}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment Section - Only show if confirmed and has payment */}
      {booking.status === "approved" && payment && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Payment</CardTitle>
            <CardDescription>
              {payment.status === "pending" 
                ? "Complete your payment to finalize the booking"
                : "Payment has been completed"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-3">
                <IndianRupee className="h-6 w-6 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Amount Due</p>
                  <p className="text-2xl font-bold">{payment.amount}</p>
                </div>
              </div>
              <Badge variant={payment.status === "completed" ? "default" : "outline"}>
                {payment.status}
              </Badge>
            </div>

            {payment.status === "pending" && booking.status === "approved" && booking.paymentOption && (
              <div className="mt-4">
                {booking.paymentOption === "now" ? (
                  <Button onClick={handlePayOnline} className="w-full h-12">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Complete Online Payment
                  </Button>
                ) : (
                  <Button variant="outline" onClick={handlePayAtHospital} className="w-full h-12">
                    <Building2 className="h-4 w-4 mr-2" />
                    Confirm Hospital Visit Payment
                  </Button>
                )}
              </div>
            )}

            {payment.status === "completed" && (
              <div className="p-4 bg-green-50 rounded-lg border border-green-200 text-center">
                <p className="text-green-700 font-medium">
                  Payment completed via {payment.method === "now" ? "Pay Now" : "Pay Visit"}
                </p>
                {payment.paidAt && (
                  <p className="text-sm text-green-600 mt-1">
                    {new Date(payment.paidAt).toLocaleDateString("en-IN", {
                      dateStyle: "medium"
                    })}
                  </p>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Rating Section - Only show for completed doctor bookings */}
      {booking.status === "completed" && booking.type === "doctor" && doctor && !hasRated && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Star className="h-5 w-5 text-yellow-400" />
              Rate Your Experience
            </CardTitle>
            <CardDescription>
              Share your feedback about your consultation with {doctor.name}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RatingDialog
              doctorId={doctor.id}
              doctorName={doctor.name}
              bookingId={booking.id}
              patientId={user?.id || ""}
              onRatingSubmit={handleRatingSubmit}
            >
              <Button className="w-full">
                <Star className="h-4 w-4 mr-2" />
                Rate Doctor
              </Button>
            </RatingDialog>
          </CardContent>
        </Card>
      )}

      {/* Rating Confirmation - Show if already rated */}
      {booking.status === "completed" && booking.type === "doctor" && hasRated && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="py-6">
            <div className="flex items-center gap-3">
              <Star className="h-5 w-5 text-green-600" />
              <div>
                <p className="text-green-800 font-medium">Thank you for your feedback!</p>
                <p className="text-green-700 text-sm">
                  You have already rated your experience with {doctor?.name}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
      {booking.status === "pending" && (
        <Card className="border-amber-200 bg-amber-50">
          <CardContent className="py-4">
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-amber-600" />
              <p className="text-amber-800">
                Your booking is pending approval. The hospital will review your request and assign a time slot.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {booking.status === "completed" && (
        <Card className="border-blue-200 bg-blue-50">
          <CardContent className="py-4">
            <div className="flex items-center gap-3">
              <Stethoscope className="h-5 w-5 text-blue-600" />
              <p className="text-blue-800">
                This booking has been completed. Thank you for choosing our services!
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
