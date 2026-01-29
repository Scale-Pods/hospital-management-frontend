"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Search,
  Pill,
  CheckCircle,
  Clock,
  User,
  FileText,
  LogOut,
  Printer,
  Package,
  AlertCircle,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Providers } from "@/components/providers";
import { useLanguage } from "@/lib/language-context";
import { useAuth } from "@/lib/auth-context";
import { useStore } from "@/lib/store-context";

interface Medication {
  id: string;
  name: string;
  dosage: string;
  duration: string;
  instructions: string;
  dispensed: boolean;
}

interface Prescription {
  id: string;
  patientName: string;
  patientId: string;
  ecardNumber: string;
  doctorName: string;
  department: string;
  date: string;
  time: string;
  diagnosis: string;
  status: "pending" | "dispensed";
  medications: Medication[];
}

// Mock prescriptions data
const mockPrescriptions: Prescription[] = [
  {
    id: "PRX-001234",
    patientName: "Rajesh Kumar",
    patientId: "P001",
    ecardNumber: "ECARD-2024-001234",
    doctorName: "Dr. Priya Sharma",
    department: "General Medicine",
    date: "2026-01-22",
    time: "10:30 AM",
    diagnosis: "Viral Fever with Upper Respiratory Infection",
    status: "pending",
    medications: [
      {
        id: "m1",
        name: "Paracetamol 500mg",
        dosage: "1-1-1",
        duration: "5 days",
        instructions: "After food",
        dispensed: false,
      },
      {
        id: "m2",
        name: "Azithromycin 500mg",
        dosage: "1-0-0",
        duration: "3 days",
        instructions: "Before food",
        dispensed: false,
      },
      {
        id: "m3",
        name: "Cetirizine 10mg",
        dosage: "0-0-1",
        duration: "5 days",
        instructions: "At bedtime",
        dispensed: false,
      },
    ],
  },
  {
    id: "PRX-001235",
    patientName: "Priya Sharma",
    patientId: "P002",
    ecardNumber: "ECARD-2024-001456",
    doctorName: "Dr. Anita Gupta",
    department: "General Medicine",
    date: "2026-01-22",
    time: "11:00 AM",
    diagnosis: "Acute Bronchitis",
    status: "pending",
    medications: [
      {
        id: "m4",
        name: "Amoxicillin 500mg",
        dosage: "1-1-1",
        duration: "7 days",
        instructions: "After food",
        dispensed: false,
      },
      {
        id: "m5",
        name: "Cough Syrup",
        dosage: "10ml TDS",
        duration: "5 days",
        instructions: "After food",
        dispensed: false,
      },
      {
        id: "m6",
        name: "Vitamin C 500mg",
        dosage: "1-0-0",
        duration: "14 days",
        instructions: "After breakfast",
        dispensed: false,
      },
    ],
  },
  {
    id: "PRX-001236",
    patientName: "Amit Patel",
    patientId: "P003",
    ecardNumber: "ECARD-2024-001789",
    doctorName: "Dr. Rahul Mehta",
    department: "Cardiology",
    date: "2026-01-22",
    time: "11:30 AM",
    diagnosis: "Hypertension - Stage 1",
    status: "pending",
    medications: [
      {
        id: "m7",
        name: "Amlodipine 5mg",
        dosage: "1-0-0",
        duration: "1 month",
        instructions: "Morning, empty stomach",
        dispensed: false,
      },
      {
        id: "m8",
        name: "Aspirin 75mg",
        dosage: "0-1-0",
        duration: "1 month",
        instructions: "After lunch",
        dispensed: false,
      },
    ],
  },
];

const dispensedPrescriptions: Prescription[] = [
  {
    id: "PRX-001230",
    patientName: "Kavita Joshi",
    patientId: "P010",
    ecardNumber: "ECARD-2024-003456",
    doctorName: "Dr. Sunita Verma",
    department: "General Medicine",
    date: "2026-01-22",
    time: "09:30 AM",
    diagnosis: "Migraine",
    status: "dispensed",
    medications: [
      {
        id: "m9",
        name: "Sumatriptan 50mg",
        dosage: "SOS",
        duration: "As needed",
        instructions: "At onset of migraine",
        dispensed: true,
      },
    ],
  },
];

