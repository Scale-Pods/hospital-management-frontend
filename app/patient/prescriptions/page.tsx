"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Providers } from "@/components/providers";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  FileText,
  Download,
  Eye,
  Search,
  Calendar,
  Pill,
  User,
  Clock,
} from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

const prescriptions = [
  {
    id: "RX-2024-001",
    date: "2024-01-15",
    doctor: "Dr. Rajesh Kumar",
    department: "General Medicine",
    diagnosis: "Viral Fever",
    status: "dispensed",
    medicines: [
      {
        name: "Paracetamol 500mg",
        dosage: "1 tablet",
        frequency: "3 times daily",
        duration: "5 days",
      },
      {
        name: "Cetirizine 10mg",
        dosage: "1 tablet",
        frequency: "Once daily",
        duration: "5 days",
      },
    ],
  },
  {
    id: "RX-2024-002",
    date: "2024-01-20",
    doctor: "Dr. Priya Sharma",
    department: "Orthopedics",
    diagnosis: "Lower Back Pain",
    status: "pending",
    medicines: [
      {
        name: "Diclofenac 50mg",
        dosage: "1 tablet",
        frequency: "2 times daily",
        duration: "7 days",
      },
      {
        name: "Muscle Relaxant",
        dosage: "1 tablet",
        frequency: "At night",
        duration: "5 days",
      },
      {
        name: "Calcium + Vitamin D3",
        dosage: "1 tablet",
        frequency: "Once daily",
        duration: "30 days",
      },
    ],
  },
  {
    id: "RX-2024-003",
    date: "2024-01-22",
    doctor: "Dr. Amit Verma",
    department: "Cardiology",
    diagnosis: "Hypertension Follow-up",
    status: "dispensed",
    medicines: [
      {
        name: "Amlodipine 5mg",
        dosage: "1 tablet",
        frequency: "Once daily",
        duration: "30 days",
      },
      {
        name: "Aspirin 75mg",
        dosage: "1 tablet",
        frequency: "Once daily",
        duration: "30 days",
      },
    ],
  },
];

function PrescriptionsContent() {
  const { t } = useLanguage();
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPrescription, setSelectedPrescription] = useState<
    (typeof prescriptions)[0] | null
  >(null);

  const filteredPrescriptions = prescriptions.filter(
    (rx) =>
      rx.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rx.doctor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rx.diagnosis.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    if (status === "dispensed") {
      return (
        <Badge className="bg-success text-success-foreground">Dispensed</Badge>
      );
    }
    return (
      <Badge variant="outline" className="border-warning text-warning">
        Pending
      </Badge>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {t("myPrescriptions")}
          </h1>
          <p className="text-muted-foreground">
            View and download your prescription history
          </p>
        </div>

        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by ID, doctor, or diagnosis..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button variant="outline">
                <Calendar className="h-4 w-4 mr-2" />
                Filter by Date
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Prescription History
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Prescription ID</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Doctor</TableHead>
                    <TableHead>Diagnosis</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPrescriptions.map((rx) => (
                    <TableRow key={rx.id}>
                      <TableCell className="font-medium">{rx.id}</TableCell>
                      <TableCell>{rx.date}</TableCell>
                      <TableCell>{rx.doctor}</TableCell>
                      <TableCell>{rx.diagnosis}</TableCell>
                      <TableCell>{getStatusBadge(rx.status)}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setSelectedPrescription(rx)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl">
                              <DialogHeader>
                                <DialogTitle className="flex items-center gap-2">
                                  <FileText className="h-5 w-5 text-primary" />
                                  Prescription Details - {rx.id}
                                </DialogTitle>
                              </DialogHeader>
                              <div className="space-y-6">
                                <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
                                  <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-sm">
                                      <span className="text-muted-foreground">
                                        Date:{" "}
                                      </span>
                                      {rx.date}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <User className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-sm">
                                      <span className="text-muted-foreground">
                                        Doctor:{" "}
                                      </span>
                                      {rx.doctor}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Pill className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-sm">
                                      <span className="text-muted-foreground">
                                        Department:{" "}
                                      </span>
                                      {rx.department}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <FileText className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-sm">
                                      <span className="text-muted-foreground">
                                        Diagnosis:{" "}
                                      </span>
                                      {rx.diagnosis}
                                    </span>
                                  </div>
                                </div>

                                <div>
                                  <h4 className="font-semibold mb-3">
                                    Prescribed Medicines
                                  </h4>
                                  <div className="space-y-3">
                                    {rx.medicines.map((med, idx) => (
                                      <div
                                        key={idx}
                                        className="p-3 border rounded-lg"
                                      >
                                        <div className="font-medium text-primary">
                                          {med.name}
                                        </div>
                                        <div className="text-sm text-muted-foreground mt-1 flex flex-wrap gap-4">
                                          <span className="flex items-center gap-1">
                                            <Pill className="h-3 w-3" />
                                            {med.dosage}
                                          </span>
                                          <span className="flex items-center gap-1">
                                            <Clock className="h-3 w-3" />
                                            {med.frequency}
                                          </span>
                                          <span className="flex items-center gap-1">
                                            <Calendar className="h-3 w-3" />
                                            {med.duration}
                                          </span>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                <div className="flex justify-end gap-2">
                                  <Button variant="outline">
                                    <Download className="h-4 w-4 mr-2" />
                                    Download PDF
                                  </Button>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {filteredPrescriptions.length === 0 && (
              <div className="text-center py-12">
                <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No prescriptions found</p>
              </div>
            )}
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  );
}

function Loading() {
  return null;
}

export default function PrescriptionsPage() {
  return (
    <Providers>
      <Suspense fallback={<Loading />}>
        <PrescriptionsContent />
      </Suspense>
    </Providers>
  );
}
