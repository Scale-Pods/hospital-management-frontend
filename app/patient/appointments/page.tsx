"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Providers } from "@/components/providers";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Calendar,
  Clock,
  User,
  MapPin,
  Phone,
  X,
  CalendarPlus,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/lib/language-context";

const appointments = [
  {
    id: "APT-001",
    doctor: "Dr. Rajesh Kumar",
    department: "General Medicine",
    date: "2024-01-25",
    time: "10:30 AM",
    status: "upcoming",
    tokenNumber: "A-15",
    room: "Room 102",
    phone: "+91 9876543210",
  },
  {
    id: "APT-002",
    doctor: "Dr. Priya Sharma",
    department: "Orthopedics",
    date: "2024-01-28",
    time: "2:00 PM",
    status: "upcoming",
    tokenNumber: "B-08",
    room: "Room 205",
    phone: "+91 9876543211",
  },
  {
    id: "APT-003",
    doctor: "Dr. Amit Verma",
    department: "Cardiology",
    date: "2024-01-15",
    time: "11:00 AM",
    status: "completed",
    tokenNumber: "C-22",
    room: "Room 301",
    phone: "+91 9876543212",
  },
  {
    id: "APT-004",
    doctor: "Dr. Sunita Gupta",
    department: "Dermatology",
    date: "2024-01-10",
    time: "3:30 PM",
    status: "cancelled",
    tokenNumber: "D-05",
    room: "Room 108",
    phone: "+91 9876543213",
  },
  {
    id: "APT-005",
    doctor: "Dr. Vikram Singh",
    department: "ENT",
    date: "2024-01-08",
    time: "9:00 AM",
    status: "completed",
    tokenNumber: "E-11",
    room: "Room 115",
    phone: "+91 9876543214",
  },
];

function AppointmentsContent() {
  const { t } = useLanguage();
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<string | null>(
    null
  );

  const upcomingAppointments = appointments.filter(
    (apt) => apt.status === "upcoming"
  );
  const pastAppointments = appointments.filter(
    (apt) => apt.status === "completed" || apt.status === "cancelled"
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "upcoming":
        return <Badge className="bg-primary text-primary-foreground">Upcoming</Badge>;
      case "completed":
        return (
          <Badge className="bg-success text-success-foreground">
            Completed
          </Badge>
        );
      case "cancelled":
        return <Badge variant="destructive">Cancelled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const handleCancelAppointment = () => {
    setCancelDialogOpen(false);
    setSelectedAppointment(null);
  };

  const AppointmentCard = ({
    appointment,
    showActions = true,
  }: {
    appointment: (typeof appointments)[0];
    showActions?: boolean;
  }) => (
    <Card className="mb-4">
      <CardContent className="pt-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-semibold text-lg">{appointment.doctor}</h3>
                <p className="text-muted-foreground text-sm">
                  {appointment.department}
                </p>
              </div>
              {getStatusBadge(appointment.status)}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" />
                <span>{appointment.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                <span>{appointment.time}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>{appointment.room}</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-primary" />
                <span>Token: {appointment.tokenNumber}</span>
              </div>
            </div>
          </div>

          {showActions && appointment.status === "upcoming" && (
            <div className="flex gap-2 lg:flex-col">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Appointment Details</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="p-4 bg-muted rounded-lg">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                          <User className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-semibold">
                            {appointment.doctor}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {appointment.department}
                          </p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span>{appointment.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span>{appointment.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span>{appointment.room}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <span>{appointment.phone}</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 border rounded-lg">
                      <h5 className="font-medium mb-2">Token Information</h5>
                      <div className="text-center p-4 bg-primary/5 rounded">
                        <span className="text-3xl font-bold text-primary">
                          {appointment.tokenNumber}
                        </span>
                        <p className="text-sm text-muted-foreground mt-1">
                          Please arrive 15 minutes before your appointment
                        </p>
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>

              <Dialog open={cancelDialogOpen && selectedAppointment === appointment.id} onOpenChange={(open) => {
                setCancelDialogOpen(open);
                if (!open) setSelectedAppointment(null);
              }}>
                <DialogTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-destructive hover:text-destructive bg-transparent"
                    onClick={() => {
                      setSelectedAppointment(appointment.id);
                      setCancelDialogOpen(true);
                    }}
                  >
                    <X className="h-4 w-4 mr-1" />
                    Cancel
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                      <AlertCircle className="h-5 w-5 text-destructive" />
                      Cancel Appointment
                    </DialogTitle>
                  </DialogHeader>
                  <p className="text-muted-foreground">
                    Are you sure you want to cancel your appointment with{" "}
                    <strong>{appointment.doctor}</strong> on{" "}
                    <strong>{appointment.date}</strong> at{" "}
                    <strong>{appointment.time}</strong>?
                  </p>
                  <DialogFooter>
                    <Button
                      variant="outline"
                      onClick={() => setCancelDialogOpen(false)}
                    >
                      Keep Appointment
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={handleCancelAppointment}
                    >
                      Yes, Cancel
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {t("myAppointments")}
            </h1>
            <p className="text-muted-foreground">
              Manage and track your medical appointments
            </p>
          </div>
          <Link href="/patient/book-appointment">
            <Button className="bg-primary text-primary-foreground">
              <CalendarPlus className="h-4 w-4 mr-2" />
              Book New Appointment
            </Button>
          </Link>
        </div>

        <Tabs defaultValue="upcoming" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="upcoming" className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Upcoming ({upcomingAppointments.length})
            </TabsTrigger>
            <TabsTrigger value="past" className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              Past ({pastAppointments.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming">
            {upcomingAppointments.length > 0 ? (
              <div>
                {upcomingAppointments.map((apt) => (
                  <AppointmentCard key={apt.id} appointment={apt} />
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="py-12 text-center">
                  <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">
                    No Upcoming Appointments
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    You don't have any scheduled appointments
                  </p>
                  <Link href="/patient/book-appointment">
                    <Button>Book an Appointment</Button>
                  </Link>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="past">
            {pastAppointments.length > 0 ? (
              <div>
                {pastAppointments.map((apt) => (
                  <AppointmentCard
                    key={apt.id}
                    appointment={apt}
                    showActions={false}
                  />
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="py-12 text-center">
                  <CheckCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">
                    No Past Appointments
                  </h3>
                  <p className="text-muted-foreground">
                    Your appointment history will appear here
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </main>

      <Footer />
    </div>
  );
}

export default function AppointmentsPage() {
  return (
    <Providers>
      <AppointmentsContent />
    </Providers>
  );
}
