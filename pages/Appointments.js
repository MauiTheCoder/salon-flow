import React, { useState, useEffect } from "react";
import { Appointment, Client, Service, Staff } from "@/entities/all";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Calendar, Filter } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import AppointmentList from "../components/appointments/AppointmentList";
import AppointmentForm from "../components/appointments/AppointmentForm";

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [clients, setClients] = useState([]);
  const [services, setServices] = useState([]);
  const [staff, setStaff] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState(null);
  const [activeTab, setActiveTab] = useState("all");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    const [appointmentsData, clientsData, servicesData, staffData] = await Promise.all([
      Appointment.list("-appointment_date"),
      Client.list("first_name"),
      Service.list("name"),
      Staff.list("first_name")
    ]);
    
    setAppointments(appointmentsData);
    setClients(clientsData);
    setServices(servicesData);
    setStaff(staffData);
    setIsLoading(false);
  };

  const handleSubmit = async (appointmentData) => {
    if (editingAppointment) {
      await Appointment.update(editingAppointment.id, appointmentData);
    } else {
      await Appointment.create(appointmentData);
    }
    setShowForm(false);
    setEditingAppointment(null);
    loadData();
  };

  const handleStatusUpdate = async (appointment, newStatus) => {
    await Appointment.update(appointment.id, { ...appointment, status: newStatus });
    loadData();
  };

  const filteredAppointments = activeTab === "all" 
    ? appointments 
    : appointments.filter(apt => apt.status === activeTab);

  return (
    <div className="p-6 md:p-10 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Appointments
            </h1>
            <p className="text-slate-600 text-base">
              Schedule and manage client appointments
            </p>
          </div>
          <Button
            onClick={() => setShowForm(true)}
            className="h-10 px-5 text-sm font-medium bg-black hover:bg-slate-800 text-white rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4 mr-2" />
            Book appointment
          </Button>
        </div>

        <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Appointment Management
            </CardTitle>
            
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid grid-cols-5 w-full max-w-md">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
                <TabsTrigger value="in_progress">Active</TabsTrigger>
                <TabsTrigger value="completed">Completed</TabsTrigger>
                <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>
          
          <CardContent>
            <AppointmentList
              appointments={filteredAppointments}
              clients={clients}
              services={services}
              staff={staff}
              isLoading={isLoading}
              onStatusUpdate={handleStatusUpdate}
              onEdit={(appointment) => {
                setEditingAppointment(appointment);
                setShowForm(true);
              }}
            />
          </CardContent>
        </Card>

        {showForm && (
          <AppointmentForm
            appointment={editingAppointment}
            clients={clients}
            services={services}
            staff={staff}
            onSubmit={handleSubmit}
            onCancel={() => {
              setShowForm(false);
              setEditingAppointment(null);
            }}
          />
        )}
      </div>
    </div>
  );
}