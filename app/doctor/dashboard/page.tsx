"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Calendar,
  Clock,
  User,
  ChevronRight,
  Stethoscope,
  FileText,
  LogOut,
  Users,
  CheckCircle,
  Play,
  Activity,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
    patientName: "Rajesh Kumar",
    patientId: "P001",
    ecardNumber: "ECARD-2024-001234",
    age: 45,
    gender: "Male",
    date: "2026-01-22",
    time: "10:00 AM",
    status: "waiting",
    tokenNumber: "A-15",
    complaint: "Fever and body ache for 3 days",
  },
  {
    id: "APT002",
    patientName: "Priya Sharma",
    patientId: "P002",
    ecardNumber: "ECARD-2024-001456",
    age: 32,
    gender: "Female",
    date: "2026-01-22",
    time: "10:30 AM",
    status: "waiting",
    tokenNumber: "A-16",
    complaint: "Persistent cough and cold",
  },
  {
    id: "APT003",
    patientName: "Amit Patel",
    patientId: "P003",
    ecardNumber: "ECARD-2024-001789",
    age: 55,
    gender: "Male",
    date: "2026-01-22",
    time: "11:00 AM",
    status: "waiting",
    tokenNumber: "A-17",
    complaint: "Follow-up for hypertension",
  },
  {
    id: "APT004",
    patientName: "Sunita Verma",
    patientId: "P004",
    ecardNumber: "ECARD-2024-002012",
    age: 28,
    gender: "Female",
    date: "2026-01-22",
    time: "11:30 AM",
    status: "upcoming",
    tokenNumber: "A-18",
    complaint: "Skin rash and itching",
  },
  {
    id: "APT005",
    patientName: "Mohan Singh",
    patientId: "P005",
    ecardNumber: "ECARD-2024-002345",
    age: 62,
    gender: "Male",
    date: "2026-01-22",
    time: "02:00 PM",
    status: "upcoming",
    tokenNumber: "A-19",
    complaint: "Joint pain in knees",
  },
];

const completedToday = [
  {
    id: "APT000",
    patientName: "Kavita Joshi",
    patientId: "P006",
    time: "09:00 AM",
    tokenNumber: "A-13",
    complaint: "Headache",
    diagnosis: "Tension headache",
    remarks: "Prescribed painkillers and rest.",
    status: "completed",
  },
  {
    id: "APT001",
    patientName: "Ramesh Gupta",
    patientId: "P007",
    time: "09:30 AM",
    tokenNumber: "A-14",
    complaint: "Diabetes follow-up",
    diagnosis: "Type 2 Diabetes - controlled",
    remarks: "Medicine dosage adjusted. Diet plan provided.",
    status: "completed",
  },
];

const pendingDiagnosisPatients = [
  {
    id: "APT006",
    patientName: "Suresh Reddy",
    time: "09:15 AM",
    diagnosis: "Suspected Thyroid Disorder",
    pendingTests: "TSH, T3, T4",
  },
  {
    id: "APT007",
    patientName: "Meena Kumari",
    time: "Yesterday",
    diagnosis: "Possible Anemia",
    pendingTests: "CBC, Ferritin",
  },
];

