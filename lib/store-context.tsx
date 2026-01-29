"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type AppointmentStatus = 
  | "booked" 
  | "checked_in" 
  | "in_consultation" 
  | "prescription_issued" 
  | "dispensed" 
  | "completed"
  | "visit_closed" 
  | "cancelled";

export interface PrescriptionItem {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  // Basic info
  doctorId: string;
  doctorName: string;
  department: string;
  date: string; // YYYY-MM-DD
  time: string;
  tokenNumber: string;
  status: AppointmentStatus;
  
  // Patient details for context
  age?: number;
  gender?: string;
  ecardNumber?: string;
  mobile?: string;

  // Clinical Data
  complaint?: string;
  diagnosis?: string;
  remarks?: string;
  vitals?: {
    bp?: string;
    temperature?: string;
    weight?: string;
    pulse?: string;
  };
  
  // Orders
  prescriptions?: PrescriptionItem[];
  labTests?: string[];
}

// Patient Interface
export interface Patient {
  id: string;
  name: string;
  email: string;
  mobile: string;
  gender: string;
  dob: string;
  ecardNumber: string;
}

interface StoreContextType {
  appointments: Appointment[];
  patients: Patient[];
  addAppointment: (apt: Omit<Appointment, "id" | "status">) => void;
  updateAppointment: (id: string, updates: Partial<Appointment>) => void;
  registerPatient: (patient: Omit<Patient, "id" | "ecardNumber">) => void;
  getAppointmentsByPatient: (patientId: string) => Appointment[];
  getAppointmentsByDoctor: (doctorId: string) => Appointment[];
  getAppointmentsByStatus: (status: AppointmentStatus | AppointmentStatus[]) => Appointment[];
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

// Initial Mock Data Seeding
const initialAppointments: Appointment[] = [
  {
    id: "APT001",
    patientId: "P001",
    patientName: "Rajesh Kumar",
    age: 45,
    gender: "Male",
    ecardNumber: "ECARD-2024-001234",
    mobile: "9876543210",
    doctorId: "DOC001",
    doctorName: "Dr. Sharma",
    department: "General Medicine",
    date: new Date().toISOString().split('T')[0],
    time: "10:00 AM",
    tokenNumber: "A-15",
    status: "checked_in", // Waiting for doctor
    complaint: "Fever and body ache",
  },
  {
    id: "APT002",
    patientId: "P002",
    patientName: "Priya Sharma",
    age: 32,
    gender: "Female",
    ecardNumber: "ECARD-2024-001456",
    mobile: "9876543211",
    doctorId: "DOC001",
    doctorName: "Dr. Sharma",
    department: "General Medicine",
    date: new Date().toISOString().split('T')[0],
    time: "10:30 AM",
    tokenNumber: "A-16",
    status: "booked", // hasn't arrived yet
    complaint: "Cough and cold",
  },
   {
    id: "APT003",
    patientId: "P006",
    patientName: "Kavita Joshi",
    age: 28,
    gender: "Female",
    ecardNumber: "ECARD-2024-009988",
    mobile: "9876543215",
    doctorId: "DOC001",
    doctorName: "Dr. Sharma",
    department: "General Medicine",
    date: new Date().toISOString().split('T')[0],
    time: "09:00 AM",
    tokenNumber: "A-13",
    status: "completed",
    complaint: "Headache",
    diagnosis: "Tension Headache",
    remarks: "Prescribed painkillers and rest",
  }
];

const initialPatients: Patient[] = [
  {
      id: "P001",
      name: "Rajesh Kumar",
      email: "patient@demo.com",
      mobile: "9876543210",
      gender: "Male",
      dob: "1980-01-01",
      ecardNumber: "ECARD-2024-001234",
  }
];

export function StoreProvider({ children }: { children: ReactNode }) {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load from local storage on mount
  useEffect(() => {
    const storedApts = localStorage.getItem("hms_appointments");
    const storedPatients = localStorage.getItem("hms_patients");
    
    if (storedApts) {
      setAppointments(JSON.parse(storedApts));
    } else {
      setAppointments(initialAppointments);
    }

    if (storedPatients) {
      setPatients(JSON.parse(storedPatients));
    } else {
        setPatients(initialPatients);
    }

    setIsInitialized(true);
  }, []);

  // Save to local storage whenever changed
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem("hms_appointments", JSON.stringify(appointments));
      localStorage.setItem("hms_patients", JSON.stringify(patients));
    }
  }, [appointments, patients, isInitialized]);

  const addAppointment = (aptData: Omit<Appointment, "id" | "status">) => {
    const newApt: Appointment = {
      ...aptData,
      id: `APT${Date.now()}`,
      status: "booked",
    };
    setAppointments((prev) => [...prev, newApt]);
  };

  const registerPatient = (patientData: Omit<Patient, "id" | "ecardNumber">) => {
    const newPatient: Patient = {
        ...patientData,
        id: `P${Date.now()}`,
        ecardNumber: `ECARD-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`
    };
    setPatients(prev => [...prev, newPatient]);
  };

  const updateAppointment = (id: string, updates: Partial<Appointment>) => {
    setAppointments((prev) =>
      prev.map((apt) => (apt.id === id ? { ...apt, ...updates } : apt))
    );
  };

  const getAppointmentsByPatient = (patientId: string) => {
    return appointments.filter((apt) => apt.patientId === patientId);
  };

  const getAppointmentsByDoctor = (doctorId: string) => {
    return appointments.filter((apt) => apt.doctorId === doctorId);
  };

  const getAppointmentsByStatus = (status: AppointmentStatus | AppointmentStatus[]) => {
    const statuses = Array.isArray(status) ? status : [status];
    return appointments.filter((apt) => statuses.includes(apt.status));
  };

  return (
    <StoreContext.Provider
      value={{
        appointments,
        patients,
        addAppointment,
        updateAppointment,
        registerPatient,
        getAppointmentsByPatient,
        getAppointmentsByDoctor,
        getAppointmentsByStatus,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (context === undefined) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return context;
}
