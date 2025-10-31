import React, { useState, useEffect } from "react";
import { Appointment, Client, Service, Staff } from "@/entities/all";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TrendingUp, DollarSign, Users, Calendar, Clock, Star } from "lucide-react";
import { format, parseISO, subDays, subWeeks, subMonths, startOfMonth, endOfMonth, isWithinInterval } from "date-fns";

import RevenueAnalytics from "../components/analytics/RevenueAnalytics";
import ServiceAnalytics from "../Components/analytics/ServiceAnalytics.js";
import StaffAnalytics from "../components/analytics/StaffAnalytics";
import ClientAnalytics from "../components/analytics/ClientAnalytics";
import OverviewCards from "../components/analytics/OverviewCards";

export default function AnalyticsPage() {
  const [appointments, setAppointments] = useState([]);
  const [clients, setClients] = useState([]);
  const [services, setServices] = useState([]);
  const [staff, setStaff] = useState([]);
  const [timeRange, setTimeRange] = useState("30d");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [appointmentsData, clientsData, servicesData, staffData] = await Promise.all([
        Appointment.list("-appointment_date"),
        Client.list("-created_date"),
        Service.list("name"),
        Staff.list("first_name")
      ]);
      
      setAppointments(appointmentsData);
      setClients(clientsData);
      setServices(servicesData);
      setStaff(staffData);
    } catch (error) {
      console.error("Error loading analytics data:", error);
    }
    setIsLoading(false);
  };

  const getFilteredData = () => {
    const now = new Date();
    let startDate;

    switch (timeRange) {
      case "7d":
        startDate = subDays(now, 7);
        break;
      case "30d":
        startDate = subDays(now, 30);
        break;
      case "90d":
        startDate = subDays(now, 90);
        break;
      case "1y":
        startDate = subDays(now, 365);
        break;
      default:
        startDate = subDays(now, 30);
    }

    const filteredAppointments = appointments.filter(apt => 
      new Date(apt.appointment_date) >= startDate
    );

    return {
      appointments: filteredAppointments,
      clients,
      services,
      staff
    };
  };

  const filteredData = getFilteredData();

  return (
    <div className="p-4 md:p-8 lg:p-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-2 h-16 bg-gradient-to-b from-indigo-500 to-purple-600 rounded-full"></div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Business Analytics
              </h1>
              <p className="text-slate-600 mt-2 text-lg font-medium">
                Track performance metrics and grow your business
              </p>
            </div>
          </div>
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-40 h-12 text-base font-medium">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <OverviewCards 
          data={filteredData}
          timeRange={timeRange}
          isLoading={isLoading}
        />

        <Tabs defaultValue="revenue" className="mt-8">
          <TabsList className="grid grid-cols-4 w-full max-w-md">
            <TabsTrigger value="revenue">Revenue</TabsTrigger>
            <TabsTrigger value="services">Services</TabsTrigger>
            <TabsTrigger value="staff">Staff</TabsTrigger>
            <TabsTrigger value="clients">Clients</TabsTrigger>
          </TabsList>

          <TabsContent value="revenue" className="mt-8">
            <RevenueAnalytics 
              data={filteredData}
              timeRange={timeRange}
              isLoading={isLoading}
            />
          </TabsContent>

          <TabsContent value="services" className="mt-8">
            <ServiceAnalytics 
              data={filteredData}
              isLoading={isLoading}
            />
          </TabsContent>

          <TabsContent value="staff" className="mt-8">
            <StaffAnalytics 
              data={filteredData}
              isLoading={isLoading}
            />
          </TabsContent>

          <TabsContent value="clients" className="mt-8">
            <ClientAnalytics 
              data={filteredData}
              isLoading={isLoading}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}