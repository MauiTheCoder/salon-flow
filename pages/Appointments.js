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
    <div className="p-4 md:p-8 lg:p-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-2 h-16 bg-gradient-to-b from-indigo-500 to-purple-600 rounded-full"></div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Appointments
              </h1>
              <p className="text-slate-600 mt-2 text-lg font-medium">
                Schedule and manage all client appointments
              </p>
            </div>
          </div>
          <Button
            onClick={() => setShowForm(true)}
            className="h-12 px-6 text-base font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-200"
          >
            <Plus className="w-5 h-5 mr-2" />
            Book Appointment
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