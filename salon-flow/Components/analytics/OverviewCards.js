import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { TrendingUp, TrendingDown, DollarSign, Users, Calendar, CheckCircle } from "lucide-react";

export default function OverviewCards({ data, timeRange, isLoading }) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {Array(4).fill(0).map((_, i) => (
          <Card key={i} className="bg-white/70 backdrop-blur-sm border-slate-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <Skeleton className="h-12 w-12 rounded-full" />
                <Skeleton className="h-6 w-16" />
              </div>
              <div className="mt-4">
                <Skeleton className="h-8 w-20" />
                <Skeleton className="h-4 w-24 mt-2" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const { appointments } = data;
  
  const totalRevenue = appointments
    .filter(apt => apt.payment_status === 'paid')
    .reduce((sum, apt) => sum + apt.price, 0);

  const totalAppointments = appointments.length;
  const completedAppointments = appointments.filter(apt => apt.status === 'completed').length;
  const completionRate = totalAppointments > 0 ? (completedAppointments / totalAppointments * 100) : 0;

  const newClients = data.clients.filter(client => {
    const createdDate = new Date(client.created_date);
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - parseInt(timeRange));
    return createdDate >= cutoffDate;
  }).length;

  const cards = [
    {
      title: "Total Revenue",
      value: `$${totalRevenue.toFixed(2)}`,
      icon: DollarSign,
      trend: "+12.5%",
      trendUp: true,
      color: "emerald"
    },
    {
      title: "Appointments",
      value: totalAppointments,
      icon: Calendar,
      trend: `${completionRate.toFixed(1)}% completed`,
      trendUp: completionRate > 80,
      color: "blue"
    },
    {
      title: "New Clients",
      value: newClients,
      icon: Users,
      trend: timeRange === "30d" ? "This month" : `Last ${timeRange}`,
      trendUp: true,
      color: "purple"
    },
    {
      title: "Completion Rate",
      value: `${completionRate.toFixed(1)}%`,
      icon: CheckCircle,
      trend: completedAppointments + " completed",
      trendUp: completionRate > 85,
      color: "orange"
    }
  ];

  const colorVariants = {
    emerald: "from-emerald-500 to-emerald-600 text-emerald-600",
    blue: "from-blue-500 to-blue-600 text-blue-600", 
    purple: "from-purple-500 to-purple-600 text-purple-600",
    orange: "from-orange-500 to-orange-600 text-orange-600"
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card, index) => (
        <Card key={index} className="bg-white/70 backdrop-blur-sm border-slate-200 hover:shadow-lg transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">{card.title}</p>
                <h3 className="text-2xl font-bold text-slate-900 mt-2">{card.value}</h3>
                <div className="flex items-center mt-3">
                  {card.trendUp ? (
                    <TrendingUp className="w-4 h-4 text-emerald-500 mr-1" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
                  )}
                  <span className="text-sm text-slate-500">{card.trend}</span>
                </div>
              </div>
              <div className={`p-3 rounded-xl bg-gradient-to-br ${colorVariants[card.color]} bg-opacity-10`}>
                <card.icon className={`w-6 h-6 ${colorVariants[card.color].split(' ')[2]}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}