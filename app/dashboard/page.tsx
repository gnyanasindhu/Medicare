"use client"

import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Stethoscope, Scan, ChevronRight } from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { getBookingsByPatient } from "@/lib/data-store"

export default function PatientDashboard() {
  const { user } = useAuth()
  const router = useRouter()

  const recentBookings = user ? getBookingsByPatient(user.id).slice(0, 3) : []

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Welcome back, {user?.name?.split(" ")[0]}
          </h1>
          <p className="text-muted-foreground mt-1">
            Book doctor appointments and diagnostic scans
          </p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="default" 
            className="gap-2"
            onClick={() => router.push("/dashboard/book-doctor")}
          >
            <Stethoscope className="h-4 w-4" />
            Book Doctor
          </Button>
          <Button 
            variant="secondary" 
            className="gap-2"
            onClick={() => router.push("/dashboard/book-scan")}
          >
            <Scan className="h-4 w-4" />
            Book Scan
          </Button>
        </div>
      </div>

      {/* Recent Bookings */}
      {recentBookings.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Recent Bookings</CardTitle>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => router.push("/dashboard/bookings")}
                className="gap-1"
              >
                View All
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentBookings.map((booking) => (
                <div 
                  key={booking.id} 
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
                  onClick={() => router.push(`/dashboard/bookings/${booking.id}`)}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      booking.type === "doctor" ? "bg-primary/10" : "bg-secondary/10"
                    }`}>
                      {booking.type === "doctor" ? (
                        <Stethoscope className="h-5 w-5 text-primary" />
                      ) : (
                        <Scan className="h-5 w-5 text-secondary" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-sm">
                        {booking.type === "doctor" ? booking.doctorName : booking.scanTypeName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {booking.hospitalName} - {booking.tokenNumber}
                      </p>
                    </div>
                  </div>
                  <Badge 
                    variant={
                      booking.status === "approved" ? "default" :
                      booking.status === "completed" ? "secondary" :
                      booking.status === "rejected" ? "destructive" : "outline"
                    }
                  >
                    {booking.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => router.push("/dashboard/book-doctor")}>
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <Stethoscope className="h-8 w-8 text-primary" />
            </div>
            <CardTitle>Book a Doctor</CardTitle>
            <CardDescription>
              Consult with experienced doctors across various specializations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full">
              Find Doctors
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => router.push("/dashboard/book-scan")}>
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 rounded-xl bg-secondary/10 flex items-center justify-center mb-4">
              <Scan className="h-8 w-8 text-secondary" />
            </div>
            <CardTitle>Book a Scan</CardTitle>
            <CardDescription>
              Schedule diagnostic tests and imaging services
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="secondary" className="w-full">
              Find Scans
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Empty State for no bookings */}
      {recentBookings.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <Stethoscope className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-semibold mb-2">No Bookings Yet</h3>
            <p className="text-muted-foreground text-sm max-w-md mx-auto">
              Start by booking a doctor appointment or diagnostic scan. Your recent bookings will appear here.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
