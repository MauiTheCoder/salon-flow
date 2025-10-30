import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { SendEmail } from "@/integrations/Core";
import { Clock, User, Scissors, Mail, Bell, Loader2 } from "lucide-react";
import { format, parseISO } from "date-fns";

export default function AppointmentDetailsDialog({ isOpen, onClose, day, appointments, clients, services, staff }) {
  const [reminding, setReminding] = useState({});

  const handleSendReminder = async (appointment) => {
    setReminding(prev => ({ ...prev, [appointment.id]: true }));
    
    const client = clients.find(c => c.id === appointment.client_id);
    const service = services.find(s => s.id === appointment.service_id);
    const staffMember = staff.find(s => s.id === appointment.staff_id);

    if (!client || !client.email) {
      alert("Client email not found. Cannot send reminder.");
      setReminding(prev => ({ ...prev, [appointment.id]: false }));
      return;
    }

    const subject = `Reminder: Your Appointment on ${format(parseISO(appointment.appointment_date), 'MMM d, yyyy')}`;
    const body = `
      <p>Hi ${client.first_name},</p>
      <p>This is a friendly reminder about your upcoming appointment:</p>
      <ul>
        <li><strong>Service:</strong> ${service?.name}</li>
        <li><strong>With:</strong> ${staffMember?.first_name} ${staffMember?.last_name}</li>
        <li><strong>Date:</strong> ${format(parseISO(appointment.appointment_date), 'EEEE, MMMM d, yyyy')}</li>
        <li><strong>Time:</strong> ${format(parseISO(appointment.appointment_date), 'h:mm a')}</li>
      </ul>
      <p>We look forward to seeing you!</p>
      <p>Best regards,<br/>Your Salon</p>
    `;

    try {
      await SendEmail({
        to: client.email,
        subject,
        body
      });
      alert("Reminder sent successfully!");
    } catch (error) {
      console.error("Failed to send reminder:", error);
      alert("Failed to send reminder. Please try again.");
    } finally {
      setReminding(prev => ({ ...prev, [appointment.id]: false }));
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            Appointments for {format(day, 'EEEE, MMMM d, yyyy')}
          </DialogTitle>
        </DialogHeader>
        <div className="max-h-[60vh] overflow-y-auto space-y-4 p-1">
          {appointments.length > 0 ? (
            appointments.map(appointment => {
              const client = clients.find(c => c.id === appointment.client_id);
              const service = services.find(s => s.id === appointment.service_id);
              const staffMember = staff.find(s => s.id === appointment.staff_id);

              return (
                <div key={appointment.id} className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-slate-50">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-medium">
                      {client?.first_name?.[0]}{client?.last_name?.[0]}
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">{client?.first_name} {client?.last_name}</h4>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500">
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{format(parseISO(appointment.appointment_date), 'HH:mm')}</span>
                        <span className="flex items-center gap-1"><Scissors className="w-3 h-3" />{service?.name}</span>
                        <span className="flex items-center gap-1"><User className="w-3 h-3" />{staffMember?.first_name}</span>
                      </div>
                    </div>
                  </div>
                  
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => handleSendReminder(appointment)}
                    disabled={reminding[appointment.id]}
                  >
                    {reminding[appointment.id] ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Bell className="w-4 h-4 mr-2" />
                        Send Reminder
                      </>
                    )}
                  </Button>
                </div>
              );
            })
          ) : (
            <div className="text-center py-12">
              <p className="text-slate-500">No appointments for this day.</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}