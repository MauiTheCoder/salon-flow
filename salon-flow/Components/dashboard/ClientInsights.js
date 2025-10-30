import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Star, TrendingUp } from "lucide-react";
import { format, parseISO } from "date-fns";

export default function ClientInsights({ clients, appointments, isLoading }) {
  const getTopClients = () => {
    const clientStats = {};
    
    appointments.forEach(apt => {
      if (!clientStats[apt.client_id]) {
        clientStats[apt.client_id] = { revenue: 0, visits: 0 };
      }
      clientStats[apt.client_id].visits++;
      if (apt.payment_status === 'paid') {
        clientStats[apt.client_id].revenue += apt.price;
      }
    });

    return clients
      .map(client => ({
        ...client,
        visits: clientStats[client.id]?.visits || 0,
        revenue: clientStats[client.id]?.revenue || 0
      }))
      .filter(client => client.visits > 0)
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);
  };

  if (isLoading) {
    return (
      <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
        <CardHeader>
          <CardTitle className="text-xl font-bold">Top Clients</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Array(5).fill(0).map((_, i) => (
              <div key={i} className="flex items-center space-x-3">
                <Skeleton className="w-10 h-10 rounded-full" />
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

  const topClients = getTopClients();

  return (
    <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-slate-900">Top Clients</CardTitle>
        <p className="text-slate-500">Your most valued customers</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {topClients.map((client, index) => (
            <div key={client.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center text-white font-medium">
                  {client.first_name[0]}{client.last_name[0]}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium text-slate-900">
                      {client.first_name} {client.last_name}
                    </h4>
                    {client.status === 'vip' && (
                      <Star className="w-4 h-4 text-amber-500" />
                    )}
                  </div>
                  <p className="text-sm text-slate-500">
                    {client.visits} visits • ${client.revenue.toFixed(2)} total
                  </p>
                </div>
              </div>
              <div className="text-right">
                {index === 0 && (
                  <Badge className="bg-amber-100 text-amber-800 border-amber-200 mb-1">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    Top Client
                  </Badge>
                )}
              </div>
            </div>
          ))}
          {topClients.length === 0 && (
            <div className="text-center py-8">
              <Star className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <p className="text-slate-500">No client data yet</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}