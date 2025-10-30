import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Skeleton } from "@/components/ui/skeleton";
import { Users, UserPlus, Star, TrendingUp } from "lucide-react";
import { format, parseISO, eachDayOfInterval, subDays, isWithinInterval } from "date-fns";

export default function ClientAnalytics({ data, isLoading }) {
  if (isLoading) {
    return (
      <div className="grid lg:grid-cols-2 gap-8">
        {Array(2).fill(0).map((_, i) => (
          <Card key={i} className="bg-white/70 backdrop-blur-sm border-slate-200">
            <CardHeader>
              <Skeleton className="h-6 w-32" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-64 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const { clients, appointments } = data;

  const getClientGrowth = () => {
    const last30Days = eachDayOfInterval({
      start: subDays(new Date(), 29),
      end: new Date()
    });

    return last30Days.map(day => {
      const newClients = clients.filter(client => {
        const createdDate = parseISO(client.created_date);
        return format(createdDate, 'yyyy-MM-dd') === format(day, 'yyyy-MM-dd');
      }).length;

      return {
        date: format(day, 'MM/dd'),
        newClients
      };
    });
  };

  const getTopClients = () => {
    const clientStats = {};
    
    appointments.forEach(apt => {
      if (!clientStats[apt.client_id]) {
        clientStats[apt.client_id] = { 
          revenue: 0, 
          visits: 0 
        };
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
      .slice(0, 10);
  };

  const clientGrowthData = getClientGrowth();
  const topClients = getTopClients();
  const vipClients = clients.filter(c => c.status === 'vip').length;
  const activeClients = clients.filter(c => c.status === 'active').length;
  const newClientsThisMonth = clients.filter(client => {
    const createdDate = parseISO(client.created_date);
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    return createdDate >= startOfMonth;
  }).length;

  const avgClientValue = topClients.length > 0 
    ? topClients.reduce((sum, client) => sum + client.revenue, 0) / topClients.length 
    : 0;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
          <CardContent className="p-6 text-center">
            <Users className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
            <h3 className="text-sm font-medium text-slate-600">Active Clients</h3>
            <p className="text-2xl font-bold text-slate-900 mt-1">{activeClients}</p>
          </CardContent>
        </Card>
        
        <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
          <CardContent className="p-6 text-center">
            <UserPlus className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
            <h3 className="text-sm font-medium text-slate-600">New This Month</h3>
            <p className="text-2xl font-bold text-slate-900 mt-1">{newClientsThisMonth}</p>
          </CardContent>
        </Card>
        
        <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
          <CardContent className="p-6 text-center">
            <Star className="w-8 h-8 text-amber-600 mx-auto mb-2" />
            <h3 className="text-sm font-medium text-slate-600">VIP Clients</h3>
            <p className="text-2xl font-bold text-slate-900 mt-1">{vipClients}</p>
          </CardContent>
        </Card>
        
        <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
          <CardContent className="p-6 text-center">
            <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <h3 className="text-sm font-medium text-slate-600">Avg Client Value</h3>
            <p className="text-2xl font-bold text-slate-900 mt-1">${avgClientValue.toFixed(0)}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
          <CardHeader>
            <CardTitle>Client Growth (Last 30 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={clientGrowthData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="date" stroke="#64748b" fontSize={12} />
                  <YAxis stroke="#64748b" fontSize={12} />
                  <Tooltip 
                    formatter={(value) => [value, 'New Clients']}
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px'
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="newClients"
                    stroke="#6366f1"
                    strokeWidth={2}
                    dot={{ fill: '#6366f1', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
          <CardHeader>
            <CardTitle>Top Clients by Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topClients.slice(0, 6)}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="first_name" 
                    stroke="#64748b" 
                    fontSize={12}
                    tickFormatter={(name, index) => {
                      const client = topClients[index];
                      return `${name} ${client.last_name[0]}.`;
                    }}
                  />
                  <YAxis stroke="#64748b" fontSize={12} tickFormatter={(value) => `$${value}`} />
                  <Tooltip 
                    formatter={(value) => [`$${value}`, 'Revenue']}
                    labelFormatter={(label, payload) => {
                      if (payload && payload[0]) {
                        const client = payload[0].payload;
                        return `${client.first_name} ${client.last_name}`;
                      }
                      return label;
                    }}
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar dataKey="revenue" fill="#6366f1" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
        <CardHeader>
          <CardTitle>Client Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topClients.slice(0, 8).map((client, index) => (
              <div key={client.id} className="flex items-center justify-between p-4 rounded-lg bg-slate-50">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                    {index + 1}
                  </div>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center text-white font-medium">
                    {client.first_name[0]}{client.last_name[0]}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-slate-900">
                        {client.first_name} {client.last_name}
                      </h4>
                      {client.status === 'vip' && <Star className="w-4 h-4 text-amber-500" />}
                    </div>
                    <p className="text-sm text-slate-500">{client.visits} visits</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-900">${client.revenue.toFixed(0)}</p>
                  <p className="text-sm text-slate-500">Total spent</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}