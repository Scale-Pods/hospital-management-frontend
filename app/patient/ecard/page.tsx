"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Building2,
  User,
  Calendar,
  Phone,
  CreditCard,
  Check,
  ChevronLeft,
  ChevronRight,
  QrCode,
  Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Providers } from "@/components/providers";
import { useLanguage } from "@/lib/language-context";
import { cn } from "@/lib/utils";

const steps = [
  { id: 1, title: "Personal Info", icon: User },
  { id: 2, title: "Contact Details", icon: Phone },
  { id: 3, title: "ID Verification", icon: CreditCard },
  { id: 4, title: "Confirmation", icon: Check },
];

interface ECardData {
  name: string;
  dob: string;
  gender: string;
  bloodGroup: string;
  mobile: string;
  email: string;
  address: string;
  city: string;
  pincode: string;
  idType: string;
  idNumber: string;
  emergencyName: string;
  emergencyMobile: string;
}

function ECardPage() {
  const { t } = useLanguage();
  const [currentStep, setCurrentStep] = useState(1);
  const [isGenerated, setIsGenerated] = useState(false);
  const [ecardNumber, setEcardNumber] = useState("");
  const [formData, setFormData] = useState<ECardData>({
    name: "",
    dob: "",
    gender: "",
    bloodGroup: "",
    mobile: "",
    email: "",
    address: "",
    city: "",
    pincode: "",
    idType: "",
    idNumber: "",
    emergencyName: "",
    emergencyMobile: "",
  });

  const updateField = (field: keyof ECardData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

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

  const handleSubmit = () => {
    // Generate e-Card number
    const generatedNumber = `ECARD-2026-${Math.random().toString().slice(2, 8)}`;
    setEcardNumber(generatedNumber);
    setIsGenerated(true);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">{t("name")} *</Label>
              <Input
                id="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={(e) => updateField("name", e.target.value)}
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="dob">{t("dob")} *</Label>
                <Input
                  id="dob"
                  type="date"
                  value={formData.dob}
                  onChange={(e) => updateField("dob", e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gender">{t("gender")} *</Label>
                <Select
                  value={formData.gender}
                  onValueChange={(v) => updateField("gender", v)}
                >
                  <SelectTrigger id="gender">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="bloodGroup">Blood Group</Label>
              <Select
                value={formData.bloodGroup}
                onValueChange={(v) => updateField("bloodGroup", v)}
              >
                <SelectTrigger id="bloodGroup">
                  <SelectValue placeholder="Select blood group" />
                </SelectTrigger>
                <SelectContent>
                  {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map((bg) => (
                    <SelectItem key={bg} value={bg}>
                      {bg}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="mobile">{t("mobile")} *</Label>
                <Input
                  id="mobile"
                  type="tel"
                  placeholder="10-digit number"
                  value={formData.mobile}
                  onChange={(e) =>
                    updateField(
                      "mobile",
                      e.target.value.replace(/\D/g, "").slice(0, 10)
                    )
                  }
                  maxLength={10}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">{t("email")}</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={(e) => updateField("email", e.target.value)}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">{t("address")} *</Label>
              <Textarea
                id="address"
                placeholder="Enter your full address"
                value={formData.address}
                onChange={(e) => updateField("address", e.target.value)}
                rows={2}
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="city">City *</Label>
                <Input
                  id="city"
                  placeholder="Enter city"
                  value={formData.city}
                  onChange={(e) => updateField("city", e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pincode">PIN Code *</Label>
                <Input
                  id="pincode"
                  placeholder="6-digit PIN"
                  value={formData.pincode}
                  onChange={(e) =>
                    updateField(
                      "pincode",
                      e.target.value.replace(/\D/g, "").slice(0, 6)
                    )
                  }
                  maxLength={6}
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="emergencyName">Emergency Contact Name</Label>
                <Input
                  id="emergencyName"
                  placeholder="Contact person name"
                  value={formData.emergencyName}
                  onChange={(e) => updateField("emergencyName", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="emergencyMobile">Emergency Contact Number</Label>
                <Input
                  id="emergencyMobile"
                  type="tel"
                  placeholder="10-digit number"
                  value={formData.emergencyMobile}
                  onChange={(e) =>
                    updateField(
                      "emergencyMobile",
                      e.target.value.replace(/\D/g, "").slice(0, 10)
                    )
                  }
                  maxLength={10}
                />
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="idType">ID Type *</Label>
              <Select
                value={formData.idType}
                onValueChange={(v) => updateField("idType", v)}
              >
                <SelectTrigger id="idType">
                  <SelectValue placeholder="Select ID type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="aadhaar">Aadhaar Card</SelectItem>
                  <SelectItem value="pan">PAN Card</SelectItem>
                  <SelectItem value="voter">Voter ID</SelectItem>
                  <SelectItem value="driving">Driving License</SelectItem>
                  <SelectItem value="passport">Passport</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="idNumber">ID Number *</Label>
              <Input
                id="idNumber"
                placeholder={
                  formData.idType === "aadhaar"
                    ? "12-digit Aadhaar number"
                    : "Enter ID number"
                }
                value={formData.idNumber}
                onChange={(e) => updateField("idNumber", e.target.value)}
                required
              />
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground">
                Your ID details are securely stored and used only for
                verification purposes. We follow all data protection guidelines
                as per government norms.
              </p>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="font-semibold text-lg text-foreground mb-2">
                Review Your Information
              </h3>
              <p className="text-sm text-muted-foreground">
                Please verify all details before generating your e-Card
              </p>
            </div>
            <div className="space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
                <div>
                  <p className="text-muted-foreground">Name</p>
                  <p className="font-medium text-foreground">{formData.name || "-"}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Date of Birth</p>
                  <p className="font-medium text-foreground">{formData.dob || "-"}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Gender</p>
                  <p className="font-medium text-foreground capitalize">{formData.gender || "-"}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Blood Group</p>
                  <p className="font-medium text-foreground">{formData.bloodGroup || "-"}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
                <div>
                  <p className="text-muted-foreground">Mobile</p>
                  <p className="font-medium text-foreground">{formData.mobile || "-"}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Email</p>
                  <p className="font-medium text-foreground">{formData.email || "-"}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-muted-foreground">Address</p>
                  <p className="font-medium text-foreground">
                    {formData.address}
                    {formData.city && `, ${formData.city}`}
                    {formData.pincode && ` - ${formData.pincode}`}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
                <div>
                  <p className="text-muted-foreground">ID Type</p>
                  <p className="font-medium text-foreground capitalize">{formData.idType || "-"}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">ID Number</p>
                  <p className="font-medium text-foreground">{formData.idNumber || "-"}</p>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  if (isGenerated) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 bg-background py-8">
          <div className="container mx-auto px-4 max-w-2xl">
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
                <Check className="h-8 w-8 text-success" />
              </div>
              <h1 className="text-2xl font-bold text-foreground mb-2">
                e-Card Generated Successfully!
              </h1>
              <p className="text-muted-foreground">
                Your digital health card is ready. Save or print it for future use.
              </p>
            </div>

            {/* e-Card Display */}
            <Card className="mb-6 overflow-hidden">
              <div className="bg-primary p-4 text-primary-foreground">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-primary-foreground/20 rounded-lg p-2">
                      <Building2 className="h-6 w-6" />
                    </div>
                    <div>
                      <h2 className="font-bold">{t("hospitalName")}</h2>
                      <p className="text-xs text-primary-foreground/80">
                        Digital Health Card
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-primary-foreground/80">e-Card No.</p>
                    <p className="font-mono font-bold">{ecardNumber}</p>
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex gap-6">
                  <div className="flex-1 space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground text-xs">Patient Name</p>
                        <p className="font-semibold text-foreground">{formData.name}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground text-xs">Date of Birth</p>
                        <p className="font-semibold text-foreground">{formData.dob}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground text-xs">Gender</p>
                        <p className="font-semibold text-foreground capitalize">{formData.gender}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground text-xs">Blood Group</p>
                        <p className="font-semibold text-foreground">{formData.bloodGroup || "N/A"}</p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-muted-foreground text-xs">Mobile</p>
                        <p className="font-semibold text-foreground">{formData.mobile}</p>
                      </div>
                    </div>
                  </div>
                  <div className="w-28 h-28 bg-muted rounded-lg flex items-center justify-center">
                    <QrCode className="h-20 w-20 text-foreground" />
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-xs text-muted-foreground text-center">
                    Valid for use at all Government Hospitals | Emergency: 102 |
                    Helpline: 1800-XXX-XXXX
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-4 justify-center">
              <Button variant="outline" className="gap-2 bg-transparent">
                <Download className="h-4 w-4" />
                Download PDF
              </Button>
              <Link href="/patient/dashboard">
                <Button className="gap-2">Go to Dashboard</Button>
              </Link>
            </div>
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
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-foreground mb-2">
              {t("generateEcard")}
            </h1>
            <p className="text-muted-foreground">
              Register to get your digital health card for seamless access to
              hospital services
            </p>
          </div>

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
                        "hidden sm:block w-16 lg:w-24 h-0.5 mx-2",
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
                    "text-xs text-center w-20",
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
                {steps[currentStep - 1].title}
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
                  <Button onClick={handleNext} className="gap-2">
                    {t("next")}
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button onClick={handleSubmit} className="gap-2">
                    {t("generateEcard")}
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
      <ECardPage />
    </Providers>
  );
}
