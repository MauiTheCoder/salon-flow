import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Scissors, Palette, Sparkles } from "lucide-react";

const serviceIcons = {
  haircut: Scissors,
  coloring: Palette,
  default: Sparkles
};

export default function TopServices({ services, appointments, isLoading }) {
  const getServiceStats = () => {
    const serviceStats = {};
    
    appointments.forEach(apt => {
      if (!serviceStats[apt.service_id]) {
        serviceStats[apt.service_id] = { count: 0, revenue: 0 };
      }
      serviceStats[apt.service_id].count++;
      if (apt.payment_status === 'paid') {
        serviceStats[apt.service_id].revenue += apt.price;
      }
    });

    return services
      .map(service => ({
        ...service,
        bookings: serviceStats[service.id]?.count || 0,
        revenue: serviceStats[service.id]?.revenue || 0
      }))
      .sort((a, b) => b.bookings - a.bookings)
      .slice(0, 5);
  };

  if (isLoading) {
    return (
      <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
        <CardHeader>
          <CardTitle className="text-xl font-bold">Popular Services</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Array(5).fill(0).map((_, i) => (
              <div key={i} className="flex items-center space-x-3">
                <Skeleton className="w-10 h-10 rounded-lg" />
                <div className="flex-1">
                  <Skeleton className="h-4 w-24 mb-1" />
                  <Skeleton className="h-3 w-32" />
                </div>
                <Skeleton className="h-4 w-12" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  const topServices = getServiceStats();

  return (
    <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-slate-900">Popular Services</CardTitle>
        <p className="text-slate-500">Most booked this month</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {topServices.map((service, index) => {
            const IconComponent = serviceIcons[service.category] || serviceIcons.default;
            return (
              <div key={service.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    ['bg-indigo-100', 'bg-purple-100', 'bg-pink-100', 'bg-cyan-100', 'bg-orange-100'][index % 5]
                  }`}>
                    <IconComponent className={`w-5 h-5 ${
                      ['text-indigo-600', 'text-purple-600', 'text-pink-600', 'text-cyan-600', 'text-orange-600'][index % 5]
                    }`} />
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-900">{service.name}</h4>
                    <p className="text-sm text-slate-500">
                      {service.bookings} bookings • ${service.revenue.toFixed(2)}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-slate-900">${service.price}</p>
                  <p className="text-xs text-slate-500">{service.duration}min</p>
                </div>
              </div>
            );
          })}
          {topServices.length === 0 && (
            <div className="text-center py-8">
              <Sparkles className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <p className="text-slate-500">No services booked yet</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}