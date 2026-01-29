"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Clock,
  Stethoscope,
  Building,
  User,
  CheckCircle,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Providers } from "@/components/providers";
import { useLanguage } from "@/lib/language-context";
import { useStore } from "@/lib/store-context";
import { cn } from "@/lib/utils";

const steps = [
  { id: 1, title: "Department", icon: Building },
  { id: 2, title: "Doctor", icon: Stethoscope },
  { id: 3, title: "Date & Time", icon: Calendar },
  { id: 4, title: "Confirm", icon: Check },
];

const departments = [
  {
    id: "general",
    name: "General Medicine",
    description: "Primary care for common ailments and health concerns",
    doctors: 12,
  },
  {
    id: "cardiology",
    name: "Cardiology",
    description: "Heart and cardiovascular system specialists",
    doctors: 6,
  },
  {
    id: "orthopedics",
    name: "Orthopedics",
    description: "Bone, joint, and muscle specialists",
    doctors: 8,
  },
  {
    id: "pediatrics",
    name: "Pediatrics",
    description: "Healthcare for infants, children, and adolescents",
    doctors: 10,
  },
  {
    id: "dermatology",
    name: "Dermatology",
    description: "Skin, hair, and nail specialists",
    doctors: 5,
  },
  {
    id: "gynecology",
    name: "Gynecology",
    description: "Women's reproductive health specialists",
    doctors: 7,
  },
  {
    id: "ent",
    name: "ENT",
    description: "Ear, nose, and throat specialists",
    doctors: 4,
  },
  {
    id: "ophthalmology",
    name: "Ophthalmology",
    description: "Eye care and vision specialists",
    doctors: 5,
  },
];

const doctors: Record<string, Array<{ id: string; name: string; experience: string; qualification: string; available: string[] }>> = {
  general: [
    {
      id: "DOC001",
      name: "Dr. Sharma",
      experience: "15 years",
      qualification: "MBBS, MD",
      available: ["Mon", "Wed", "Fri"],
    },
    {
      id: "d2",
      name: "Dr. Rajesh Kumar",
      experience: "12 years",
      qualification: "MBBS, MD",
      available: ["Tue", "Thu", "Sat"],
    },
    {
      id: "d3",
      name: "Dr. Sunita Verma",
      experience: "10 years",
      qualification: "MBBS, DNB",
      available: ["Mon", "Tue", "Wed"],
    },
  ],
  cardiology: [
    {
      id: "d4",
      name: "Dr. Rahul Mehta",
      experience: "20 years",
      qualification: "MBBS, DM Cardiology",
      available: ["Mon", "Wed", "Fri"],
    },
    {
      id: "d5",
      name: "Dr. Priya Nair",
      experience: "14 years",
      qualification: "MBBS, MD, DM",
      available: ["Tue", "Thu"],
    },
  ],
  orthopedics: [
    {
      id: "d6",
      name: "Dr. Amit Sharma",
      experience: "18 years",
      qualification: "MBBS, MS Ortho",
      available: ["Mon", "Wed", "Sat"],
    },
  ],
  pediatrics: [
    {
      id: "d7",
      name: "Dr. Meera Joshi",
      experience: "12 years",
      qualification: "MBBS, MD Pediatrics",
      available: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    },
  ],
  dermatology: [
    {
      id: "d8",
      name: "Dr. Priya Sharma",
      experience: "10 years",
      qualification: "MBBS, MD Dermatology",
      available: ["Mon", "Thu", "Sat"],
    },
  ],
  gynecology: [
    {
      id: "d9",
      name: "Dr. Kavita Singh",
      experience: "16 years",
      qualification: "MBBS, MS OB-GYN",
      available: ["Tue", "Wed", "Fri"],
    },
  ],
  ent: [
    {
      id: "d10",
      name: "Dr. Vikram Reddy",
      experience: "14 years",
      qualification: "MBBS, MS ENT",
      available: ["Mon", "Wed", "Fri"],
    },
  ],
  ophthalmology: [
    {
      id: "d11",
      name: "Dr. Sanjay Patel",
      experience: "11 years",
      qualification: "MBBS, MS Ophthalmology",
      available: ["Tue", "Thu", "Sat"],
    },
  ],
};

const timeSlots = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
  "04:30 PM",
];

