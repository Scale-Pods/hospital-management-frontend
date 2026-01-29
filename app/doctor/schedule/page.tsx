"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Providers } from "@/components/providers";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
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
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Calendar,
  Clock,
  Plus,
  Trash2,
  Save,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";

interface TimeSlot {
  id: string;
  startTime: string;
  endTime: string;
  maxPatients: number;
}

interface DaySchedule {
  day: string;
  isAvailable: boolean;
  slots: TimeSlot[];
}

const initialSchedule: DaySchedule[] = [
  {
    day: "Monday",
    isAvailable: true,
    slots: [
      { id: "1", startTime: "09:00", endTime: "12:00", maxPatients: 15 },
      { id: "2", startTime: "14:00", endTime: "17:00", maxPatients: 12 },
    ],
  },
  {
    day: "Tuesday",
    isAvailable: true,
    slots: [
      { id: "3", startTime: "09:00", endTime: "12:00", maxPatients: 15 },
      { id: "4", startTime: "14:00", endTime: "17:00", maxPatients: 12 },
    ],
  },
  {
    day: "Wednesday",
    isAvailable: true,
    slots: [{ id: "5", startTime: "09:00", endTime: "13:00", maxPatients: 20 }],
  },
  {
    day: "Thursday",
    isAvailable: true,
    slots: [
      { id: "6", startTime: "09:00", endTime: "12:00", maxPatients: 15 },
      { id: "7", startTime: "14:00", endTime: "17:00", maxPatients: 12 },
    ],
  },
  {
    day: "Friday",
    isAvailable: true,
    slots: [{ id: "8", startTime: "09:00", endTime: "14:00", maxPatients: 18 }],
  },
  {
    day: "Saturday",
    isAvailable: false,
    slots: [],
  },
  {
    day: "Sunday",
    isAvailable: false,
    slots: [],
  },
];

