import React from 'react';
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { format } from "date-fns";

export default function CalendarControls({ currentDate, onPrevMonth, onNextMonth, onToday }) {
  return (
    <div className="p-4 flex items-center justify-between border-b border-slate-200">
      <div className="flex items-center gap-2">
        <Button variant="outline" onClick={onToday}>Today</Button>
        <div className="flex items-center">
          <Button variant="ghost" size="icon" onClick={onPrevMonth}>
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" onClick={onNextMonth}>
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
      <h2 className="text-xl font-bold text-slate-900">
        {format(currentDate, 'MMMM yyyy')}
      </h2>
      <div className="w-40"></div> {/* Placeholder for alignment */}
    </div>
  );
}