"use client";

import React from "react";

import { useState, useEffect, useRef } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import {
  User,
  Calendar,
  Clock,
  FileText,
  Pill,
  Plus,
  Trash2,
  CheckCircle,
  ArrowLeft,
  CreditCard,
  AlertCircle,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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

// Mock patient data
// Mock history data (keep for demo visualization if needed, or remove)
const demomockHistory = [
      {
        date: "2025-12-15",
        doctor: "Dr. Anita Gupta",
        diagnosis: "Viral Fever",
        prescription: "Paracetamol 500mg, Rest advised",
      },
      {
        date: "2025-10-20",
        doctor: "Dr. Rahul Mehta",
        diagnosis: "Hypertension Follow-up",
        prescription: "Amlodipine 5mg continued",
      },
    ];

const medicineList = [
  "Paracetamol 500mg",
  "Paracetamol 650mg",
  "Amoxicillin 500mg",
  "Azithromycin 500mg",
  "Ibuprofen 400mg",
  "Cetirizine 10mg",
  "Omeprazole 20mg",
  "Pantoprazole 40mg",
  "Metformin 500mg",
  "Amlodipine 5mg",
  "Losartan 50mg",
  "Atorvastatin 10mg",
  "Aspirin 75mg",
  "Vitamin B Complex",
  "Vitamin D3 60000 IU",
  "Calcium + D3",
  "Montelukast 10mg",
  "Salbutamol Inhaler",
  "Cough Syrup",
  "ORS Sachets",
];

const dosageOptions = ["1-0-0", "0-1-0", "0-0-1", "1-1-0", "1-0-1", "0-1-1", "1-1-1", "SOS"];
const durationOptions = ["3 days", "5 days", "7 days", "10 days", "14 days", "1 month", "As needed"];

interface Medication {
  id: string;
  name: string;
  dosage: string;
  duration: string;
  instructions: string;
}

function ConsultationPage() {
  const router = useRouter();
  const params = useParams();
  const appointmentId = params.id as string;
  const { t } = useLanguage();
  const { user, isAuthenticated } = useAuth();
  const { appointments, updateAppointment } = useStore();

  const currentAppointment = appointments.find(a => a.id === appointmentId);
  const [patient, setPatient] = useState<any>(null);

  useEffect(() => {
    if (currentAppointment) {
      setPatient({
        ...currentAppointment,
        name: currentAppointment.patientName,
        history: demomockHistory, // Demo history
        bloodGroup: "O+", // Demo
        allergies: "None", // Demo
        appointmentTime: currentAppointment.time,
        appointmentDate: currentAppointment.date,
      });
    }
  }, [currentAppointment]);

  const [consultationNotes, setConsultationNotes] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [medications, setMedications] = useState<Medication[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [prescriptionId, setPrescriptionId] = useState("");

  // Writing pad toggle and state for Prescription
  const [useWritingPad, setUseWritingPad] = useState(false);
  const [prescriptionText, setPrescriptionText] = useState("");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [lastPos, setLastPos] = useState({ x: 0, y: 0 });

  // Writing pad toggle and state for Consultation Notes
  const [useNotesWritingPad, setUseNotesWritingPad] = useState(false);
  const notesCanvasRef = useRef<HTMLCanvasElement>(null);
  const [isNotesDrawing, setIsNotesDrawing] = useState(false);
  const [notesLastPos, setNotesLastPos] = useState({ x: 0, y: 0 });

  // New medication form state
  const [newMed, setNewMed] = useState({
    name: "",
    dosage: "",
    duration: "",
    instructions: "",
  });

  // Canvas drawing functions
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    let clientX: number, clientY: number;
    
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }
    
    setIsDrawing(true);
    setLastPos({
      x: clientX - rect.left,
      y: clientY - rect.top,
    });
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const rect = canvas.getBoundingClientRect();
    let clientX: number, clientY: number;
    
    if ('touches' in e) {
      e.preventDefault();
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }
    
    const currentX = clientX - rect.left;
    const currentY = clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(lastPos.x, lastPos.y);
    ctx.lineTo(currentX, currentY);
    ctx.strokeStyle = '#1a365d';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();

    setLastPos({ x: currentX, y: currentY });
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    ctx.fillStyle = '#fffef5';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    // Redraw lines
    drawPadLines();
  };

  const drawPadLines = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;
    
    // Draw horizontal lines
    for (let y = 30; y < canvas.height; y += 28) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }
  };

  // Notes canvas drawing functions
  const startNotesDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = notesCanvasRef.current;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    let clientX: number, clientY: number;
    
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }
    
    setIsNotesDrawing(true);
    setNotesLastPos({
      x: clientX - rect.left,
      y: clientY - rect.top,
    });
  };

  const drawNotes = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isNotesDrawing) return;
    const canvas = notesCanvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const rect = canvas.getBoundingClientRect();
    let clientX: number, clientY: number;
    
    if ('touches' in e) {
      e.preventDefault();
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }
    
    const currentX = clientX - rect.left;
    const currentY = clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(notesLastPos.x, notesLastPos.y);
    ctx.lineTo(currentX, currentY);
    ctx.strokeStyle = '#1a365d';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();

    setNotesLastPos({ x: currentX, y: currentY });
  };

  const stopNotesDrawing = () => {
    setIsNotesDrawing(false);
  };

  const clearNotesCanvas = () => {
    const canvas = notesCanvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    ctx.fillStyle = '#fffef5';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    drawNotesPadLines();
  };

  const drawNotesPadLines = () => {
    const canvas = notesCanvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;
    
    for (let y = 30; y < canvas.height; y += 28) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }
  };

  // Initialize canvas when switching to writing pad
  useEffect(() => {
    if (useWritingPad && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Set canvas size
        canvas.width = canvas.offsetWidth;
        canvas.height = 300;
        // Fill background
        ctx.fillStyle = '#fffef5';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        // Draw lines
        drawPadLines();
      }
    }
  }, [useWritingPad]);

  // Initialize notes canvas when switching to writing pad
  useEffect(() => {
    if (useNotesWritingPad && notesCanvasRef.current) {
      const canvas = notesCanvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        canvas.width = canvas.offsetWidth;
        canvas.height = 200;
        ctx.fillStyle = '#fffef5';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        drawNotesPadLines();
      }
    }
  }, [useNotesWritingPad]);

  // Demo mode: no authentication check needed

  if (!patient) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          <p className="text-muted-foreground">Loading patient details...</p>
        </div>
      </div>
    );
  }

  const addMedication = () => {
    if (newMed.name && newMed.dosage && newMed.duration) {
      setMedications([
        ...medications,
        {
          id: Date.now().toString(),
          ...newMed,
        },
      ]);
      setNewMed({ name: "", dosage: "", duration: "", instructions: "" });
    }
  };

  const removeMedication = (id: string) => {
    setMedications(medications.filter((m) => m.id !== id));
  };

  const handleSubmit = () => {
    const finalStatus = medications.length > 0 ? "prescription_issued" : "visit_closed";
    
    updateAppointment(appointmentId, {
      status: finalStatus,
      diagnosis: diagnosis,
      remarks: consultationNotes,
      prescriptions: medications.map(m => ({...m, frequency: m.instructions})) // Map to store format
    });

    const presId = `PRX-${Date.now().toString().slice(-6)}`;
    setPrescriptionId(presId);
    setShowSuccess(true);
    
    // Slight delay to show success modal then redirect
    setTimeout(() => {
        router.push("/doctor/dashboard");
    }, 2000);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-background py-8">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <Link href="/doctor/dashboard">
            <Button variant="ghost" className="mb-6 gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>
          </Link>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Patient Info Sidebar */}
            <div className="space-y-6">
              {/* Patient Details Card */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <User className="h-5 w-5 text-primary" />
                    {t("patientInfo")}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center font-semibold text-primary text-lg">
                      {patient.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{patient.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {patient.age} yrs, {patient.gender}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2">
                      <CreditCard className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">e-Card:</span>
                      <span className="font-mono text-foreground">{patient.ecardNumber}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Date:</span>
                      <span className="text-foreground">{patient.appointmentDate}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Time:</span>
                      <span className="text-foreground">{patient.appointmentTime}</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-border space-y-2">
                    <div>
                      <p className="text-xs text-muted-foreground">Blood Group</p>
                      <Badge variant="secondary">{patient.bloodGroup}</Badge>
                    </div>
                    {patient.allergies !== "None" && (
                      <div>
                        <p className="text-xs text-muted-foreground">Allergies</p>
                        <Badge variant="destructive" className="bg-destructive/10 text-destructive border-0">
                          {patient.allergies}
                        </Badge>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Chief Complaint */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-warning" />
                    Chief Complaint
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-foreground bg-warning/10 p-3 rounded-lg">
                    {patient.complaint}
                  </p>
                </CardContent>
              </Card>

              {/* Patient History */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <FileText className="h-5 w-5 text-secondary" />
                    Patient History
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {patient.history.length > 0 ? (
                    <div className="space-y-3">
                      {patient.history.map((record: any, index: number) => (
                        <div
                          key={index}
                          className="p-3 bg-muted rounded-lg text-sm"
                        >
                          <div className="flex justify-between items-start mb-2">
                            <p className="font-medium text-foreground">{record.diagnosis}</p>
                            <p className="text-xs text-muted-foreground">
                              {record.date}
                            </p>
                          </div>
                          <p className="text-xs text-muted-foreground mb-1">
                            {record.doctor}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Rx: {record.prescription}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground text-center py-4">
                      No previous records
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Consultation Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Consultation Notes */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <FileText className="h-5 w-5 text-primary" />
                      {t("consultationNotes")}
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      <Label htmlFor="notes-writing-pad-toggle" className="text-sm text-muted-foreground cursor-pointer">
                        Switch to Writing Pad
                      </Label>
                      <Switch
                        id="notes-writing-pad-toggle"
                        checked={useNotesWritingPad}
                        onCheckedChange={setUseNotesWritingPad}
                      />
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="notes">Clinical Notes</Label>
                    {!useNotesWritingPad ? (
                      <Textarea
                        id="notes"
                        placeholder="Enter examination findings, symptoms, observations..."
                        value={consultationNotes}
                        onChange={(e) => setConsultationNotes(e.target.value)}
                        rows={4}
                      />
                    ) : (
                      <div className="space-y-3">
                        <p className="text-sm text-muted-foreground">
                          Use the writing pad below to write clinical notes by hand.
                        </p>
                        <div className="relative">
                          <canvas
                            ref={notesCanvasRef}
                            onMouseDown={startNotesDrawing}
                            onMouseUp={stopNotesDrawing}
                            onMouseMove={drawNotes}
                            onMouseLeave={stopNotesDrawing}
                            onTouchStart={startNotesDrawing}
                            onTouchEnd={stopNotesDrawing}
                            onTouchMove={drawNotes}
                            className="w-full border-2 border-border rounded-lg cursor-crosshair touch-none"
                            style={{ minHeight: "200px" }}
                          />
                        </div>
                        <div className="flex justify-end">
                          <Button 
                            variant="outline" 
                            onClick={clearNotesCanvas} 
                            size="sm"
                            className="gap-2 bg-transparent"
                          >
                            <RotateCcw className="h-4 w-4" />
                            Clear
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="diagnosis">Diagnosis</Label>
                    <Input
                      id="diagnosis"
                      placeholder="Enter diagnosis"
                      value={diagnosis}
                      onChange={(e) => setDiagnosis(e.target.value)}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Prescription */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Pill className="h-5 w-5 text-secondary" />
                      {t("prescribeMedication")}
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      <Label htmlFor="writing-pad-toggle" className="text-sm text-muted-foreground cursor-pointer">
                        Switch to Writing Pad
                      </Label>
                      <Switch
                        id="writing-pad-toggle"
                        checked={useWritingPad}
                        onCheckedChange={setUseWritingPad}
                      />
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {!useWritingPad ? (
                    <div>
                      {/* Add Medication Form */}
                      <div className="p-4 border border-border rounded-lg space-y-4">
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>{t("medication")}</Label>
                            <Select
                              value={newMed.name}
                              onValueChange={(v) =>
                                setNewMed({ ...newMed, name: v })
                              }
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select medicine" />
                              </SelectTrigger>
                              <SelectContent>
                                {medicineList.map((med) => (
                                  <SelectItem key={med} value={med}>
                                    {med}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label>{t("dosage")}</Label>
                            <Select
                              value={newMed.dosage}
                              onValueChange={(v) =>
                                setNewMed({ ...newMed, dosage: v })
                              }
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select dosage" />
                              </SelectTrigger>
                              <SelectContent>
                                {dosageOptions.map((opt) => (
                                  <SelectItem key={opt} value={opt}>
                                    {opt}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>{t("duration")}</Label>
                            <Select
                              value={newMed.duration}
                              onValueChange={(v) =>
                                setNewMed({ ...newMed, duration: v })
                              }
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select duration" />
                              </SelectTrigger>
                              <SelectContent>
                                {durationOptions.map((opt) => (
                                  <SelectItem key={opt} value={opt}>
                                    {opt}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label>{t("instructions")}</Label>
                            <Input
                              placeholder="e.g., After food"
                              value={newMed.instructions}
                              onChange={(e) =>
                                setNewMed({ ...newMed, instructions: e.target.value })
                              }
                            />
                          </div>
                        </div>
                        <Button
                          type="button"
                          variant="outline"
                          className="gap-2 bg-transparent"
                          onClick={addMedication}
                          disabled={!newMed.name || !newMed.dosage || !newMed.duration}
                        >
                          <Plus className="h-4 w-4" />
                          Add Medication
                        </Button>
                      </div>

                      {/* Medication List */}
                      {medications.length > 0 && (
                        <div className="space-y-3">
                          <h4 className="font-medium text-sm text-foreground">
                            Prescribed Medications ({medications.length})
                          </h4>
                          {medications.map((med, index) => (
                            <div
                              key={med.id}
                              className="flex items-center justify-between p-3 bg-muted rounded-lg"
                            >
                              <div className="flex items-center gap-3">
                                <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium text-primary">
                                  {index + 1}
                                </span>
                                <div>
                                  <p className="font-medium text-sm text-foreground">
                                    {med.name}
                                  </p>
                                  <p className="text-xs text-muted-foreground">
                                    {med.dosage} | {med.duration}
                                    {med.instructions && ` | ${med.instructions}`}
                                  </p>
                                </div>
                              </div>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-destructive hover:text-destructive"
                                onClick={() => removeMedication(med.id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Writing Pad Description */}
                      <p className="text-sm text-muted-foreground">
                        Use the writing pad below to write your prescription by hand. Draw with mouse or touch.
                      </p>
                      
                      {/* Writing Pad Canvas */}
                      <div className="relative">
                        <canvas
                          ref={canvasRef}
                          onMouseDown={startDrawing}
                          onMouseUp={stopDrawing}
                          onMouseMove={draw}
                          onMouseLeave={stopDrawing}
                          onTouchStart={startDrawing}
                          onTouchEnd={stopDrawing}
                          onTouchMove={draw}
                          className="w-full border-2 border-border rounded-lg cursor-crosshair touch-none"
                          style={{ minHeight: "300px" }}
                        />
                      </div>
                      
                      {/* Clear Button */}
                      <div className="flex justify-end">
                        <Button 
                          variant="outline" 
                          onClick={clearCanvas} 
                          className="gap-2 bg-transparent"
                        >
                          <RotateCcw className="h-4 w-4" />
                          Clear Writing Pad
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Submit Button */}
              <div className="flex gap-4 justify-end">
                <Link href="/doctor/dashboard">
                  <Button variant="outline">{t("cancel")}</Button>
                </Link>
                <Button
                  onClick={handleSubmit}
                  disabled={!diagnosis}
                  className="gap-2"
                >
                  <CheckCircle className="h-4 w-4" />
                  Complete Consultation
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />

      {/* Success Modal */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center">
              Consultation Completed
            </DialogTitle>
          </DialogHeader>
          <div className="text-center py-4">
            <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-success" />
            </div>
            <p className="text-muted-foreground mb-4">
              Prescription has been sent to the pharmacy.
            </p>
            <div className="bg-muted p-4 rounded-lg mb-4">
              <p className="text-sm text-muted-foreground">Prescription ID</p>
              <p className="font-mono font-bold text-primary">{prescriptionId}</p>
            </div>
            <Link href="/doctor/dashboard">
              <Button className="w-full">Back to Dashboard</Button>
            </Link>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function Page() {
  return (
    <Providers>
      <ConsultationPage />
    </Providers>
  );
}
