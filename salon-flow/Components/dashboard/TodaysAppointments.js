
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Clock, MapPin, Phone, Calendar } from "lucide-react";
import { format, parseISO } from "date-fns";

const statusColors = {
  scheduled: "bg-blue-100 text-blue-800 border-blue-200",
  in_progress: "bg-orange-100 text-orange-800 border-orange-200", 
  completed: "bg-emerald-100 text-emerald-800 border-emerald-200",
  cancelled: "bg-red-100 text-red-800 border-red-200",
  no_show: "bg-gray-100 text-gray-800 border-gray-200"
};

export default function TodaysAppointments({ appointments, clients, services, staff, isLoading }) {
  const getClientById = (id) => clients.find(c => c.id === id);
  const getServiceById = (id) => services.find(s => s.id === id);
  const getStaffById = (id) => staff.find(s => s.id === id);

  if (isLoading) {
    return (
      <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-slate-900">Today's Appointments</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Array(4).fill(0).map((_, i) => (
              <div key={i} className="flex items-center space-x-4 p-4">
                <Skeleton className="h-12 w-12 rounded-full" />
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-3 w-48" />
                </div>
                <Skeleton className="h-6 w-16" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-slate-900">Today's Appointments</CardTitle>
        <p className="text-slate-500">Manage your daily schedule</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {appointments.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500">No appointments scheduled for today</p>
            </div>
          ) : (
            appointments.map((appointment) => {
              const client = getClientById(appointment.client_id);
              const service = getServiceById(appointment.service_id);
              const staffMember = getStaffById(appointment.staff_id);
              
              return (
                <div key={appointment.id} className="flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-medium">
                      {client?.first_name?.[0]}{client?.last_name?.[0]}
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">
                        {client?.first_name} {client?.last_name}
                      </h4>
                      <div className="flex items-center gap-4 text-sm text-slate-500">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {format(parseISO(appointment.appointment_date), 'HH:mm')}
                        </span>
                        <span>{service?.name}</span>
                        <span>{staffMember?.first_name}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-slate-900">${appointment.price}</span>
                    <Badge className={`${statusColors[appointment.status]} border`}>
                      {appointment.status.replace('_', ' ')}
                    </Badge>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </CardContent>
    </Card>
  );
}
