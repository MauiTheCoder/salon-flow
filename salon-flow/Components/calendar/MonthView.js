import React from 'react';
import { format, isSameMonth, isToday } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function MonthView({ days, currentDate, appointmentsByDay, onDayClick, isLoading }) {
  return (
    <div>
      <div className="grid grid-cols-7 text-center text-sm font-medium text-slate-500 border-b border-slate-200">
        {weekdays.map(day => (
          <div key={day} className="py-3">{day}</div>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {isLoading ? (
          Array.from({ length: 35 }).map((_, i) => (
            <div key={i} className="h-32 border-r border-b border-slate-100 p-2">
              <Skeleton className="h-4 w-8 mb-2" />
              <Skeleton className="h-3 w-full rounded-full" />
            </div>
          ))
        ) : (
          days.map(day => {
            const dayStr = format(day, 'yyyy-MM-dd');
            const dayAppointments = appointmentsByDay[dayStr] || [];
            const isCurrentMonth = isSameMonth(day, currentDate);
            const isTodayFlag = isToday(day);

            return (
              <div
                key={day.toString()}
                onClick={() => onDayClick(day)}
                className={`h-32 p-2 border-r border-b border-slate-100 overflow-hidden cursor-pointer transition-colors duration-200 
                ${isCurrentMonth ? 'bg-white hover:bg-slate-50' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}
              >
                <div className={`flex items-center justify-center w-7 h-7 rounded-full text-sm font-medium mb-1
                  ${isTodayFlag ? 'bg-indigo-600 text-white' : ''}
                `}>
                  {format(day, 'd')}
                </div>
                {dayAppointments.length > 0 && (
                  <div className="space-y-1">
                    {dayAppointments.slice(0, 3).map(apt => (
                      <div key={apt.id} className="w-full text-xs bg-indigo-100 text-indigo-800 px-1 py-0.5 rounded truncate">
                        {apt.price}
                      </div>
                    ))}
                    {dayAppointments.length > 3 && (
                      <div className="text-xs text-slate-500 text-center">
                        + {dayAppointments.length - 3} more
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}