function BookAppointmentPage() {
  const { t } = useLanguage();
  const { addAppointment } = useStore();
  const [currentStep, setCurrentStep] = useState(1);
  const [isBooked, setIsBooked] = useState(false);
  const [referenceId, setReferenceId] = useState("");
  const [tokenNumber, setTokenNumber] = useState("");

  const [selectedDepartment, setSelectedDepartment] = useState<string | null>(
    null
  );
  const [selectedDoctor, setSelectedDoctor] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleBookAppointment = () => {
    const refId = `APT-${Date.now().toString().slice(-6)}`;
    const dept = getSelectedDepartmentData();
    const doctor = getSelectedDoctorData();
    const token = `${dept?.name.charAt(0)}-${Math.floor(Math.random() * 50) + 1}`;
    
    setReferenceId(refId);
    setTokenNumber(token);
    
    // Save the new appointment to Store
    addAppointment({
      // id, status generated by store
      patientName: "Rajesh Kumar", // Demo User
      patientId: "P001",
      ecardNumber: "ECARD-2024-001234",
      doctorName: doctor?.name || "",
      doctorId: doctor?.id || "", // added field
      department: dept?.name || "",
      age: 45, // demo
      gender: "Male", // demo
      date: selectedDate,
      time: selectedTime || "",
      tokenNumber: token,
      complaint: "General Checkup", // demo
    });
    
    // Also keep local storage logic for fallback or remove it? Store handles local storage.
    // I will remove the manual sessionStorage manipulation to avoid conflicts and engage the store.
    
    setIsBooked(true);
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return !!selectedDepartment;
      case 2:
        return !!selectedDoctor;
      case 3:
        return !!selectedDate && !!selectedTime;
      default:
        return true;
    }
  };

  const getSelectedDepartmentData = () =>
    departments.find((d) => d.id === selectedDepartment);

  const getSelectedDoctorData = () => {
    if (!selectedDepartment) return null;
    return doctors[selectedDepartment]?.find((d) => d.id === selectedDoctor);
  };

  const getAvailableDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date.toISOString().split("T")[0]);
    }
    return dates;
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="grid sm:grid-cols-2 gap-4">
            {departments.map((dept) => (
              <Card
                key={dept.id}
                className={cn(
                  "cursor-pointer transition-all hover:shadow-md",
                  selectedDepartment === dept.id
                    ? "ring-2 ring-primary border-primary"
                    : "hover:border-primary/50"
                )}
                onClick={() => {
                  setSelectedDepartment(dept.id);
                  setSelectedDoctor(null);
                }}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-foreground">{dept.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {dept.description}
                      </p>
                      <p className="text-xs text-primary mt-2">
                        {dept.doctors} doctors available
                      </p>
                    </div>
                    {selectedDepartment === dept.id && (
                      <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                        <Check className="h-4 w-4 text-primary-foreground" />
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        );
      case 2:
        return (
          <div className="space-y-4">
            {selectedDepartment && doctors[selectedDepartment]?.map((doctor) => (
              <Card
                key={doctor.id}
                className={cn(
                  "cursor-pointer transition-all hover:shadow-md",
                  selectedDoctor === doctor.id
                    ? "ring-2 ring-primary border-primary"
                    : "hover:border-primary/50"
                )}
                onClick={() => setSelectedDoctor(doctor.id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                      <User className="h-7 w-7 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{doctor.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {doctor.qualification}
                      </p>
                      <div className="flex items-center gap-4 mt-2">
                        <Badge variant="secondary" className="text-xs">
                          {doctor.experience} exp.
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          Available: {doctor.available.join(", ")}
                        </span>
                      </div>
                    </div>
                    {selectedDoctor === doctor.id && (
                      <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                        <Check className="h-4 w-4 text-primary-foreground" />
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-medium text-foreground mb-3 flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" />
                {t("selectDate")}
              </h3>
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                {getAvailableDates().map((date) => {
                  const dateObj = new Date(date);
                  const dayName = dateObj.toLocaleDateString("en", {
                    weekday: "short",
                  });
                  const dayNum = dateObj.getDate();
                  return (
                    <button
                      key={date}
                      type="button"
                      onClick={() => setSelectedDate(date)}
                      className={cn(
                        "p-3 rounded-lg border text-center transition-colors",
                        selectedDate === date
                          ? "bg-primary text-primary-foreground border-primary"
                          : "border-border hover:border-primary/50 bg-card"
                      )}
                    >
                      <p className="text-xs opacity-70">{dayName}</p>
                      <p className="text-lg font-semibold">{dayNum}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {selectedDate && (
              <div>
                <h3 className="font-medium text-foreground mb-3 flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary" />
                  {t("selectTime")}
                </h3>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setSelectedTime(time)}
                      className={cn(
                        "p-3 rounded-lg border text-center text-sm transition-colors",
                        selectedTime === time
                          ? "bg-primary text-primary-foreground border-primary"
                          : "border-border hover:border-primary/50 bg-card"
                      )}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      case 4:
        const dept = getSelectedDepartmentData();
        const doctor = getSelectedDoctorData();
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h3 className="font-semibold text-lg text-foreground">
                {t("appointmentDetails")}
              </h3>
              <p className="text-sm text-muted-foreground">
                Please review and confirm your appointment
              </p>
            </div>

            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-4 pb-4 border-b border-border">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                    <Stethoscope className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{doctor?.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {dept?.name}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Date</p>
                    <p className="font-medium text-foreground">
                      {selectedDate &&
                        new Date(selectedDate).toLocaleDateString("en", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Time</p>
                    <p className="font-medium text-foreground">{selectedTime}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Department</p>
                    <p className="font-medium text-foreground">{dept?.name}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Consultation Fee</p>
                    <p className="font-medium text-success">Free</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground">
                <strong>Note:</strong> Please arrive 15 minutes before your
                appointment time. Carry your e-Card and any previous medical
                records if available.
              </p>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  if (isBooked) {
    const dept = getSelectedDepartmentData();
    const doctor = getSelectedDoctorData();

    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 bg-background py-8">
          <div className="container mx-auto px-4 max-w-2xl">
            <Card className="text-center">
              <CardContent className="p-8">
                <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="h-10 w-10 text-success" />
                </div>
                <h1 className="text-2xl font-bold text-foreground mb-2">
                  {t("appointmentConfirmed")}!
                </h1>
                <p className="text-muted-foreground mb-6">
                  Your appointment has been successfully booked.
                </p>

                <div className="bg-muted rounded-lg p-6 text-left mb-6">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">{t("referenceId")}</p>
                      <p className="font-mono font-bold text-primary">
                        {referenceId}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Token Number</p>
                      <p className="font-mono font-bold text-foreground">
                        {tokenNumber}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">{t("doctor")}</p>
                      <p className="font-medium text-foreground">{doctor?.name}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">{t("department")}</p>
                      <p className="font-medium text-foreground">{dept?.name}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">{t("date")}</p>
                      <p className="font-medium text-foreground">{selectedDate}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">{t("time")}</p>
                      <p className="font-medium text-foreground">{selectedTime}</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 justify-center">
                  <Link href="/patient/dashboard">
                    <Button>{t("dashboard")}</Button>
                  </Link>
                  <Button variant="outline">Download Slip</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-background py-8">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-foreground mb-2">
              {t("bookAppointment")}
            </h1>
            <p className="text-muted-foreground">
              Schedule your appointment with our specialist doctors
            </p>
          </div>

          {/* Call to Book Option */}
          <Card className="mb-6 border-[#0d47a1] bg-[#e3f2fd]">
            <CardContent className="p-4">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#0d47a1] flex items-center justify-center">
                    <Phone className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-[#0d47a1]">Prefer to book by phone?</p>
                    <p className="text-sm text-[#616161]">Call our helpline for assistance</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <a 
                    href="https://drive.google.com/file/d/1FcY4K7QtFXFLBYKaJOBTSUAdyJ-XMSwo/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#0d47a1] underline hover:text-[#0a3d91]"
                  >
                    Click here for demo call
                  </a>
                  <Button 
                    className="bg-[#0d47a1] hover:bg-[#0a3d91] gap-2"
                    onClick={() => window.location.href = "tel:1800XXXXXXX"}
                  >
                    <Phone className="h-4 w-4" />
                    Call 1800-XXX-XXXX
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Steps Indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div
                    className={cn(
                      "flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors",
                      currentStep >= step.id
                        ? "bg-primary border-primary text-primary-foreground"
                        : "border-border text-muted-foreground"
                    )}
                  >
                    {currentStep > step.id ? (
                      <Check className="h-5 w-5" />
                    ) : (
                      <step.icon className="h-5 w-5" />
                    )}
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={cn(
                        "hidden sm:block w-12 lg:w-20 h-0.5 mx-2",
                        currentStep > step.id ? "bg-primary" : "bg-border"
                      )}
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-2">
              {steps.map((step) => (
                <p
                  key={step.id}
                  className={cn(
                    "text-xs text-center w-16 lg:w-20",
                    currentStep >= step.id
                      ? "text-primary font-medium"
                      : "text-muted-foreground"
                  )}
                >
                  {step.title}
                </p>
              ))}
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {(() => {
                  const StepIcon = steps[currentStep - 1].icon;
                  return <StepIcon className="h-5 w-5 text-primary" />;
                })()}
                {currentStep === 1 && t("selectDepartment")}
                {currentStep === 2 && t("selectDoctor")}
                {currentStep === 3 && `${t("selectDate")} & ${t("selectTime")}`}
                {currentStep === 4 && t("confirm")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {renderStepContent()}

              <div className="flex justify-between mt-8 pt-6 border-t border-border">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentStep === 1}
                  className="gap-2 bg-transparent"
                >
                  <ChevronLeft className="h-4 w-4" />
                  {t("previous")}
                </Button>
                {currentStep < 4 ? (
                  <Button
                    onClick={handleNext}
                    disabled={!canProceed()}
                    className="gap-2"
                  >
                    {t("next")}
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button onClick={handleBookAppointment} className="gap-2">
                    {t("confirm")} Appointment
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default function Page() {
  return (
    <Providers>
      <BookAppointmentPage />
    </Providers>
  );
}
