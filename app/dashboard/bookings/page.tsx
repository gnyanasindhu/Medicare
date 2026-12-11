"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Stethoscope, 
  Scan, 
  Building2, 
  Clock, 
  Calendar,
  ChevronRight,
  FileText,
  IndianRupee,
  CreditCard,
  Wallet
} from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { getBookingsByPatient } from "@/lib/data-store"
import type { Booking } from "@/lib/types"

export default function BookingsPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("all")

  const bookings = user ? getBookingsByPatient(user.id) : []
  
  const filteredBookings = activeTab === "all" 
    ? bookings 
    : bookings.filter(b => b.status === activeTab)

  const getStatusColor = (status: Booking["status"]) => {
    switch (status) {
      case "pending": return "bg-amber-100 text-amber-800 border-amber-200"
      case "approved": return "bg-green-100 text-green-800 border-green-200"
      case "rejected": return "bg-red-100 text-red-800 border-red-200"
      case "completed": return "bg-blue-100 text-blue-800 border-blue-200"
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">My Bookings</h1>
        <p className="text-muted-foreground mt-1">
          View and manage your appointment bookings
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:grid-cols-none lg:inline-flex">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="approved">Approved</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          {filteredBookings.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-semibold mb-2">No Bookings Found</h3>
                <p className="text-muted-foreground text-sm mb-6">
                  {activeTab === "all" 
                    ? "You haven't made any bookings yet" 
                    : `No ${activeTab} bookings`}
                </p>
                <Button onClick={() => router.push("/dashboard")}>
                  Book an Appointment
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {filteredBookings.map((booking) => (
                <BookingCard 
                  key={booking.id} 
                  booking={booking}
                  onClick={() => router.push(`/dashboard/bookings/${booking.id}`)}
                />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

function BookingCard({ booking, onClick }: { booking: Booking; onClick: () => void }) {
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

  return (
    <Card 
      className="cursor-pointer hover:shadow-md transition-shadow"
      onClick={onClick}
    >
      <CardContent className="py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
              booking.type === "doctor" ? "bg-primary/10" : "bg-secondary/10"
            }`}>
              {booking.type === "doctor" ? (
                <Stethoscope className="h-6 w-6 text-primary" />
              ) : (
                <Scan className="h-6 w-6 text-secondary" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-semibold">
                  {booking.type === "doctor" ? booking.doctorName : booking.scanTypeName}
                </h3>
                <Badge className={getStatusColor(booking.status)} variant="outline">
                  {booking.status}
                </Badge>
                {booking.paymentStatus && booking.status !== "pending" && booking.status !== "rejected" && (
                  <Badge className={getPaymentStatusColor(booking.paymentStatus)} variant="outline">
                    <Wallet className="h-3 w-3 mr-1" />
                    {booking.paymentStatus === "completed" ? "Paid" : "Payment Due"}
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground flex-wrap">
                <span className="flex items-center gap-1">
                  <Building2 className="h-4 w-4" />
                  {booking.hospitalName}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {new Date(booking.createdAt).toLocaleDateString()}
                </span>
              </div>
              {booking.timeSlot && (
                <div className="flex items-center gap-3 mt-1 text-sm flex-wrap">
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
                    <span className="flex items-center gap-1 text-muted-foreground">
                      {booking.paymentOption === "online" ? (
                        <CreditCard className="h-3 w-3" />
                      ) : (
                        <Building2 className="h-3 w-3" />
                      )}
                      {booking.paymentOption === "online" ? "Pay Online" : "Pay at Hospital"}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm text-muted-foreground">Token</p>
              <p className="font-semibold">{booking.tokenNumber}</p>
            </div>
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
