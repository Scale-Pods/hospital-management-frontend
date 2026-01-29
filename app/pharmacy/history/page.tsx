"use client";

import { useState } from "react";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, ArrowLeft, FileText, Calendar, Download } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Loading from "./loading";

interface DispenseRecord {
  id: string;
  date: string;
  patientName: string;
  patientId: string;
  doctorName: string;
  medicines: { name: string; quantity: number }[];
  status: "completed" | "partial" | "cancelled";
  totalAmount: number;
}

const mockHistory: DispenseRecord[] = [
  {
    id: "DSP-2024-001",
    date: "2024-01-20 14:30",
    patientName: "Ramesh Kumar",
    patientId: "HOSP-2024-001234",
    doctorName: "Dr. Sharma",
    medicines: [
      { name: "Paracetamol 500mg", quantity: 10 },
      { name: "Amoxicillin 250mg", quantity: 15 },
    ],
    status: "completed",
    totalAmount: 145,
  },
  {
    id: "DSP-2024-002",
    date: "2024-01-20 15:45",
    patientName: "Priya Sharma",
    patientId: "HOSP-2024-002345",
    doctorName: "Dr. Verma",
    medicines: [{ name: "Cetirizine 10mg", quantity: 10 }],
    status: "completed",
    totalAmount: 30,
  },
  {
    id: "DSP-2024-003",
    date: "2024-01-20 16:20",
    patientName: "Suresh Patel",
    patientId: "HOSP-2024-003456",
    doctorName: "Dr. Sharma",
    medicines: [
      { name: "Metformin 500mg", quantity: 30 },
      { name: "Amlodipine 5mg", quantity: 30 },
    ],
    status: "partial",
    totalAmount: 285,
  },
  {
    id: "DSP-2024-004",
    date: "2024-01-19 10:15",
    patientName: "Anita Verma",
    patientId: "HOSP-2024-004567",
    doctorName: "Dr. Singh",
    medicines: [{ name: "Omeprazole 20mg", quantity: 14 }],
    status: "completed",
    totalAmount: 84,
  },
  {
    id: "DSP-2024-005",
    date: "2024-01-19 11:30",
    patientName: "Mohit Singh",
    patientId: "HOSP-2024-005678",
    doctorName: "Dr. Verma",
    medicines: [
      { name: "Paracetamol 500mg", quantity: 10 },
      { name: "Cetirizine 10mg", quantity: 5 },
    ],
    status: "cancelled",
    totalAmount: 0,
  },
];

function PharmacistHistoryContent() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("");

  const filteredHistory = mockHistory.filter((record) => {
    const matchesSearch =
      record.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.patientId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || record.status === statusFilter;
    const matchesDate = !dateFilter || record.date.startsWith(dateFilter);

    return matchesSearch && matchesStatus && matchesDate;
  });

  const completedCount = mockHistory.filter(
    (r) => r.status === "completed"
  ).length;
  const totalRevenue = mockHistory
    .filter((r) => r.status !== "cancelled")
    .reduce((acc, r) => acc + r.totalAmount, 0);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-success text-success-foreground">Completed</Badge>;
      case "partial":
        return <Badge variant="secondary">Partial</Badge>;
      case "cancelled":
        return <Badge variant="destructive">Cancelled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex items-center gap-4 mb-8">
            <Link href="/pharmacist/dashboard">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-foreground">
                Dispense History
              </h1>
              <p className="text-muted-foreground">
                View past prescription dispensing records
              </p>
            </div>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-3 mb-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-primary/10">
                    <FileText className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Total Records
                    </p>
                    <p className="text-2xl font-bold">{mockHistory.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-success/10">
                    <FileText className="h-6 w-6 text-success" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Completed</p>
                    <p className="text-2xl font-bold">{completedCount}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-secondary/10">
                    <Calendar className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Total Revenue
                    </p>
                    <p className="text-2xl font-bold">
                      Rs. {totalRevenue.toLocaleString()}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by patient name, ID, or record number..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Input
                  type="date"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="w-[180px]"
                />
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="partial">Partial</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Dispense Records ({filteredHistory.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Record ID</TableHead>
                      <TableHead>Date & Time</TableHead>
                      <TableHead>Patient</TableHead>
                      <TableHead>Doctor</TableHead>
                      <TableHead>Medicines</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredHistory.map((record) => (
                      <TableRow key={record.id}>
                        <TableCell>
                          <code className="text-sm bg-muted px-2 py-1 rounded">
                            {record.id}
                          </code>
                        </TableCell>
                        <TableCell>{record.date}</TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{record.patientName}</p>
                            <p className="text-sm text-muted-foreground">
                              {record.patientId}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>{record.doctorName}</TableCell>
                        <TableCell>
                          <div className="text-sm">
                            {record.medicines.map((med, idx) => (
                              <p key={idx}>
                                {med.name} x{med.quantity}
                              </p>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell>
                          {record.status !== "cancelled"
                            ? `Rs. ${record.totalAmount}`
                            : "-"}
                        </TableCell>
                        <TableCell>{getStatusBadge(record.status)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              {filteredHistory.length === 0 && (
                <div className="text-center py-8">
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No records found</p>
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

export default function PharmacistHistoryPage() {
  return (
    <Providers>
      <Suspense fallback={<Loading />}>
        <PharmacistHistoryContent />
      </Suspense>
    </Providers>
  );
}
