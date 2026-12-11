"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Heart, LogOut, LayoutDashboard, Settings, Building2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { getHospitalById } from "@/lib/data-store"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { user, isAuthenticated, isAdmin, logout } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated || !isAdmin) {
      router.push("/")
    }
  }, [isAuthenticated, isAdmin, router])

  if (!isAuthenticated || !isAdmin) {
    return null
  }

  const hospital = user?.hospitalId ? getHospitalById(user.hospitalId) : null

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/admin" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center">
                <Heart className="h-5 w-5 text-secondary-foreground" />
              </div>
              <div>
                <span className="text-xl font-bold text-foreground">Medicare</span>
                <span className="text-xs text-muted-foreground ml-2">Admin</span>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-1">
              <Link href="/admin">
                <Button variant="ghost" size="sm" className="gap-2">
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </Button>
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            {hospital && (
              <div className="hidden sm:flex items-center gap-2 text-sm">
                <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center">
                  <Building2 className="h-4 w-4 text-secondary" />
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">Managing</p>
                  <p className="font-medium text-sm">{hospital.name}</p>
                </div>
              </div>
            )}
            <Button variant="outline" size="sm" onClick={handleLogout} className="gap-2">
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {children}
      </main>
    </div>
  )
}