function DoctorScheduleContent() {
  const [schedule, setSchedule] = useState<DaySchedule[]>(initialSchedule);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [newSlot, setNewSlot] = useState({
    startTime: "09:00",
    endTime: "12:00",
    maxPatients: 10,
  });
  const [isSaving, setIsSaving] = useState(false);

  const toggleDayAvailability = (dayIndex: number) => {
    const updated = [...schedule];
    updated[dayIndex].isAvailable = !updated[dayIndex].isAvailable;
    if (!updated[dayIndex].isAvailable) {
      updated[dayIndex].slots = [];
    }
    setSchedule(updated);
  };

  const addSlot = (dayIndex: number) => {
    const updated = [...schedule];
    const newId = Date.now().toString();
    updated[dayIndex].slots.push({
      id: newId,
      startTime: newSlot.startTime,
      endTime: newSlot.endTime,
      maxPatients: newSlot.maxPatients,
    });
    setSchedule(updated);
    setSelectedDay(null);
    setNewSlot({ startTime: "09:00", endTime: "12:00", maxPatients: 10 });
  };

  const removeSlot = (dayIndex: number, slotId: string) => {
    const updated = [...schedule];
    updated[dayIndex].slots = updated[dayIndex].slots.filter(
      (s) => s.id !== slotId
    );
    setSchedule(updated);
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert("Schedule saved successfully!");
    }, 1000);
  };

  const totalSlots = schedule.reduce((acc, day) => acc + day.slots.length, 0);
  const totalCapacity = schedule.reduce(
    (acc, day) =>
      acc + day.slots.reduce((slotAcc, slot) => slotAcc + slot.maxPatients, 0),
    0
  );
  const workingDays = schedule.filter((d) => d.isAvailable).length;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex items-center gap-4 mb-8">
            <Link href="/doctor/dashboard">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                Manage Schedule
              </h1>
              <p className="text-muted-foreground">
                Set your availability and consultation slots
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3 mb-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-primary/10">
                    <Calendar className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Working Days</p>
                    <p className="text-2xl font-bold">{workingDays}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-secondary/10">
                    <Clock className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Slots</p>
                    <p className="text-2xl font-bold">{totalSlots}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-success/10">
                    <Calendar className="h-6 w-6 text-success" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Weekly Capacity
                    </p>
                    <p className="text-2xl font-bold">{totalCapacity}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Weekly Schedule</CardTitle>
              <Button onClick={handleSave} disabled={isSaving}>
                <Save className="h-4 w-4 mr-2" />
                {isSaving ? "Saving..." : "Save Changes"}
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {schedule.map((day, dayIndex) => (
                  <div
                    key={day.day}
                    className="border rounded-lg p-4 bg-card"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center space-x-2">
                          <Switch
                            id={`day-${day.day}`}
                            checked={day.isAvailable}
                            onCheckedChange={() =>
                              toggleDayAvailability(dayIndex)
                            }
                          />
                          <Label
                            htmlFor={`day-${day.day}`}
                            className="font-semibold text-lg"
                          >
                            {day.day}
                          </Label>
                        </div>
                        <Badge
                          variant={day.isAvailable ? "default" : "secondary"}
                        >
                          {day.isAvailable ? "Available" : "Unavailable"}
                        </Badge>
                      </div>
                      {day.isAvailable && (
                        <Dialog
                          open={selectedDay === day.day}
                          onOpenChange={(open) =>
                            setSelectedDay(open ? day.day : null)
                          }
                        >
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm">
                              <Plus className="h-4 w-4 mr-2" />
                              Add Slot
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Add Time Slot - {day.day}</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4 pt-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label>Start Time</Label>
                                  <Select
                                    value={newSlot.startTime}
                                    onValueChange={(v) =>
                                      setNewSlot({ ...newSlot, startTime: v })
                                    }
                                  >
                                    <SelectTrigger>
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      {Array.from({ length: 12 }, (_, i) => {
                                        const hour = i + 8;
                                        const time = `${hour.toString().padStart(2, "0")}:00`;
                                        return (
                                          <SelectItem key={time} value={time}>
                                            {time}
                                          </SelectItem>
                                        );
                                      })}
                                    </SelectContent>
                                  </Select>
                                </div>
                                <div>
                                  <Label>End Time</Label>
                                  <Select
                                    value={newSlot.endTime}
                                    onValueChange={(v) =>
                                      setNewSlot({ ...newSlot, endTime: v })
                                    }
                                  >
                                    <SelectTrigger>
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      {Array.from({ length: 12 }, (_, i) => {
                                        const hour = i + 9;
                                        const time = `${hour.toString().padStart(2, "0")}:00`;
                                        return (
                                          <SelectItem key={time} value={time}>
                                            {time}
                                          </SelectItem>
                                        );
                                      })}
                                    </SelectContent>
                                  </Select>
                                </div>
                              </div>
                              <div>
                                <Label>Max Patients</Label>
                                <Input
                                  type="number"
                                  value={newSlot.maxPatients}
                                  onChange={(e) =>
                                    setNewSlot({
                                      ...newSlot,
                                      maxPatients: parseInt(e.target.value) || 1,
                                    })
                                  }
                                  min={1}
                                  max={50}
                                />
                              </div>
                              <Button
                                className="w-full"
                                onClick={() => addSlot(dayIndex)}
                              >
                                Add Slot
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      )}
                    </div>
                    {day.isAvailable && day.slots.length > 0 && (
                      <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
                        {day.slots.map((slot) => (
                          <div
                            key={slot.id}
                            className="flex items-center justify-between p-3 bg-muted rounded-lg"
                          >
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4 text-muted-foreground" />
                              <span className="font-medium">
                                {slot.startTime} - {slot.endTime}
                              </span>
                              <Badge variant="outline" className="ml-2">
                                {slot.maxPatients} patients
                              </Badge>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-destructive hover:text-destructive"
                              onClick={() => removeSlot(dayIndex, slot.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                    {day.isAvailable && day.slots.length === 0 && (
                      <p className="text-muted-foreground text-sm">
                        No slots added. Click "Add Slot" to create consultation
                        times.
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default function DoctorSchedulePage() {
  return (
    <Providers>
      <DoctorScheduleContent />
    </Providers>
  );
}
