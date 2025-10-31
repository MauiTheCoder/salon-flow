import React, { useState, useEffect } from "react";
import { Appointment, Client, Service, Staff } from "@/entities/all";
import { addMonths, subMonths, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, format } from "date-fns";

import CalendarControls from "../components/calendar/CalendarControls";
import MonthView from "../components/calendar/MonthView";
import AppointmentDetailsDialog from "../components/calendar/AppointmentDetailsDialog";

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [appointments, setAppointments] = useState([]);
  const [clients, setClients] = useState([]);
  const [services, setServices] = useState([]);
  const [staff, setStaff] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedDay, setSelectedDay] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [appointmentsData, clientsData, servicesData, staffData] = await Promise.all([
        Appointment.list("-appointment_date"),
        Client.list(),
        Service.list(),
        Staff.list()
      ]);
      setAppointments(appointmentsData);
      setClients(clientsData);
      setServices(servicesData);
      setStaff(staffData);
    } catch (error) {
      console.error("Error loading calendar data:", error);
    }
    setIsLoading(false);
  };

  const handlePrevMonth = () => setCurrentDate(subMonths(currentDate, 1));
  const handleNextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const handleToday = () => setCurrentDate(new Date());

  const daysInMonth = eachDayOfInterval({
    start: startOfWeek(startOfMonth(currentDate)),
    end: endOfWeek(endOfMonth(currentDate)),
  });

  const appointmentsByDay = daysInMonth.reduce((acc, day) => {
    const dayStr = format(day, 'yyyy-MM-dd');
    acc[dayStr] = appointments.filter(apt => format(new Date(apt.appointment_date), 'yyyy-MM-dd') === dayStr);
    return acc;
  }, {});

  const selectedDayAppointments = selectedDay ? appointmentsByDay[format(selectedDay, 'yyyy-MM-dd')] : [];

  return (
    <div className="p-4 md:p-8 lg:p-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <div className="flex items-center gap-3">
            <div className="w-2 h-16 bg-gradient-to-b from-indigo-500 to-purple-600 rounded-full"></div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Booking Calendar
              </h1>
              <p className="text-slate-600 mt-2 text-lg font-medium">
                View and manage your schedule at a glance
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white/70 backdrop-blur-sm border border-slate-200 rounded-2xl shadow-lg">
          <CalendarControls 
            currentDate={currentDate}
            onPrevMonth={handlePrevMonth}
            onNextMonth={handleNextMonth}
            onToday={handleToday}
          />
          <MonthView
            days={daysInMonth}
            currentDate={currentDate}
            appointmentsByDay={appointmentsByDay}
            onDayClick={(day) => setSelectedDay(day)}
            isLoading={isLoading}
          />
        </div>
        
        {selectedDay && (
          <AppointmentDetailsDialog
            isOpen={!!selectedDay}
            onClose={() => setSelectedDay(null)}
            day={selectedDay}
            appointments={selectedDayAppointments}
            clients={clients}
            services={services}
            staff={staff}
          />
        )}
      </div>
    </div>
  );
}