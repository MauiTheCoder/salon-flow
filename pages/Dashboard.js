import React, { useState, useEffect } from "react";
import { Appointment, Client, Service, Staff } from "@/entities/all";
import { Calendar, TrendingUp, Users, DollarSign, Clock, Star } from "lucide-react";
import { format, startOfDay, endOfDay, isToday, parseISO, addDays } from "date-fns";

import StatsOverview from "../components/dashboard/StatsOverview";
import TodaysAppointments from "../components/dashboard/TodaysAppointments";
import RevenueChart from "../components/dashboard/RevenueChart";
import TopServices from "../components/dashboard/TopServices";
import ClientInsights from "../components/dashboard/ClientInsights";

export default function Dashboard() {
  const [appointments, setAppointments] = useState([]);
  const [clients, setClients] = useState([]);
  const [services, setServices] = useState([]);
  const [staff, setStaff] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [appointmentsData, clientsData, servicesData, staffData] = await Promise.all([
        Appointment.list("-appointment_date"),
        Client.list("-last_visit"),
        Service.list("name"),
        Staff.list("first_name")
      ]);
      
      setAppointments(appointmentsData);
      setClients(clientsData);
      setServices(servicesData);
      setStaff(staffData);
    } catch (error) {
      console.error("Error loading dashboard data:", error);
    }
    setIsLoading(false);
  };

  const todaysAppointments = appointments.filter(apt => 
    isToday(parseISO(apt.appointment_date))
  );

  const todaysRevenue = todaysAppointments
    .filter(apt => apt.payment_status === 'paid')
    .reduce((sum, apt) => sum + apt.price, 0);

  const weeklyRevenue = appointments
    .filter(apt => {
      const aptDate = parseISO(apt.appointment_date);
      const today = new Date();
      const weekAgo = addDays(today, -7);
      return aptDate >= weekAgo && apt.payment_status === 'paid';
    })
    .reduce((sum, apt) => sum + apt.price, 0);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="p-4 md:p-8 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto">
        {/* Enhanced Welcome Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-2 h-12 bg-gradient-to-b from-indigo-500 to-purple-600 rounded-full"></div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                {getGreeting()}!
              </h1>
              <p className="text-slate-600 mt-2 text-lg font-medium">
                Here's what's happening at your salon today
              </p>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsOverview 
            title="Today's Revenue"
            value={`$${todaysRevenue.toFixed(2)}`}
            icon={DollarSign}
            trend="+12% from yesterday"
            color="emerald"
            isLoading={isLoading}
          />
          <StatsOverview 
            title="Today's Appointments"
            value={todaysAppointments.length}
            icon={Calendar}
            trend="8 completed"
            color="blue"
            isLoading={isLoading}
          />
          <StatsOverview 
            title="Active Clients"
            value={clients.filter(c => c.status === 'active').length}
            icon={Users}
            trend="5 new this week"
            color="purple"
            isLoading={isLoading}
          />
          <StatsOverview 
            title="Staff On Duty"
            value={staff.filter(s => s.is_active).length}
            icon={Clock}
            trend="All available"
            color="orange"
            isLoading={isLoading}
          />
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <TodaysAppointments 
              appointments={todaysAppointments}
              clients={clients}
              services={services}
              staff={staff}
              isLoading={isLoading}
            />
            <RevenueChart 
              appointments={appointments}
              isLoading={isLoading}
            />
          </div>

          <div className="space-y-6">
            <TopServices 
              services={services}
              appointments={appointments}
              isLoading={isLoading}
            />
            <ClientInsights 
              clients={clients}
              appointments={appointments}
              isLoading={isLoading}
            />
          </div>
        </div>
      </div>
    </div>
  );
}