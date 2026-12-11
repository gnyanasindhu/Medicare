"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { User, Building2, Heart, Shield, Clock, ArrowLeft, MapPin } from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { getAllHospitals } from "@/lib/data-store"
import type { Hospital } from "@/lib/types"

type LoginType = "none" | "patient" | "admin"

export default function LandingPage() {
  const [loginType, setLoginType] = useState<LoginType>("none")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [selectedHospital, setSelectedHospital] = useState<string>("")
  const [error, setError] = useState("")
  const { login, loginAsHospitalAdmin, isLoading } = useAuth()
  const router = useRouter()
  
  const hospitals = getAllHospitals()

  const handlePatientLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!email || !password) {
      setError("Please fill in all fields")
      return
    }

    const success = await login(email, password)
    if (success) {
      router.push("/dashboard")
    } else {
      setError("Invalid credentials. Try: patient@medicare.com with any 4+ char password")
    }
  }

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!selectedHospital) {
      setError("Please select a hospital")
      return
    }

    if (!email || !password) {
      setError("Please fill in all fields")
      return
    }

    const success = await loginAsHospitalAdmin(selectedHospital, email, password)
    if (success) {
      router.push("/admin")
    } else {
      const hospital = hospitals.find(h => h.id === selectedHospital)
      setError(`Invalid credentials for ${hospital?.name}. Check the credentials table below.`)
    }
  }

  const getHospitalCredentials = (hospital: Hospital) => {
    return {
      email: hospital.adminEmail,
      password: hospital.adminPassword,
    }
  }

  if (loginType === "admin") {
    const selectedHospitalData = hospitals.find(h => h.id === selectedHospital)
    
    return (
      <main className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="w-full max-w-lg">
          <button
            onClick={() => {
              setLoginType("none")
              setError("")
              setEmail("")
              setPassword("")
              setSelectedHospital("")
            }}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </button>

          <Card className="shadow-lg border-0">
            <CardHeader className="text-center pb-2">
              <div className="mx-auto w-16 h-16 rounded-full bg-secondary/10 text-secondary flex items-center justify-center mb-4">
                <Building2 className="h-8 w-8" />
              </div>
              <CardTitle className="text-2xl">Hospital Admin Login</CardTitle>
              <CardDescription>
                Select your hospital and enter your admin credentials
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAdminLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="hospital">Select Hospital</Label>
                  <Select value={selectedHospital} onValueChange={setSelectedHospital}>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Choose your hospital" />
                    </SelectTrigger>
                    <SelectContent>
                      {hospitals.map((hospital) => (
                        <SelectItem key={hospital.id} value={hospital.id}>
                          <div className="flex items-center gap-2">
                            <span>{hospital.name}</span>
                            <span className="text-xs text-muted-foreground">
                              ({hospital.district})
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {selectedHospital && selectedHospitalData && (
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div className="text-sm">
                        <p className="font-medium">{selectedHospitalData.name}</p>
                        <p className="text-muted-foreground">
                          {selectedHospitalData.district}, {selectedHospitalData.state}
                        </p>
                        <p className="text-muted-foreground capitalize">
                          {selectedHospitalData.type} Hospital
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="email">Admin Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="admin@hospital.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-11"
                  />
                </div>
                {error && (
                  <p className="text-sm text-destructive bg-destructive/10 p-3 rounded-lg">
                    {error}
                  </p>
                )}
                <Button 
                  type="submit" 
                  className="w-full h-11 text-base"
                  disabled={isLoading || !selectedHospital}
                >
                  {isLoading ? "Signing in..." : "Sign In as Admin"}
                </Button>
              </form>

              <div className="mt-6 pt-4 border-t">
                <p className="text-sm text-muted-foreground mb-3 text-center">
                  Demo credentials for each hospital:
                </p>
                <div className="max-h-48 overflow-y-auto space-y-2">
                  {hospitals.map((hospital) => {
                    const creds = getHospitalCredentials(hospital)
                    return (
                      <div 
                        key={hospital.id} 
                        className={`p-2 rounded-lg text-xs ${
                          selectedHospital === hospital.id 
                            ? "bg-primary/10 border border-primary/20" 
                            : "bg-muted/30"
                        }`}
                      >
                        <p className="font-medium truncate">{hospital.name}</p>
                        <p className="text-muted-foreground font-mono">{creds.email}</p>
                        <p className="text-muted-foreground font-mono">Password: {creds.password}</p>
                      </div>
                    )
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    )
  }

  if (loginType === "patient") {
    return (
      <main className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="w-full max-w-md">
          <button
            onClick={() => {
              setLoginType("none")
              setError("")
              setEmail("")
              setPassword("")
            }}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </button>

          <Card className="shadow-lg border-0">
            <CardHeader className="text-center pb-2">
              <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
                <User className="h-8 w-8" />
              </div>
              <CardTitle className="text-2xl">Patient Login</CardTitle>
              <CardDescription>
                Access your healthcare dashboard
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handlePatientLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="patient@medicare.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter password (4+ characters)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-11"
                  />
                </div>
                {error && (
                  <p className="text-sm text-destructive bg-destructive/10 p-3 rounded-lg">
                    {error}
                  </p>
                )}
                <Button 
                  type="submit" 
                  className="w-full h-11 text-base"
                  disabled={isLoading}
                >
                  {isLoading ? "Signing in..." : "Sign In"}
                </Button>
              </form>

              <div className="mt-6 pt-4 border-t text-center text-sm text-muted-foreground">
                <p>Demo credentials:</p>
                <p className="font-mono text-xs mt-1">patient@medicare.com</p>
                <p className="font-mono text-xs">Any 4+ character password</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      {/* Header */}
      <header className="w-full py-6 px-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <Heart className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold text-foreground">Medicare</span>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Your Health, Our Priority
          </h1>
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto text-pretty">
            Book doctor appointments and diagnostic scans with ease. 
            Access quality healthcare from government and private hospitals near you.
          </p>

          {/* Login Cards */}
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-12">
            <Card 
              className="cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-[1.02] border-2 border-transparent hover:border-primary/20 group"
              onClick={() => setLoginType("patient")}
            >
              <CardHeader className="text-center pb-2">
                <div className="mx-auto w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <User className="h-10 w-10 text-primary" />
                </div>
                <CardTitle className="text-xl">Patient Login</CardTitle>
                <CardDescription className="text-base">
                  Book appointments, view reports, and manage your healthcare journey
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" variant="default">
                  Continue as Patient
                </Button>
              </CardContent>
            </Card>

            <Card 
              className="cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-[1.02] border-2 border-transparent hover:border-secondary/20 group"
              onClick={() => setLoginType("admin")}
            >
              <CardHeader className="text-center pb-2">
                <div className="mx-auto w-20 h-20 rounded-2xl bg-secondary/10 flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
                  <Building2 className="h-10 w-10 text-secondary" />
                </div>
                <CardTitle className="text-xl">Hospital Admin</CardTitle>
                <CardDescription className="text-base">
                  Manage appointments, approve bookings, and oversee hospital operations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" variant="secondary">
                  Continue as Admin
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="flex gap-4 items-start p-4 rounded-xl bg-card/50">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Quick Booking</h3>
                <p className="text-sm text-muted-foreground">
                  Book appointments in minutes with our streamlined process
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start p-4 rounded-xl bg-card/50">
              <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center shrink-0">
                <Building2 className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Multiple Hospitals</h3>
                <p className="text-sm text-muted-foreground">
                  Choose from government and private hospitals across states
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start p-4 rounded-xl bg-card/50">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Secure & Reliable</h3>
                <p className="text-sm text-muted-foreground">
                  Your health data is protected with enterprise-grade security
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-6 text-center text-sm text-muted-foreground">
        <p>Medicare - Healthcare Made Simple</p>
      </footer>
    </main>
  )
}