function DoctorDashboard() {
  const router = useRouter();
  const { t } = useLanguage();
  const { user, isAuthenticated, logout } = useAuth();
  const { getAppointmentsByDoctor, updateAppointment } = useStore();
  
  // Get appointments from store
  const appointments = getAppointmentsByDoctor("DOC001");
  
  const waitingPatients = appointments.filter(
    (apt) => apt.status === "checked_in" || apt.status === "in_consultation"
  );
  
  const upcomingPatients = appointments.filter(
    (apt) => apt.status === "booked"
  );

  const completedToday = appointments.filter(
    (apt) => apt.status === "completed" || apt.status === "prescription_issued" || apt.status === "visit_closed" || apt.status === "dispensed"
  );

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const handleStartConsultation = (appointmentId: string) => {
    // Only update status if not already in consultation
    const apt = appointments.find(a => a.id === appointmentId);
    if (apt?.status !== "in_consultation") {
        updateAppointment(appointmentId, { status: "in_consultation" });
    }
    router.push(`/doctor/consultation/${appointmentId}`);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "waiting":
      case "checked_in":
        return (
          <Badge className="bg-warning/10 text-warning border-0">Waiting</Badge>
        );
      case "in_consultation":
        return (
          <Badge className="bg-blue-100 text-blue-800 border-0">In Progress</Badge>
        );
      case "upcoming":
      case "booked":
        return (
          <Badge className="bg-primary/10 text-primary border-0">Upcoming</Badge>
        );
      case "completed":
        return (
          <Badge className="bg-success/10 text-success border-0">Completed</Badge>
        );
      case "prescription_issued":
      case "dispensed":
      case "visit_closed":
        return <Badge className="bg-purple-100 text-purple-800 border-0">Completed</Badge>;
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
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
              {t("welcome")}, Dr. Sharma!
            </h1>
            <p className="text-muted-foreground">
              General Medicine Department - Today's Schedule
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card>
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-warning/10 flex items-center justify-center">
                  <Users className="h-6 w-6 text-warning" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {waitingPatients.length}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {t("patientsWaiting")}
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {upcomingPatients.length}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {t("upcomingToday")}
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-success" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {completedToday.length}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {t("completedToday")}
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-warning/10 flex items-center justify-center">
                  <AlertTriangle className="h-6 w-6 text-warning" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {pendingDiagnosisPatients.length}
                  </p>
                  <p className="text-sm text-muted-foreground">{t("pendingDiagnosis")}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Waiting Patients */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Users className="h-5 w-5 text-warning" />
                    {t("patientsWaiting")} ({waitingPatients.length})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {waitingPatients.length > 0 ? (
                    <div className="space-y-4">
                      {waitingPatients.map((apt, index) => (
                        <div
                          key={apt.id}
                          className="p-4 border border-border rounded-lg hover:bg-accent/50 transition-colors"
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-semibold text-primary">
                                {apt.tokenNumber}
                              </div>
                              <div>
                                <p className="font-medium text-foreground">
                                  {apt.patientName}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                  {apt.age} yrs, {apt.gender} | {apt.ecardNumber}
                                </p>
                              </div>
                            </div>
                            {getStatusBadge(apt.status)}
                          </div>
                          <div className="mb-3 p-3 bg-muted rounded-lg">
                            <p className="text-sm text-muted-foreground">
                              <span className="font-medium text-foreground">Chief Complaint:</span>{" "}
                              {apt.complaint}
                            </p>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                {apt.time}
                              </span>
                            </div>
                            <Button
                              size="sm"
                              className={apt.status === "in_consultation" ? "gap-2 bg-blue-600 hover:bg-blue-700" : "gap-2"}
                              onClick={() => handleStartConsultation(apt.id)}
                            >
                              <Play className="h-4 w-4" />
                              {apt.status === "in_consultation" ? "Resume Consultation" : t("startConsultation")}
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Users className="h-12 w-12 text-muted-foreground/50 mx-auto mb-3" />
                      <p className="text-muted-foreground">
                        No patients waiting
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Upcoming Appointments */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    Upcoming Appointments ({upcomingPatients.length})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {upcomingPatients.length > 0 ? (
                    <div className="space-y-3">
                      {upcomingPatients.map((apt) => (
                        <div
                          key={apt.id}
                          className="p-3 border border-border rounded-lg flex items-center justify-between hover:bg-accent/50 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                              <User className="h-5 w-5 text-muted-foreground" />
                            </div>
                            <div>
                              <p className="font-medium text-sm text-foreground">
                                {apt.patientName}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {apt.time} | {apt.complaint}
                              </p>
                            </div>
                          </div>
                          <Badge variant="outline">{apt.tokenNumber}</Badge>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center text-muted-foreground py-4">
                      No more appointments today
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
                  <CardTitle className="text-lg">{t("quickActions")}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-3 bg-transparent"
                  >
                    <FileText className="h-4 w-4" />
                    {t("viewAllPatients")}
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-3 bg-transparent"
                  >
                    <Calendar className="h-4 w-4" />
                    {t("mySchedule")}
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-3 bg-transparent"
                  >
                    <Stethoscope className="h-4 w-4" />
                    {t("prescriptions")}
                  </Button>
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

              {/* Pending Diagnosis */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-warning" />
                    {t("pendingDiagnosis")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {pendingDiagnosisPatients.length > 0 ? (
                    <div className="space-y-3">
                      {pendingDiagnosisPatients.map((patient) => (
                        <div
                          key={patient.id}
                          className="p-3 bg-warning/10 border border-warning/20 rounded-lg"
                        >
                          <div className="flex items-start justify-between mb-1">
                            <p className="font-medium text-sm text-foreground">
                              {patient.patientName}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {patient.time}
                            </p>
                          </div>
                          <p className="text-xs text-warning font-medium">
                            {patient.diagnosis}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Awaiting: {patient.pendingTests}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center text-muted-foreground py-4">
                      No pending diagnoses
                    </p>
                  )}
                </CardContent>
              </Card>

              {/* Completed Today */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-success" />
                    {t("completedToday")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {completedToday.length > 0 ? (
                    <div className="space-y-3">
                      {completedToday.map((apt) => (
                        <Link
                          key={apt.id}
                          href={`/doctor/patients?q=${encodeURIComponent(apt.patientName)}`}
                          className="block p-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-sm text-foreground">
                                {apt.patientName}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {apt.time}
                              </p>
                            </div>
                            <ChevronRight className="h-4 w-4 text-muted-foreground" />
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center text-muted-foreground py-4">
                      No consultations completed yet
                    </p>
                  )}
                </CardContent>
              </Card>

              {/* Doctor Info */}
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Stethoscope className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Dr. Sharma</p>
                      <p className="text-sm text-muted-foreground">
                        General Medicine
                      </p>
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <p>ID: DOC-2024-001</p>
                    <p>Email: doctor@demo.com</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default function Page() {
  return (
    <Providers>
      <DoctorDashboard />
    </Providers>
  );
}
