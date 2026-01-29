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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  ArrowLeft,
  Package,
  Plus,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Loading from "./loading"; // Import the Loading component

interface Medicine {
  id: string;
  name: string;
  genericName: string;
  category: string;
  stock: number;
  minStock: number;
  unit: string;
  expiryDate: string;
  batchNumber: string;
  manufacturer: string;
  price: number;
}

const mockMedicines: Medicine[] = [
  {
    id: "1",
    name: "Paracetamol 500mg",
    genericName: "Acetaminophen",
    category: "Analgesics",
    stock: 500,
    minStock: 100,
    unit: "Tablets",
    expiryDate: "2025-06-15",
    batchNumber: "BTH-2024-001",
    manufacturer: "Sun Pharma",
    price: 2.5,
  },
  {
    id: "2",
    name: "Amoxicillin 250mg",
    genericName: "Amoxicillin",
    category: "Antibiotics",
    stock: 45,
    minStock: 50,
    unit: "Capsules",
    expiryDate: "2024-12-20",
    batchNumber: "BTH-2024-002",
    manufacturer: "Cipla",
    price: 8.0,
  },
  {
    id: "3",
    name: "Metformin 500mg",
    genericName: "Metformin HCl",
    category: "Antidiabetics",
    stock: 200,
    minStock: 80,
    unit: "Tablets",
    expiryDate: "2025-09-10",
    batchNumber: "BTH-2024-003",
    manufacturer: "Dr. Reddy's",
    price: 4.0,
  },
  {
    id: "4",
    name: "Amlodipine 5mg",
    genericName: "Amlodipine Besylate",
    category: "Antihypertensives",
    stock: 30,
    minStock: 60,
    unit: "Tablets",
    expiryDate: "2025-03-25",
    batchNumber: "BTH-2024-004",
    manufacturer: "Lupin",
    price: 5.5,
  },
  {
    id: "5",
    name: "Omeprazole 20mg",
    genericName: "Omeprazole",
    category: "Antacids",
    stock: 150,
    minStock: 50,
    unit: "Capsules",
    expiryDate: "2025-01-30",
    batchNumber: "BTH-2024-005",
    manufacturer: "Zydus",
    price: 6.0,
  },
  {
    id: "6",
    name: "Cetirizine 10mg",
    genericName: "Cetirizine HCl",
    category: "Antihistamines",
    stock: 300,
    minStock: 100,
    unit: "Tablets",
    expiryDate: "2025-08-15",
    batchNumber: "BTH-2024-006",
    manufacturer: "Mankind",
    price: 3.0,
  },
];

function PharmacistInventoryContent() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [stockFilter, setStockFilter] = useState("all");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const categories = [...new Set(mockMedicines.map((m) => m.category))];

  const filteredMedicines = mockMedicines.filter((medicine) => {
    const matchesSearch =
      medicine.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      medicine.genericName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      medicine.batchNumber.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      categoryFilter === "all" || medicine.category === categoryFilter;
    const matchesStock =
      stockFilter === "all" ||
      (stockFilter === "low" && medicine.stock < medicine.minStock) ||
      (stockFilter === "normal" && medicine.stock >= medicine.minStock);

    return matchesSearch && matchesCategory && matchesStock;
  });

  const lowStockCount = mockMedicines.filter(
    (m) => m.stock < m.minStock
  ).length;
  const totalItems = mockMedicines.reduce((acc, m) => acc + m.stock, 0);
  const totalValue = mockMedicines.reduce(
    (acc, m) => acc + m.stock * m.price,
    0
  );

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
                Inventory Management
              </h1>
              <p className="text-muted-foreground">
                Track and manage medicine stock levels
              </p>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Medicine
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Medicine</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Medicine Name</Label>
                      <Input placeholder="e.g., Paracetamol 500mg" />
                    </div>
                    <div>
                      <Label>Generic Name</Label>
                      <Input placeholder="e.g., Acetaminophen" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Category</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((cat) => (
                            <SelectItem key={cat} value={cat}>
                              {cat}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Manufacturer</Label>
                      <Input placeholder="e.g., Sun Pharma" />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label>Stock Quantity</Label>
                      <Input type="number" placeholder="0" />
                    </div>
                    <div>
                      <Label>Min Stock Level</Label>
                      <Input type="number" placeholder="0" />
                    </div>
                    <div>
                      <Label>Unit Price</Label>
                      <Input type="number" step="0.01" placeholder="0.00" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Batch Number</Label>
                      <Input placeholder="e.g., BTH-2024-001" />
                    </div>
                    <div>
                      <Label>Expiry Date</Label>
                      <Input type="date" />
                    </div>
                  </div>
                  <Button
                    className="w-full"
                    onClick={() => setIsAddDialogOpen(false)}
                  >
                    Add Medicine
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid gap-6 md:grid-cols-4 mb-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-primary/10">
                    <Package className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Total Medicines
                    </p>
                    <p className="text-2xl font-bold">{mockMedicines.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-secondary/10">
                    <TrendingUp className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Items</p>
                    <p className="text-2xl font-bold">
                      {totalItems.toLocaleString()}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-warning/10">
                    <AlertTriangle className="h-6 w-6 text-warning" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Low Stock</p>
                    <p className="text-2xl font-bold text-warning">
                      {lowStockCount}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-success/10">
                    <TrendingDown className="h-6 w-6 text-success" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Value</p>
                    <p className="text-2xl font-bold">
                      Rs. {totalValue.toLocaleString()}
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
                    placeholder="Search by name, generic name, or batch..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={stockFilter} onValueChange={setStockFilter}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Stock Level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Stock</SelectItem>
                    <SelectItem value="low">Low Stock</SelectItem>
                    <SelectItem value="normal">Normal Stock</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>
                Medicine Inventory ({filteredMedicines.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Medicine</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Stock</TableHead>
                      <TableHead>Batch</TableHead>
                      <TableHead>Expiry</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredMedicines.map((medicine) => (
                      <TableRow key={medicine.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{medicine.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {medicine.genericName}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{medicine.category}</Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span
                              className={
                                medicine.stock < medicine.minStock
                                  ? "text-destructive font-medium"
                                  : ""
                              }
                            >
                              {medicine.stock} {medicine.unit}
                            </span>
                            {medicine.stock < medicine.minStock && (
                              <AlertTriangle className="h-4 w-4 text-destructive" />
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground">
                            Min: {medicine.minStock}
                          </p>
                        </TableCell>
                        <TableCell>
                          <code className="text-sm">
                            {medicine.batchNumber}
                          </code>
                        </TableCell>
                        <TableCell>{medicine.expiryDate}</TableCell>
                        <TableCell>Rs. {medicine.price.toFixed(2)}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              Update
                            </Button>
                            <Button variant="outline" size="sm">
                              Restock
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              {filteredMedicines.length === 0 && (
                <div className="text-center py-8">
                  <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No medicines found</p>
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

export default function PharmacistInventoryPage() {
  return (
    <Providers>
      <Suspense fallback={<Loading />}>
        <PharmacistInventoryContent />
      </Suspense>
    </Providers>
  );
}