function PharmacistDashboard() {
  const router = useRouter();
  const { t } = useLanguage();
  const { user, isAuthenticated, logout } = useAuth();
  const searchParams = useSearchParams();
  const { getAppointmentsByStatus, updateAppointment } = useStore();
  
  // Get prescriptions from store
  const storeAppointments = getAppointmentsByStatus(['prescription_issued', 'dispensed', 'visit_closed']);
  
  const mapToPrescription = (apt: any): Prescription => ({
    id: apt.id,
    patientName: apt.patientName,
    patientId: apt.patientId,
    ecardNumber: apt.ecardNumber || "N/A",
    doctorName: apt.doctorName,
    department: apt.department,
    date: apt.date,
    time: apt.time,
    diagnosis: apt.diagnosis || "N/A",
    status: (apt.status === "dispensed" || apt.status === "visit_closed") ? "dispensed" : "pending",
    medications: (apt.prescriptions || []).map((p: any) => ({
        id: p.id,
        name: p.name,
        dosage: p.dosage,
        duration: p.duration,
        instructions: p.frequency || "",
        dispensed: apt.status === "visit_closed" || apt.status === "dispensed"
    }))
  });

  const prescriptions = storeAppointments.map(mapToPrescription);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPrescription, setSelectedPrescription] =
    useState<Prescription | null>(null);
  const [showDispenseModal, setShowDispenseModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [dispensedId, setDispensedId] = useState("");

  // Demo mode: no authentication check needed

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const filteredPrescriptions = prescriptions.filter(
    (p) =>
      p.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.ecardNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenDispense = (prescription: Prescription) => {
    setSelectedPrescription({
      ...prescription,
      medications: prescription.medications.map((m) => ({ ...m })),
    });
    setShowDispenseModal(true);
  };

  const toggleMedicationDispensed = (medId: string) => {
    if (!selectedPrescription) return;
    setSelectedPrescription({
      ...selectedPrescription,
      medications: selectedPrescription.medications.map((m) =>
        m.id === medId ? { ...m, dispensed: !m.dispensed } : m
      ),
    });
  };

  const handleDispenseAll = () => {
    if (!selectedPrescription) return;
    setSelectedPrescription({
      ...selectedPrescription,
      medications: selectedPrescription.medications.map((m) => ({
        ...m,
        dispensed: true,
      })),
    });
  };

  const handleConfirmDispense = () => {
    if (!selectedPrescription) return;

    // Update the prescription status in Store
    updateAppointment(selectedPrescription.id, { status: "visit_closed" }); // Auto-close as per flow

    setDispensedId(selectedPrescription.id);
    setShowDispenseModal(false);
    setShowSuccessModal(true);
    setSelectedPrescription(null);
  };

  const allMedicationsDispensed =
    selectedPrescription?.medications.every((m) => m.dispensed) ?? false;

  const pendingCount = prescriptions.length;
  const dispensedCount = dispensedPrescriptions.length;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-background py-8">
        <div className="container mx-auto px-4">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
              {t("welcome")}, Pharmacist!
            </h1>
            <p className="text-muted-foreground">{t("pharmacistPanel")}</p>
          </div>

          {/* Quick Stats */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card>
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-warning/10 flex items-center justify-center">
                  <Clock className="h-6 w-6 text-warning" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{pendingCount}</p>
                  <p className="text-sm text-muted-foreground">
                    Pending Prescriptions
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
                    {dispensedCount}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Dispensed Today
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Package className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">156</p>
                  <p className="text-sm text-muted-foreground">
                    Medicines in Stock
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center">
                  <AlertCircle className="h-6 w-6 text-destructive" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">3</p>
                  <p className="text-sm text-muted-foreground">Low Stock Items</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-4 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-3">
              <Card>
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Pill className="h-5 w-5 text-primary" />
                      {t("prescriptions")}
                    </CardTitle>
                    <div className="relative w-full sm:w-72">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder={`${t("searchPatient")} / e-Card / Rx ID`}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9"
                      />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="pending">
                    <TabsList className="mb-4">
                      <TabsTrigger value="pending" className="gap-2">
                        <Clock className="h-4 w-4" />
                        Pending ({pendingCount})
                      </TabsTrigger>
                      <TabsTrigger value="dispensed" className="gap-2">
                        <CheckCircle className="h-4 w-4" />
                        Dispensed ({dispensedCount})
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="pending">
                      {filteredPrescriptions.length > 0 ? (
                        <div className="space-y-4">
                          {filteredPrescriptions.map((prescription) => (
                            <div
                              key={prescription.id}
                              className="p-4 border border-border rounded-lg hover:bg-accent/50 transition-colors"
                            >
                              <div className="flex items-start justify-between mb-3">
                                <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-semibold text-primary">
                                    {prescription.patientName.charAt(0)}
                                  </div>
                                  <div>
                                    <p className="font-medium text-foreground">
                                      {prescription.patientName}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                      {prescription.ecardNumber}
                                    </p>
                                  </div>
                                </div>
                                <Badge className="bg-warning/10 text-warning border-0">
                                  Pending
                                </Badge>
                              </div>

                              <div className="mb-3 p-3 bg-muted rounded-lg">
                                <div className="flex items-center justify-between text-sm mb-2">
                                  <span className="text-muted-foreground">
                                    Rx ID:{" "}
                                    <span className="font-mono text-foreground">
                                      {prescription.id}
                                    </span>
                                  </span>
                                  <span className="text-muted-foreground">
                                    {prescription.date} at {prescription.time}
                                  </span>
                                </div>
                                <p className="text-sm">
                                  <span className="text-muted-foreground">
                                    Doctor:
                                  </span>{" "}
                                  <span className="text-foreground">{prescription.doctorName}</span> -{" "}
                                  <span className="text-muted-foreground">
                                    {prescription.department}
                                  </span>
                                </p>
                                <p className="text-sm mt-1">
                                  <span className="text-muted-foreground">
                                    Diagnosis:
                                  </span>{" "}
                                  <span className="text-foreground">{prescription.diagnosis}</span>
                                </p>
                              </div>

                              <div className="mb-3">
                                <p className="text-sm font-medium text-foreground mb-2">
                                  Medications ({prescription.medications.length})
                                </p>
                                <div className="flex flex-wrap gap-2">
                                  {prescription.medications.map((med) => (
                                    <Badge
                                      key={med.id}
                                      variant="secondary"
                                      className="text-xs"
                                    >
                                      {med.name}
                                    </Badge>
                                  ))}
                                </div>
                              </div>

                              <div className="flex justify-end">
                                <Button
                                  size="sm"
                                  className="gap-2"
                                  onClick={() =>
                                    handleOpenDispense(prescription)
                                  }
                                >
                                  <Pill className="h-4 w-4" />
                                  {t("dispenseMedication")}
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <Pill className="h-12 w-12 text-muted-foreground/50 mx-auto mb-3" />
                          <p className="text-muted-foreground">
                            {searchQuery
                              ? "No prescriptions found"
                              : t("noPrescriptions")}
                          </p>
                        </div>
                      )}
                    </TabsContent>

                    <TabsContent value="dispensed">
                      {dispensedPrescriptions.length > 0 ? (
                        <div className="space-y-3">
                          {dispensedPrescriptions.map((prescription) => (
                            <div
                              key={prescription.id}
                              className="p-3 border border-border rounded-lg flex items-center justify-between"
                            >
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-success/10 flex items-center justify-center">
                                  <CheckCircle className="h-4 w-4 text-success" />
                                </div>
                                <div>
                                  <p className="font-medium text-sm text-foreground">
                                    {prescription.patientName}
                                  </p>
                                  <p className="text-xs text-muted-foreground">
                                    {prescription.id} | {prescription.time}
                                  </p>
                                </div>
                              </div>
                              <Badge className="bg-success/10 text-success border-0">
                                Dispensed
                              </Badge>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <p className="text-muted-foreground">
                            No dispensed prescriptions today
                          </p>
                        </div>
                      )}
                    </TabsContent>
                  </Tabs>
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
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-3 bg-transparent"
                  >
                    <FileText className="h-4 w-4" />
                    View All Prescriptions
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-3 bg-transparent"
                  >
                    <Package className="h-4 w-4" />
                    Inventory Management
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-3 bg-transparent"
                  >
                    <AlertCircle className="h-4 w-4" />
                    Low Stock Alerts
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

              {/* Low Stock Alert */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-destructive" />
                    Low Stock Alert
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="p-3 bg-destructive/5 rounded-lg border border-destructive/20">
                    <p className="font-medium text-sm text-foreground">Paracetamol 500mg</p>
                    <p className="text-xs text-destructive">Only 12 units left</p>
                  </div>
                  <div className="p-3 bg-destructive/5 rounded-lg border border-destructive/20">
                    <p className="font-medium text-sm text-foreground">Amoxicillin 500mg</p>
                    <p className="text-xs text-destructive">Only 8 units left</p>
                  </div>
                  <div className="p-3 bg-warning/5 rounded-lg border border-warning/20">
                    <p className="font-medium text-sm text-foreground">Cetirizine 10mg</p>
                    <p className="text-xs text-warning">25 units left</p>
                  </div>
                </CardContent>
              </Card>

              {/* Pharmacist Info */}
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
                      <User className="h-6 w-6 text-secondary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Pharmacist</p>
                      <p className="text-sm text-muted-foreground">Pharmacy Department</p>
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <p>ID: PHARM-2024-001</p>
                    <p>Email: pharmacist@demo.com</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />

      {/* Dispense Modal */}
      <Dialog open={showDispenseModal} onOpenChange={setShowDispenseModal}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Pill className="h-5 w-5 text-primary" />
              {t("dispenseMedication")}
            </DialogTitle>
          </DialogHeader>
          {selectedPrescription && (
            <div className="space-y-4">
              {/* Patient Info */}
              <div className="p-3 bg-muted rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium text-foreground">
                    {selectedPrescription.patientName}
                  </p>
                  <Badge variant="outline">
                    {selectedPrescription.ecardNumber}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Rx: {selectedPrescription.id} | Dr.{" "}
                  {selectedPrescription.doctorName}
                </p>
              </div>

              {/* Medications Checklist */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-sm text-foreground">Medications</p>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleDispenseAll}
                    className="text-primary"
                  >
                    Select All
                  </Button>
                </div>
                {selectedPrescription.medications.map((med) => (
                  <div
                    key={med.id}
                    className="flex items-start gap-3 p-3 border border-border rounded-lg"
                  >
                    <Checkbox
                      id={med.id}
                      checked={med.dispensed}
                      onCheckedChange={() => toggleMedicationDispensed(med.id)}
                      className="mt-1"
                    />
                    <label htmlFor={med.id} className="flex-1 cursor-pointer">
                      <p className="font-medium text-sm text-foreground">{med.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {med.dosage} | {med.duration} | {med.instructions}
                      </p>
                    </label>
                    {med.dispensed && (
                      <Check className="h-5 w-5 text-success" />
                    )}
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4 border-t border-border">
                <Button
                  variant="outline"
                  className="flex-1 bg-transparent"
                  onClick={() => setShowDispenseModal(false)}
                >
                  {t("cancel")}
                </Button>
                <Button
                  className="flex-1 gap-2"
                  onClick={handleConfirmDispense}
                  disabled={!allMedicationsDispensed}
                >
                  <CheckCircle className="h-4 w-4" />
                  Confirm & Print
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Success Modal */}
      <Dialog open={showSuccessModal} onOpenChange={setShowSuccessModal}>
        <DialogContent className="max-w-sm">
          <div className="text-center py-4">
            <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-success" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Medication Dispensed
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Prescription {dispensedId} has been successfully dispensed.
            </p>
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 gap-2 bg-transparent"
                onClick={() => setShowSuccessModal(false)}
              >
                <Printer className="h-4 w-4" />
                {t("printReceipt")}
              </Button>
              <Button
                className="flex-1"
                onClick={() => setShowSuccessModal(false)}
              >
                Done
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Loading() {
  return null;
}

export default function Page() {
  return (
    <Providers>
      <Suspense fallback={<Loading />}>
        <PharmacistDashboard />
      </Suspense>
    </Providers>
  );
}
