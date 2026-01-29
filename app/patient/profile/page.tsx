"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Providers } from "@/components/providers";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft,
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Shield,
  Edit,
  Save,
  X,
} from "lucide-react";
import Link from "next/link";

interface ProfileData {
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  bloodGroup: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  emergencyContact: string;
  emergencyPhone: string;
  allergies: string;
  chronicConditions: string;
}

const initialProfile: ProfileData = {
  name: "Ramesh Kumar",
  email: "ramesh.kumar@email.com",
  phone: "+91 98765 43210",
  dateOfBirth: "1979-05-15",
  gender: "Male",
  bloodGroup: "B+",
  address: "123, Block A, Sector 15",
  city: "New Delhi",
  state: "Delhi",
  pincode: "110001",
  emergencyContact: "Sunita Kumar",
  emergencyPhone: "+91 98765 43211",
  allergies: "Penicillin",
  chronicConditions: "Hypertension, Type 2 Diabetes",
};

function PatientProfileContent() {
  const [profile, setProfile] = useState<ProfileData>(initialProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState<ProfileData>(initialProfile);
  const [isSaving, setIsSaving] = useState(false);

  const handleEdit = () => {
    setEditedProfile(profile);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setEditedProfile(profile);
    setIsEditing(false);
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setProfile(editedProfile);
      setIsEditing(false);
      setIsSaving(false);
    }, 1000);
  };

  const updateField = (field: keyof ProfileData, value: string) => {
    setEditedProfile((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex items-center gap-4 mb-8">
            <Link href="/patient/dashboard">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-foreground">My Profile</h1>
              <p className="text-muted-foreground">
                Manage your personal information
              </p>
            </div>
            {!isEditing ? (
              <Button onClick={handleEdit}>
                <Edit className="h-4 w-4 mr-2" />
                Edit Profile
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button variant="outline" onClick={handleCancel}>
                  <X className="h-4 w-4 mr-2" />
                  Cancel
                </Button>
                <Button onClick={handleSave} disabled={isSaving}>
                  <Save className="h-4 w-4 mr-2" />
                  {isSaving ? "Saving..." : "Save"}
                </Button>
              </div>
            )}
          </div>

          <div className="grid gap-6 md:grid-cols-3 mb-8">
            <Card className="md:col-span-1">
              <CardContent className="pt-6 text-center">
                <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <User className="h-12 w-12 text-primary" />
                </div>
                <h2 className="text-xl font-semibold">{profile.name}</h2>
                <p className="text-muted-foreground">Patient</p>
                <div className="mt-4 space-y-2">
                  <Badge variant="outline" className="w-full justify-center">
                    e-Card: HOSP-2024-001234
                  </Badge>
                  <Badge variant="secondary" className="w-full justify-center">
                    Blood Group: {profile.bloodGroup}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardContent className="pt-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-full bg-primary/10">
                      <Mail className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-medium">{profile.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-full bg-primary/10">
                      <Phone className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Phone</p>
                      <p className="font-medium">{profile.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-full bg-primary/10">
                      <Calendar className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Date of Birth
                      </p>
                      <p className="font-medium">{profile.dateOfBirth}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-full bg-primary/10">
                      <User className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Gender</p>
                      <p className="font-medium">{profile.gender}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 md:col-span-2">
                    <div className="p-2 rounded-full bg-primary/10">
                      <MapPin className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Address</p>
                      <p className="font-medium">
                        {profile.address}, {profile.city}, {profile.state} -{" "}
                        {profile.pincode}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="personal">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="personal">Personal Info</TabsTrigger>
              <TabsTrigger value="medical">Medical Info</TabsTrigger>
              <TabsTrigger value="emergency">Emergency Contact</TabsTrigger>
            </TabsList>

            <TabsContent value="personal">
              <Card>
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <Label>Full Name</Label>
                      {isEditing ? (
                        <Input
                          value={editedProfile.name}
                          onChange={(e) => updateField("name", e.target.value)}
                        />
                      ) : (
                        <p className="mt-1 p-2 bg-muted rounded">
                          {profile.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <Label>Email</Label>
                      {isEditing ? (
                        <Input
                          type="email"
                          value={editedProfile.email}
                          onChange={(e) => updateField("email", e.target.value)}
                        />
                      ) : (
                        <p className="mt-1 p-2 bg-muted rounded">
                          {profile.email}
                        </p>
                      )}
                    </div>
                    <div>
                      <Label>Phone Number</Label>
                      {isEditing ? (
                        <Input
                          value={editedProfile.phone}
                          onChange={(e) => updateField("phone", e.target.value)}
                        />
                      ) : (
                        <p className="mt-1 p-2 bg-muted rounded">
                          {profile.phone}
                        </p>
                      )}
                    </div>
                    <div>
                      <Label>Date of Birth</Label>
                      {isEditing ? (
                        <Input
                          type="date"
                          value={editedProfile.dateOfBirth}
                          onChange={(e) =>
                            updateField("dateOfBirth", e.target.value)
                          }
                        />
                      ) : (
                        <p className="mt-1 p-2 bg-muted rounded">
                          {profile.dateOfBirth}
                        </p>
                      )}
                    </div>
                    <div>
                      <Label>Gender</Label>
                      {isEditing ? (
                        <Select
                          value={editedProfile.gender}
                          onValueChange={(v) => updateField("gender", v)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Male">Male</SelectItem>
                            <SelectItem value="Female">Female</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      ) : (
                        <p className="mt-1 p-2 bg-muted rounded">
                          {profile.gender}
                        </p>
                      )}
                    </div>
                    <div>
                      <Label>Blood Group</Label>
                      {isEditing ? (
                        <Select
                          value={editedProfile.bloodGroup}
                          onValueChange={(v) => updateField("bloodGroup", v)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
                              (bg) => (
                                <SelectItem key={bg} value={bg}>
                                  {bg}
                                </SelectItem>
                              )
                            )}
                          </SelectContent>
                        </Select>
                      ) : (
                        <p className="mt-1 p-2 bg-muted rounded">
                          {profile.bloodGroup}
                        </p>
                      )}
                    </div>
                    <div className="md:col-span-2">
                      <Label>Address</Label>
                      {isEditing ? (
                        <Textarea
                          value={editedProfile.address}
                          onChange={(e) =>
                            updateField("address", e.target.value)
                          }
                        />
                      ) : (
                        <p className="mt-1 p-2 bg-muted rounded">
                          {profile.address}
                        </p>
                      )}
                    </div>
                    <div>
                      <Label>City</Label>
                      {isEditing ? (
                        <Input
                          value={editedProfile.city}
                          onChange={(e) => updateField("city", e.target.value)}
                        />
                      ) : (
                        <p className="mt-1 p-2 bg-muted rounded">
                          {profile.city}
                        </p>
                      )}
                    </div>
                    <div>
                      <Label>State</Label>
                      {isEditing ? (
                        <Input
                          value={editedProfile.state}
                          onChange={(e) => updateField("state", e.target.value)}
                        />
                      ) : (
                        <p className="mt-1 p-2 bg-muted rounded">
                          {profile.state}
                        </p>
                      )}
                    </div>
                    <div>
                      <Label>Pincode</Label>
                      {isEditing ? (
                        <Input
                          value={editedProfile.pincode}
                          onChange={(e) =>
                            updateField("pincode", e.target.value)
                          }
                        />
                      ) : (
                        <p className="mt-1 p-2 bg-muted rounded">
                          {profile.pincode}
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="medical">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    Medical Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <Label>Known Allergies</Label>
                      {isEditing ? (
                        <Textarea
                          value={editedProfile.allergies}
                          onChange={(e) =>
                            updateField("allergies", e.target.value)
                          }
                          placeholder="List any known allergies..."
                        />
                      ) : (
                        <p className="mt-1 p-3 bg-muted rounded">
                          {profile.allergies || "None specified"}
                        </p>
                      )}
                    </div>
                    <div>
                      <Label>Chronic Conditions</Label>
                      {isEditing ? (
                        <Textarea
                          value={editedProfile.chronicConditions}
                          onChange={(e) =>
                            updateField("chronicConditions", e.target.value)
                          }
                          placeholder="List any chronic conditions..."
                        />
                      ) : (
                        <p className="mt-1 p-3 bg-muted rounded">
                          {profile.chronicConditions || "None specified"}
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="emergency">
              <Card>
                <CardHeader>
                  <CardTitle>Emergency Contact</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <Label>Contact Name</Label>
                      {isEditing ? (
                        <Input
                          value={editedProfile.emergencyContact}
                          onChange={(e) =>
                            updateField("emergencyContact", e.target.value)
                          }
                        />
                      ) : (
                        <p className="mt-1 p-2 bg-muted rounded">
                          {profile.emergencyContact}
                        </p>
                      )}
                    </div>
                    <div>
                      <Label>Contact Phone</Label>
                      {isEditing ? (
                        <Input
                          value={editedProfile.emergencyPhone}
                          onChange={(e) =>
                            updateField("emergencyPhone", e.target.value)
                          }
                        />
                      ) : (
                        <p className="mt-1 p-2 bg-muted rounded">
                          {profile.emergencyPhone}
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default function PatientProfilePage() {
  return (
    <Providers>
      <PatientProfileContent />
    </Providers>
  );
}
