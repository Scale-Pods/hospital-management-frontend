"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Calendar,
  CreditCard,
  Clock,
  User,
  ChevronRight,
  Stethoscope,
  FileText,
  LogOut,
  QrCode,
  Download,
  Building2,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Providers } from "@/components/providers";
import { useLanguage } from "@/lib/language-context";
import { useAuth } from "@/lib/auth-context";
import { useStore } from "@/lib/store-context";

// Mock appointments data
const mockAppointments = [
  {
    id: "APT001",
    doctorName: "Dr. Anita Gupta",
    department: "General Medicine",
    date: "2026-01-25",
    time: "10:00 AM",
    status: "upcoming",
    tokenNumber: "A-15",
  },
  {
    id: "APT002",
    doctorName: "Dr. Rahul Mehta",
    department: "Cardiology",
    date: "2026-01-28",
    time: "02:30 PM",
    status: "upcoming",
    tokenNumber: "C-08",
  },
  {
    id: "APT003",
    doctorName: "Dr. Priya Sharma",
    department: "Dermatology",
    date: "2026-01-15",
    time: "11:00 AM",
    status: "completed",
    tokenNumber: "D-22",
  },
];

function PatientDashboard() {
  const router = useRouter();
  const { t } = useLanguage();
  const { user, isAuthenticated, logout } = useAuth();
  const { getAppointmentsByPatient, updateAppointment } = useStore();
  const [showEcard, setShowEcard] = useState(false);
  
  // Get appointments from store
  const appointments = getAppointmentsByPatient("P001");

  const handleCheckIn = (aptId: string) => {
    updateAppointment(aptId, { status: "checked_in" });
  };

  // Demo mode: no authentication check needed

  const upcomingAppointments = appointments.filter(
    (apt) => ["booked", "checked_in", "in_consultation", "prescription_issued"].includes(apt.status)
  );
  const completedAppointments = appointments.filter(
    (apt) => ["completed", "visit_closed", "dispensed"].includes(apt.status)
  );

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "booked":
        return <Badge className="bg-primary/10 text-primary border-0">Booked</Badge>;
      case "checked_in":
        return <Badge className="bg-warning/10 text-warning border-0">Checked In</Badge>;
      case "in_consultation":
        return <Badge className="bg-blue-100 text-blue-800 border-0">In Consultation</Badge>;
      case "prescription_issued":
        return <Badge className="bg-purple-100 text-purple-800 border-0">Pharmacy</Badge>;
      case "upcoming":
        return <Badge className="bg-primary/10 text-primary border-0">{t("upcoming")}</Badge>;
      case "completed":
        return <Badge className="bg-success/10 text-success border-0">{t("completed")}</Badge>;
      case "cancelled":
        return <Badge className="bg-destructive/10 text-destructive border-0">{t("cancelled")}</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-background py-8">
        <div className="container mx-auto px-4">
          {/* Welcome Section */}
          <div className="mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-2">
              <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
                {t("welcome")}, Rajesh Kumar!
              </h1>
              <a
                href="https://wa.me/918888888888?text=Hi,%20I%20want%20to%20receive%20hospital%20updates%20on%20WhatsApp"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#25D366] hover:bg-[#128C7E] text-white text-sm font-medium rounded-lg transition-colors w-fit"
              >
                <MessageCircle className="h-4 w-4" />
                {t("whatsappUpdates")}
              </a>
            </div>
            <p className="text-muted-foreground">
              {t("dashboardSubtitle")}
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card>
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {upcomingAppointments.length}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Upcoming Appointments
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center">
                  <FileText className="h-6 w-6 text-success" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {completedAppointments.length}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Past Consultations
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center">
                  <CreditCard className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    e-Card Number
                  </p>
                  <p className="text-sm font-mono font-bold text-foreground">
                    ECARD-2024-001234
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-warning/20 flex items-center justify-center">
                  <Clock className="h-6 w-6 text-warning" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{t("active")}</p>
                  <p className="text-sm text-muted-foreground">{t("accountStatus")}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Upcoming Appointments */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    {t("activeAppointments")}
                  </CardTitle>
                  <Link href="/patient/book-appointment">
                    <Button size="sm">{t("bookAppointment")}</Button>
                  </Link>
                </CardHeader>
                <CardContent>
                  {upcomingAppointments.length > 0 ? (
                    <div className="space-y-4">
                      {upcomingAppointments.map((apt) => (
                        <div
                          key={apt.id}
                          className="p-4 border border-border rounded-lg hover:bg-accent/50 transition-colors"
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                                <Stethoscope className="h-5 w-5 text-primary" />
                              </div>
                              <div>
                                <p className="font-medium text-foreground">
                                  {apt.doctorName}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                  {apt.department}
                                </p>
                              </div>
                            </div>
                            {getStatusBadge(apt.status)}
                          </div>
                          <div className="flex items-center gap-6 text-sm">
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <Calendar className="h-4 w-4" />
                              {apt.date}
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <Clock className="h-4 w-4" />
                              {apt.time}
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge variant="outline">
                                Token: {apt.tokenNumber}
                              </Badge>
                            </div>
                          </div>
                          <div className="mt-3 pt-3 border-t border-border flex items-center justify-between">
                            <p className="text-xs text-muted-foreground">
                              Ref: {apt.id}
                            </p>
                            <Button variant="ghost" size="sm" className="gap-1">
                              View Details
                              <ChevronRight className="h-4 w-4" />
                            </Button>
                            {apt.status === "booked" && (
                              <Button 
                                size="sm" 
                                className="gap-1 bg-green-600 hover:bg-green-700 ml-2"
                                onClick={() => handleCheckIn(apt.id)}
                              >
                                I have Arrived (Check In)
                              </Button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Calendar className="h-12 w-12 text-muted-foreground/50 mx-auto mb-3" />
                      <p className="text-muted-foreground mb-4">
                        {t("noAppointments")}
                      </p>
                      <Link href="/patient/book-appointment">
                        <Button>{t("bookAppointment")}</Button>
                      </Link>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Past Consultations */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <FileText className="h-5 w-5 text-success" />
                    Past Consultations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {completedAppointments.length > 0 ? (
                    <div className="space-y-3">
                      {completedAppointments.map((apt) => (
                        <div
                          key={apt.id}
                          className="p-3 border border-border rounded-lg flex items-center justify-between hover:bg-accent/50 transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-success/10 flex items-center justify-center">
                              <Stethoscope className="h-4 w-4 text-success" />
                            </div>
                            <div>
                              <p className="font-medium text-sm text-foreground">
                                {apt.doctorName}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {apt.department} - {apt.date}
                              </p>
                            </div>
                          </div>
                          <ChevronRight className="h-4 w-4 text-muted-foreground" />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center text-muted-foreground py-4">
                      No past consultations
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Link href="/patient/book-appointment" className="block">
                    <Button variant="outline" className="w-full justify-start gap-3 bg-transparent">
                      <Calendar className="h-4 w-4" />
                      {t("bookAppointment")}
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-3 bg-transparent"
                    onClick={() => setShowEcard(true)}
                  >
                    <CreditCard className="h-4 w-4" />
                    {t("viewEcard")}
                  </Button>
                  <Link href="/patient/ecard" className="block">
                    <Button variant="outline" className="w-full justify-start gap-3 bg-transparent">
                      <User className="h-4 w-4" />
                      Update Profile
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-3 text-destructive hover:text-destructive bg-transparent"
                    onClick={handleLogout}
                  >
                    <LogOut className="h-4 w-4" />
                    {t("logout")}
                  </Button>
                </CardContent>
              </Card>

              {/* Health Tips */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Health Tips</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="font-medium text-foreground mb-1">Stay Hydrated</p>
                    <p className="text-muted-foreground text-xs">
                      Drink at least 8 glasses of water daily for optimal health.
                    </p>
                  </div>
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="font-medium text-foreground mb-1">Regular Exercise</p>
                    <p className="text-muted-foreground text-xs">
                      30 minutes of daily exercise helps maintain good health.
                    </p>
                  </div>
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="font-medium text-foreground mb-1">Annual Checkup</p>
                    <p className="text-muted-foreground text-xs">
                      Schedule your annual health checkup to catch issues early.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />

      {/* e-Card Modal */}
      <Dialog open={showEcard} onOpenChange={setShowEcard}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Your Digital Health Card</DialogTitle>
          </DialogHeader>
          <Card className="overflow-hidden">
            <div className="bg-primary p-4 text-primary-foreground">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-primary-foreground/20 rounded-lg p-2">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-bold text-sm">{t("hospitalName")}</h2>
                    <p className="text-xs text-primary-foreground/80">
                      Digital Health Card
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <CardContent className="p-4">
              <div className="flex gap-4">
                <div className="flex-1 space-y-3">
                  <div>
                    <p className="text-muted-foreground text-xs">Patient Name</p>
                    <p className="font-semibold text-sm text-foreground">Rajesh Kumar</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">e-Card Number</p>
                    <p className="font-mono font-semibold text-sm text-foreground">
                      ECARD-2024-001234
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Status</p>
                    <Badge className="bg-success/10 text-success border-0 text-xs">
                      Active
                    </Badge>
                  </div>
                </div>
                <div className="w-20 h-20 bg-muted rounded-lg flex items-center justify-center">
                  <QrCode className="h-14 w-14 text-foreground" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Button variant="outline" className="w-full gap-2 bg-transparent">
            <Download className="h-4 w-4" />
            Download e-Card
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function Page() {
  return (
    <Providers>
      <PatientDashboard />
    </Providers>
  );
}
