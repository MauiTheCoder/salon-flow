import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Skeleton } from "@/components/ui/skeleton";
import { Scissors, TrendingUp, DollarSign } from "lucide-react";

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#06b6d4', '#10b981', '#f59e0b'];

export default function ServiceAnalytics({ data, isLoading }) {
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

  const { appointments, services } = data;

  const getServiceStats = () => {
    const serviceStats = {};
    
    appointments.forEach(apt => {
      if (!serviceStats[apt.service_id]) {
        serviceStats[apt.service_id] = { 
          bookings: 0, 
          revenue: 0,
          completed: 0 
        };
      }
      serviceStats[apt.service_id].bookings++;
      if (apt.payment_status === 'paid') {
        serviceStats[apt.service_id].revenue += apt.price;
      }
      if (apt.status === 'completed') {
        serviceStats[apt.service_id].completed++;
      }
    });

    return services
      .map(service => ({
        ...service,
        bookings: serviceStats[service.id]?.bookings || 0,
        revenue: serviceStats[service.id]?.revenue || 0,
        completed: serviceStats[service.id]?.completed || 0
      }))
      .filter(service => service.bookings > 0)
      .sort((a, b) => b.revenue - a.revenue);
  };

  const getCategoryStats = () => {
    const categoryStats = {};
    
    appointments.forEach(apt => {
      const service = services.find(s => s.id === apt.service_id);
      if (service && apt.payment_status === 'paid') {
        categoryStats[service.category] = (categoryStats[service.category] || 0) + apt.price;
      }
    });

    return Object.entries(categoryStats).map(([category, revenue]) => ({
      name: category.replace('_', ' ').toUpperCase(),
      value: revenue
    }));
  };

  const serviceStats = getServiceStats();
  const categoryStats = getCategoryStats();
  const topServices = serviceStats.slice(0, 8);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
          <CardContent className="p-6 text-center">
            <Scissors className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
            <h3 className="text-sm font-medium text-slate-600">Active Services</h3>
            <p className="text-2xl font-bold text-slate-900 mt-1">
              {services.filter(s => s.is_active).length}
            </p>
          </CardContent>
        </Card>
        
        <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
          <CardContent className="p-6 text-center">
            <TrendingUp className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
            <h3 className="text-sm font-medium text-slate-600">Most Popular</h3>
            <p className="text-lg font-bold text-slate-900 mt-1">
              {serviceStats.length > 0 ? serviceStats[0].name : 'No data'}
            </p>
            <p className="text-sm text-slate-500">
              {serviceStats.length > 0 ? `${serviceStats[0].bookings} bookings` : ''}
            </p>
          </CardContent>
        </Card>
        
        <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
          <CardContent className="p-6 text-center">
            <DollarSign className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <h3 className="text-sm font-medium text-slate-600">Avg Service Price</h3>
            <p className="text-2xl font-bold text-slate-900 mt-1">
              ${services.length > 0 ? (services.reduce((sum, s) => sum + s.price, 0) / services.length).toFixed(0) : '0'}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
          <CardHeader>
            <CardTitle>Top Services by Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topServices} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis type="number" stroke="#64748b" fontSize={12} tickFormatter={(value) => `$${value}`} />
                  <YAxis type="category" dataKey="name" stroke="#64748b" fontSize={12} width={80} />
                  <Tooltip 
                    formatter={(value) => [`$${value}`, 'Revenue']}
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar dataKey="revenue" fill="#6366f1" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
          <CardHeader>
            <CardTitle>Revenue by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryStats}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {categoryStats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`$${value}`, 'Revenue']} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
        <CardHeader>
          <CardTitle>Service Performance Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {serviceStats.slice(0, 5).map((service, index) => (
              <div key={service.id} className="flex items-center justify-between p-4 rounded-lg bg-slate-50">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">{service.name}</h4>
                    <p className="text-sm text-slate-500">{service.category.replace('_', ' ')}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-900">${service.revenue.toFixed(0)}</p>
                  <p className="text-sm text-slate-500">{service.bookings} bookings</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}