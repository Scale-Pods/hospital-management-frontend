"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Users,
  UserCog,
  Building2,
  Calendar,
  FileText,
  Package,
  Settings,
  BarChart3,
  Bell,
  LogOut,
  ChevronRight,
  Activity,
  TrendingUp,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Providers } from "@/components/providers";
import { useLanguage } from "@/lib/language-context";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

function AdminDashboardContent() {
  const { t } = useLanguage();

  const stats = [
    {
      title: "Total Patients",
      value: "12,458",
      change: "+12%",
      icon: Users,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Active Doctors",
      value: "86",
      change: "+3",
      icon: UserCog,
      color: "text-secondary",
      bgColor: "bg-secondary/10",
    },
    {
      title: "Today's Appointments",
      value: "324",
      change: "+18%",
      icon: Calendar,
      color: "text-chart-3",
      bgColor: "bg-chart-3/10",
    },
    {
      title: "Pending Reports",
      value: "47",
      change: "-5%",
      icon: FileText,
      color: "text-chart-4",
      bgColor: "bg-chart-4/10",
    },
  ];

  const quickActions = [
    { title: "Manage Users", icon: Users, href: "/admin/users" },
    { title: "Manage Doctors", icon: UserCog, href: "/admin/doctors" },
    { title: "Departments", icon: Building2, href: "/admin/departments" },
    { title: "Appointments", icon: Calendar, href: "/admin/appointments" },
    { title: "Reports", icon: FileText, href: "/admin/reports" },
    { title: "Inventory", icon: Package, href: "/admin/inventory" },
    { title: "Analytics", icon: BarChart3, href: "/admin/analytics" },
    { title: "Settings", icon: Settings, href: "/admin/settings" },
  ];

  const recentActivities = [
    {
      id: 1,
      action: "New patient registered",
      user: "Rahul Sharma",
      time: "5 min ago",
      type: "patient",
    },
    {
      id: 2,
      action: "Appointment completed",
      user: "Dr. Priya Singh",
      time: "15 min ago",
      type: "appointment",
    },
    {
      id: 3,
      action: "Medicine stock updated",
      user: "Pharmacy Staff",
      time: "30 min ago",
      type: "inventory",
    },
    {
      id: 4,
      action: "New doctor onboarded",
      user: "Dr. Amit Kumar",
      time: "1 hour ago",
      type: "doctor",
    },
    {
      id: 5,
      action: "System backup completed",
      user: "System",
      time: "2 hours ago",
      type: "system",
    },
  ];

  const alerts = [
    {
      id: 1,
      message: "Low stock alert: Paracetamol 500mg",
      severity: "warning",
    },
    {
      id: 2,
      message: "3 appointments pending approval",
      severity: "info",
    },
    {
      id: 3,
      message: "Server maintenance scheduled for tonight",
      severity: "info",
    },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Page Header */}
        <div className="bg-card border-b border-border">
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  Admin Dashboard
                </h1>
                <p className="text-muted-foreground mt-1">
                  Hospital Management System - Control Panel
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="icon" className="relative bg-transparent">
                  <Bell className="h-5 w-5" />
                  <span className="absolute -top-1 -right-1 h-4 w-4 bg-destructive text-destructive-foreground text-xs rounded-full flex items-center justify-center">
                    3
                  </span>
                </Button>
                <Link href="/login">
                  <Button variant="outline" className="gap-2 bg-transparent">
                    <LogOut className="h-4 w-4" />
                    <span className="hidden sm:inline">Logout</span>
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat) => (
              <Card key={stat.title}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        {stat.title}
                      </p>
                      <p className="text-2xl font-bold text-foreground mt-1">
                        {stat.value}
                      </p>
                      <p className="text-xs text-secondary mt-1">
                        {stat.change} from last month
                      </p>
                    </div>
                    <div className={`${stat.bgColor} p-3 rounded-lg`}>
                      <stat.icon className={`h-6 w-6 ${stat.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Quick Actions */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {quickActions.map((action) => (
                      <Link key={action.title} href={action.href}>
                        <div className="flex flex-col items-center gap-2 p-4 rounded-lg border border-border hover:bg-accent transition-colors cursor-pointer">
                          <div className="bg-primary/10 p-3 rounded-lg">
                            <action.icon className="h-6 w-6 text-primary" />
                          </div>
                          <span className="text-sm font-medium text-foreground text-center">
                            {action.title}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Activity className="h-5 w-5" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivities.map((activity) => (
                      <div
                        key={activity.id}
                        className="flex items-center justify-between py-3 border-b border-border last:border-0"
                      >
                        <div className="flex items-center gap-3">
                          <div className="h-2 w-2 rounded-full bg-primary" />
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              {activity.action}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {activity.user}
                            </p>
                          </div>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {activity.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Alerts & System Status */}
            <div className="space-y-6">
              {/* Alerts */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <AlertCircle className="h-5 w-5" />
                    Alerts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {alerts.map((alert) => (
                      <div
                        key={alert.id}
                        className="flex items-start gap-3 p-3 rounded-lg bg-accent"
                      >
                        <AlertCircle
                          className={`h-5 w-5 mt-0.5 ${
                            alert.severity === "warning"
                              ? "text-chart-3"
                              : "text-primary"
                          }`}
                        />
                        <p className="text-sm text-foreground">{alert.message}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* System Status */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    System Status
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Server Status
                      </span>
                      <Badge className="bg-secondary text-secondary-foreground">
                        Online
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Database
                      </span>
                      <Badge className="bg-secondary text-secondary-foreground">
                        Healthy
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        API Services
                      </span>
                      <Badge className="bg-secondary text-secondary-foreground">
                        Running
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Last Backup
                      </span>
                      <span className="text-sm text-foreground">2 hours ago</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Hospital Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Building2 className="h-5 w-5" />
                    Hospital Info
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Beds</span>
                      <span className="text-foreground font-medium">500</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Occupied</span>
                      <span className="text-foreground font-medium">423</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Available</span>
                      <span className="text-foreground font-medium">77</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">ICU Beds</span>
                      <span className="text-foreground font-medium">48/50</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <Providers>
      <AdminDashboardContent />
    </Providers>
  );
}
