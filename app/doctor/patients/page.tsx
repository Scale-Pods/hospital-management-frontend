"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Providers } from "@/components/providers";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Search,
  ArrowLeft,
  User,
  FileText,
  Calendar,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import Link from "next/link";
import Loading from "./loading";

interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  address: string;
  eCardNumber: string;
  bloodGroup: string;
  lastVisit: string;
  totalVisits: number;
  conditions: string[];
}

const mockPatients: Patient[] = [
  {
    id: "1",
    name: "Ramesh Kumar",
    age: 45,
    gender: "Male",
    phone: "+91 98765 43210",
    email: "ramesh.kumar@email.com",
    address: "123, Sector 15, Delhi",
    eCardNumber: "HOSP-2024-001234",
    bloodGroup: "B+",
    lastVisit: "2024-01-15",
    totalVisits: 12,
    conditions: ["Hypertension", "Diabetes Type 2"],
  },
  {
    id: "2",
    name: "Priya Sharma",
    age: 32,
    gender: "Female",
    phone: "+91 87654 32109",
    email: "priya.sharma@email.com",
    address: "456, Vasant Kunj, Delhi",
    eCardNumber: "HOSP-2024-002345",
    bloodGroup: "O+",
    lastVisit: "2024-01-18",
    totalVisits: 5,
    conditions: ["Asthma"],
  },
  {
    id: "3",
    name: "Suresh Patel",
    age: 58,
    gender: "Male",
    phone: "+91 76543 21098",
    email: "suresh.patel@email.com",
    address: "789, Dwarka, Delhi",
    eCardNumber: "HOSP-2024-003456",
    bloodGroup: "A+",
    lastVisit: "2024-01-20",
    totalVisits: 28,
    conditions: ["Heart Disease", "Hypertension", "High Cholesterol"],
  },
  {
    id: "4",
    name: "Anita Verma",
    age: 28,
    gender: "Female",
    phone: "+91 65432 10987",
    email: "anita.verma@email.com",
    address: "321, Rohini, Delhi",
    eCardNumber: "HOSP-2024-004567",
    bloodGroup: "AB+",
    lastVisit: "2024-01-19",
    totalVisits: 3,
    conditions: ["Migraine"],
  },
  {
    id: "5",
    name: "Mohit Singh",
    age: 41,
    gender: "Male",
    phone: "+91 54321 09876",
    email: "mohit.singh@email.com",
    address: "654, Janakpuri, Delhi",
    eCardNumber: "HOSP-2024-005678",
    bloodGroup: "B-",
    lastVisit: "2024-01-17",
    totalVisits: 15,
    conditions: ["Arthritis", "Vitamin D Deficiency"],
  },
];

const mockHistory = [
  {
    date: "2024-01-15",
    diagnosis: "Routine checkup",
    prescription: "Metformin 500mg, Amlodipine 5mg",
  },
  {
    date: "2023-12-10",
    diagnosis: "Fever and cold",
    prescription: "Paracetamol 650mg, Cetirizine 10mg",
  },
  {
    date: "2023-11-05",
    diagnosis: "Blood pressure review",
    prescription: "Amlodipine 5mg (continued)",
  },
];

