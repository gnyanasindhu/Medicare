"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { 
  Stethoscope, 
  Scan, 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  Building2, 
  Clock, 
  Calendar,
  IndianRupee,
  CreditCard,
  User,
  Phone,
  AlertCircle,
  Wallet,
  Home,
  RefreshCw,
  X
} from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { 
  getBookingsByHospital, 
  approveBooking, 
  rejectBooking, 
  getDoctors,
  getDoctorById,
  updateBooking,
  completePayment
} from "@/lib/data-store"
import type { Booking } from "@/lib/types"

const timeSlots = [
  "9:00 AM - 9:30 AM",
  "9:30 AM - 10:00 AM",
  "10:00 AM - 10:30 AM",
  "10:30 AM - 11:00 AM",
  "11:00 AM - 11:30 AM",
  "11:30 AM - 12:00 PM",
  "2:00 PM - 2:30 PM",
  "2:30 PM - 3:00 PM",
  "3:00 PM - 3:30 PM",
  "3:30 PM - 4:00 PM",
  "4:00 PM - 4:30 PM",
  "4:30 PM - 5:00 PM",
]

export default function AdminDashboard() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState("pending")
  const [refreshKey, setRefreshKey] = useState(0)
  
  // Action dialog states
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null)
  const [actionType, setActionType] = useState<"approve" | "reject" | "suggest" | null>(null)
  const [timeSlot, setTimeSlot] = useState("")
  const [amount, setAmount] = useState("")
  const [paymentOption, setPaymentOption] = useState<"hospital" | "now">("hospital")
  const [rejectionReason, setRejectionReason] = useState("")
  const [alternativeDoctor, setAlternativeDoctor] = useState("")

  const hospitalId = user?.hospitalId || ""
  const bookings = getBookingsByHospital(hospitalId)
  const doctors = getDoctors(hospitalId)

  const filteredBookings = activeTab === "all"
    ? bookings
    : bookings.filter(b => b.status === activeTab)

  const pendingCount = bookings.filter(b => b.status === "pending").length
  const approvedCount = bookings.filter(b => b.status === "approved").length
  const completedCount = bookings.filter(b => b.status === "completed").length

  const handleApprove = () => {
    if (selectedBooking && timeSlot && amount) {
      // Approve the booking - patient will handle payment later
      approveBooking(selectedBooking.id, timeSlot, Number(amount))
      
      closeDialog()
      setRefreshKey(k => k + 1)
    }
  }

  const handleReject = () => {
    if (!selectedBooking || !rejectionReason) return
    rejectBooking(selectedBooking.id, rejectionReason)
    closeDialog()
    setRefreshKey(k => k + 1)
  }

  const handleMarkPaymentComplete = (bookingId: string) => {
    updateBooking(bookingId, { paymentStatus: "completed" })
    setRefreshKey(k => k + 1)
  }

  const closeDialog = () => {
    setSelectedBooking(null)
    setActionType(null)
    setTimeSlot("")
    setAmount("")
    setPaymentOption("hospital")
    setRejectionReason("")
    setAlternativeDoctor("")
  }

  const openApproveDialog = (booking: Booking) => {
    setSelectedBooking(booking)
    setActionType("approve")
    // Pre-fill amount based on type
    if (booking.type === "doctor" && booking.doctorId) {
      const doctor = getDoctorById(booking.doctorId)
      if (doctor) {
        setAmount(doctor.consultationFee.toString())
      }
    }
  }

  return (
    <div className="space-y-6" key={refreshKey}>
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="py-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                <Clock className="h-5 w-5 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{pendingCount}</p>
                <p className="text-sm text-muted-foreground">Pending</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="py-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                <Check className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{approvedCount}</p>
                <p className="text-sm text-muted-foreground">Approved</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="py-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                <Calendar className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{completedCount}</p>
                <p className="text-sm text-muted-foreground">Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="py-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Stethoscope className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{bookings.length}</p>
                <p className="text-sm text-muted-foreground">Total</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bookings Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Appointment Bookings</CardTitle>
              <CardDescription>Manage incoming appointment requests</CardDescription>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setRefreshKey(k => k + 1)}
              className="gap-2"
            >
              <RefreshCw className="h-4 w-4" />
              Refresh
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-4">
              <TabsTrigger value="pending" className="gap-2">
                Pending
                {pendingCount > 0 && (
                  <Badge variant="secondary" className="h-5 px-1.5">
                    {pendingCount}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="approved">Approved</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
              <TabsTrigger value="rejected">Rejected</TabsTrigger>
              <TabsTrigger value="all">All</TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab}>
              {filteredBookings.length === 0 ? (
                <div className="py-12 text-center">
                  <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No {activeTab} bookings</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredBookings.map((booking) => (
                    <BookingRow
                      key={booking.id}
                      booking={booking}
                      onApprove={() => openApproveDialog(booking)}
                      onReject={() => {
                        setSelectedBooking(booking)
                        setActionType("reject")
                      }}
                      onSuggest={() => {
                        setSelectedBooking(booking)
                        setActionType("suggest")
                      }}
                      onMarkPaid={() => handleMarkPaymentComplete(booking.id)}
                    />
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Approve Dialog */}
      <Dialog open={actionType === "approve"} onOpenChange={() => closeDialog()}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Approve Booking</DialogTitle>
            <DialogDescription>
              Assign time slot, set fee amount, and select payment option
            </DialogDescription>
          </DialogHeader>

          {selectedBooking && (
            <div className="space-y-4">
              <div className="p-3 bg-muted/50 rounded-lg">
                <p className="font-medium">
                  {selectedBooking.type === "doctor" 
                    ? selectedBooking.doctorName 
                    : selectedBooking.scanTypeName}
                </p>
                <p className="text-sm text-muted-foreground">
                  Patient: {selectedBooking.patientName}
                </p>
              </div>

              <div className="space-y-2">
                <Label>Time Slot</Label>
                <Select value={timeSlot} onValueChange={setTimeSlot}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select time slot" />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map((slot) => (
                      <SelectItem key={slot} value={slot}>
                        {slot}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Amount (INR)</Label>
                <div className="relative">
                  <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="number"
                    placeholder="Enter amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>

                          </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={closeDialog}>
              Cancel
            </Button>
            <Button onClick={handleApprove} disabled={!timeSlot || !amount}>
              <Check className="h-4 w-4 mr-2" />
              Approve
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reject Dialog */}
      <Dialog open={actionType === "reject"} onOpenChange={() => closeDialog()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject Booking</DialogTitle>
            <DialogDescription>
              Please provide a reason for rejecting this booking
            </DialogDescription>
          </DialogHeader>

          {selectedBooking && (
            <div className="space-y-4">
              <div className="p-3 bg-muted/50 rounded-lg">
                <p className="font-medium">
                  {selectedBooking.type === "doctor" 
                    ? selectedBooking.doctorName 
                    : selectedBooking.scanTypeName}
                </p>
                <p className="text-sm text-muted-foreground">
                  Patient: {selectedBooking.patientName}
                </p>
              </div>

              <div className="space-y-2">
                <Label>Rejection Reason</Label>
                <Input
                  placeholder="e.g., Doctor unavailable, schedule conflict..."
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                />
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={closeDialog}>
              Cancel
            </Button>
            <Button 
              variant="destructive" 
              onClick={handleReject} 
              disabled={!rejectionReason}
            >
              <X className="h-4 w-4 mr-2" />
              Reject
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Suggest Alternative Dialog */}
      <Dialog open={actionType === "suggest"} onOpenChange={() => closeDialog()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Suggest Alternative Doctor</DialogTitle>
            <DialogDescription>
              Suggest an alternative doctor for this booking
            </DialogDescription>
          </DialogHeader>

          {selectedBooking && (
            <div className="space-y-4">
              <div className="p-3 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">Current Selection</p>
                <p className="font-medium">{selectedBooking.doctorName}</p>
              </div>

              <div className="space-y-2">
                <Label>Alternative Doctor</Label>
                <Select value={alternativeDoctor} onValueChange={setAlternativeDoctor}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select alternative doctor" />
                  </SelectTrigger>
                  <SelectContent>
                    {doctors
                      .filter(d => d.id !== selectedBooking.doctorId)
                      .map((doctor) => (
                        <SelectItem key={doctor.id} value={doctor.id}>
                          {doctor.name} - {doctor.specialization}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={closeDialog}>
              Cancel
            </Button>
            <Button disabled={!alternativeDoctor}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Suggest
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function BookingRow({ 
  booking, 
  onApprove, 
  onReject,
  onSuggest,
  onMarkPaid
}: { 
  booking: Booking
  onApprove: () => void
  onReject: () => void
  onSuggest: () => void
  onMarkPaid: () => void
}) {
  const getStatusColor = (status: Booking["status"]) => {
    switch (status) {
      case "pending": return "bg-amber-100 text-amber-800"
      case "approved": return "bg-green-100 text-green-800"
      case "rejected": return "bg-red-100 text-red-800"
      case "completed": return "bg-blue-100 text-blue-800"
    }
  }

  const getPaymentStatusColor = (status?: string) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800"
      case "pending": return "bg-amber-100 text-amber-800"
      default: return "bg-gray-100 text-gray-600"
    }
  }

  const getPaymentOptionIcon = (option?: string) => {
    switch (option) {
      case "home": return <Home className="h-3 w-3" />
      case "now": return <CreditCard className="h-3 w-3" />
      case "hospital": return <Building2 className="h-3 w-3" />
      default: return <Wallet className="h-3 w-3" />
    }
  }

  return (
    <div className="p-4 bg-muted/30 rounded-xl">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
            booking.type === "doctor" ? "bg-primary/10" : "bg-secondary/10"
          }`}>
            {booking.type === "doctor" ? (
              <Stethoscope className="h-6 w-6 text-primary" />
            ) : (
              <Scan className="h-6 w-6 text-secondary" />
            )}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-semibold">
                {booking.type === "doctor" ? booking.doctorName : booking.scanTypeName}
              </h3>
              <Badge variant="outline">{booking.tokenNumber}</Badge>
              <Badge className={getStatusColor(booking.status)}>
                {booking.status}
              </Badge>
            </div>
            <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground flex-wrap">
              <span className="flex items-center gap-1">
                <User className="h-4 w-4" />
                {booking.patientName}
              </span>
              <span className="flex items-center gap-1">
                <Phone className="h-4 w-4" />
                {booking.patientPhone}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {new Date(booking.createdAt).toLocaleDateString()}
              </span>
            </div>
            {booking.timeSlot && (
              <div className="flex items-center gap-3 mt-2 text-sm flex-wrap">
                <span className="flex items-center gap-1 text-green-600">
                  <Clock className="h-4 w-4" />
                  {booking.timeSlot}
                </span>
                {booking.amount && (
                  <span className="flex items-center text-foreground font-medium">
                    <IndianRupee className="h-3 w-3" />
                    {booking.amount}
                  </span>
                )}
                {booking.paymentOption && (
                  <Badge variant="outline" className="gap-1 text-xs">
                    {getPaymentOptionIcon(booking.paymentOption)}
                    {booking.paymentOption === "home" ? "Pay at Home" : 
                     booking.paymentOption === "now" ? "Pay Now" : "Pay at Hospital"}
                  </Badge>
                )}
                {booking.paymentStatus && (
                  <Badge className={`gap-1 text-xs ${getPaymentStatusColor(booking.paymentStatus)}`}>
                    <Wallet className="h-3 w-3" />
                    {booking.paymentStatus === "completed" ? "Paid" : 
                     booking.paymentStatus === "pending" ? "Payment Pending" : "Not Set"}
                  </Badge>
                )}
              </div>
            )}
            {booking.rejectionReason && (
              <div className="flex items-center gap-1 mt-2 text-sm text-red-600">
                <AlertCircle className="h-4 w-4" />
                {booking.rejectionReason}
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-2 shrink-0 flex-wrap">
          {booking.status === "pending" && (
            <>
              <Button size="sm" onClick={onApprove} className="gap-1">
                <Check className="h-4 w-4" />
                Approve
              </Button>
              {booking.type === "doctor" && (
                <Button size="sm" variant="outline" onClick={onSuggest} className="gap-1">
                  <RefreshCw className="h-4 w-4" />
                  Suggest
                </Button>
              )}
              <Button size="sm" variant="destructive" onClick={onReject} className="gap-1">
                <X className="h-4 w-4" />
                Reject
              </Button>
            </>
          )}
          {booking.status === "approved" && booking.paymentStatus === "pending" && (
            <Button size="sm" variant="outline" onClick={onMarkPaid} className="gap-1">
              <Check className="h-4 w-4" />
              Mark as Paid
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
