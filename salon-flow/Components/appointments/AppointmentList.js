
import React from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Clock, User, Scissors, CheckCircle, XCircle, Calendar } from "lucide-react";
import { format, parseISO } from "date-fns";

const statusColors = {
  scheduled: "bg-blue-100 text-blue-800",
  in_progress: "bg-orange-100 text-orange-800", 
  completed: "bg-emerald-100 text-emerald-800",
  cancelled: "bg-red-100 text-red-800",
  no_show: "bg-gray-100 text-gray-800"
};

export default function AppointmentList({ 
  appointments, 
  clients, 
  services, 
  staff, 
  isLoading,
  onStatusUpdate,
  onEdit 
}) {
  const getClientById = (id) => clients.find(c => c.id === id);
  const getServiceById = (id) => services.find(s => s.id === id);
  const getStaffById = (id) => staff.find(s => s.id === id);

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array(6).fill(0).map((_, i) => (
          <div key={i} className="flex items-center space-x-4 p-4">
            <Skeleton className="w-12 h-12 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-48" />
              <Skeleton className="h-3 w-64" />
            </div>
            <Skeleton className="h-6 w-20" />
            <Skeleton className="h-8 w-8 rounded" />
          </div>
        ))}
      </div>
    );
  }

  if (appointments.length === 0) {
    return (
      <div className="text-center py-12">
        <Calendar className="w-12 h-12 text-slate-300 mx-auto mb-4" />
        <p className="text-slate-500">No appointments found</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {appointments.map((appointment) => {
        const client = getClientById(appointment.client_id);
        const service = getServiceById(appointment.service_id);
        const staffMember = getStaffById(appointment.staff_id);
        
        return (
          <div key={appointment.id} className="flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:bg-slate-50 transition-all duration-200">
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
                    {format(parseISO(appointment.appointment_date), 'MMM d, HH:mm')}
                  </span>
                  <span className="flex items-center gap-1">
                    <Scissors className="w-3 h-3" />
                    {service?.name}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    {staffMember?.first_name}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="font-semibold text-slate-900">${appointment.price}</p>
                <Badge className={statusColors[appointment.status]}>
                  {appointment.status.replace('_', ' ')}
                </Badge>
              </div>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => onEdit(appointment)}>
                    Edit Details
                  </DropdownMenuItem>
                  {appointment.status === 'scheduled' && (
                    <DropdownMenuItem onClick={() => onStatusUpdate(appointment, 'in_progress')}>
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Start Service
                    </DropdownMenuItem>
                  )}
                  {appointment.status === 'in_progress' && (
                    <DropdownMenuItem onClick={() => onStatusUpdate(appointment, 'completed')}>
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Complete
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem 
                    onClick={() => onStatusUpdate(appointment, 'cancelled')}
                    className="text-red-600"
                  >
                    <XCircle className="w-4 h-4 mr-2" />
                    Cancel
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        );
      })}
    </div>
  );
}