function DoctorPatientsContent() {
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  const filteredPatients = mockPatients.filter(
    (patient) =>
      patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.eCardNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.phone.includes(searchQuery)
  );

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex items-center gap-4 mb-8">
            <Link href="/doctor/dashboard">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-foreground">My Patients</h1>
              <p className="text-muted-foreground">
                View and manage your patient records
              </p>
            </div>
          </div>

          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, e-Card number, or phone..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Patient Records ({filteredPatients.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Patient</TableHead>
                      <TableHead>e-Card Number</TableHead>
                      <TableHead>Age/Gender</TableHead>
                      <TableHead>Blood Group</TableHead>
                      <TableHead>Last Visit</TableHead>
                      <TableHead>Total Visits</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredPatients.map((patient) => (
                      <TableRow key={patient.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                              <User className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                              <p className="font-medium">{patient.name}</p>
                              <p className="text-sm text-muted-foreground">
                                {patient.phone}
                              </p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <code className="text-sm bg-muted px-2 py-1 rounded">
                            {patient.eCardNumber}
                          </code>
                        </TableCell>
                        <TableCell>
                          {patient.age} / {patient.gender}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{patient.bloodGroup}</Badge>
                        </TableCell>
                        <TableCell>{patient.lastVisit}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">
                            {patient.totalVisits} visits
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setSelectedPatient(patient)}
                              >
                                View Details
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl">
                              <DialogHeader>
                                <DialogTitle>Patient Details</DialogTitle>
                              </DialogHeader>
                              {selectedPatient && (
                                <Tabs defaultValue="info" className="mt-4">
                                  <TabsList className="grid w-full grid-cols-2">
                                    <TabsTrigger value="info">
                                      Information
                                    </TabsTrigger>
                                    <TabsTrigger value="history">
                                      Medical History
                                    </TabsTrigger>
                                  </TabsList>
                                  <TabsContent value="info" className="mt-4">
                                    <div className="space-y-4">
                                      <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
                                        <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                                          <User className="h-8 w-8 text-primary" />
                                        </div>
                                        <div>
                                          <h3 className="text-xl font-semibold">
                                            {selectedPatient.name}
                                          </h3>
                                          <p className="text-muted-foreground">
                                            {selectedPatient.eCardNumber}
                                          </p>
                                        </div>
                                      </div>
                                      <div className="grid grid-cols-2 gap-4">
                                        <div className="flex items-center gap-2">
                                          <Calendar className="h-4 w-4 text-muted-foreground" />
                                          <span>
                                            {selectedPatient.age} years,{" "}
                                            {selectedPatient.gender}
                                          </span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                          <span className="font-medium">
                                            Blood:
                                          </span>
                                          <Badge variant="outline">
                                            {selectedPatient.bloodGroup}
                                          </Badge>
                                        </div>
                                        <div className="flex items-center gap-2">
                                          <Phone className="h-4 w-4 text-muted-foreground" />
                                          <span>{selectedPatient.phone}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                          <Mail className="h-4 w-4 text-muted-foreground" />
                                          <span>{selectedPatient.email}</span>
                                        </div>
                                        <div className="col-span-2 flex items-start gap-2">
                                          <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                                          <span>{selectedPatient.address}</span>
                                        </div>
                                      </div>
                                      <div>
                                        <h4 className="font-medium mb-2">
                                          Known Conditions
                                        </h4>
                                        <div className="flex flex-wrap gap-2">
                                          {selectedPatient.conditions.map(
                                            (condition) => (
                                              <Badge key={condition}>
                                                {condition}
                                              </Badge>
                                            )
                                          )}
                                        </div>
                                      </div>
                                    </div>
                                  </TabsContent>
                                  <TabsContent value="history" className="mt-4">
                                    <div className="space-y-4">
                                      {mockHistory.map((visit, index) => (
                                        <div
                                          key={index}
                                          className="p-4 border rounded-lg"
                                        >
                                          <div className="flex items-center gap-2 mb-2">
                                            <FileText className="h-4 w-4 text-primary" />
                                            <span className="font-medium">
                                              {visit.date}
                                            </span>
                                          </div>
                                          <p className="text-sm mb-1">
                                            <span className="font-medium">
                                              Diagnosis:
                                            </span>{" "}
                                            {visit.diagnosis}
                                          </p>
                                          <p className="text-sm text-muted-foreground">
                                            <span className="font-medium">
                                              Prescription:
                                            </span>{" "}
                                            {visit.prescription}
                                          </p>
                                        </div>
                                      ))}
                                    </div>
                                  </TabsContent>
                                </Tabs>
                              )}
                            </DialogContent>
                          </Dialog>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              {filteredPatients.length === 0 && (
                <div className="text-center py-8">
                  <User className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No patients found</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default function DoctorPatientsPage() {
  return (
    <Providers>
      <Suspense fallback={<Loading />}>
        <DoctorPatientsContent />
      </Suspense>
    </Providers>
  );
}
