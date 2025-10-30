import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Skeleton } from "@/components/ui/skeleton";
import { format, parseISO, eachDayOfInterval, subDays, startOfDay } from "date-fns";

export default function RevenueAnalytics({ data, timeRange, isLoading }) {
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

  const { appointments } = data;

  const generateRevenueChart = () => {
    const days = parseInt(timeRange);
    const endDate = new Date();
    const startDate = subDays(endDate, days - 1);
    
    const dateRange = eachDayOfInterval({ start: startDate, end: endDate });

    return dateRange.map(day => {
      const dayRevenue = appointments
        .filter(apt => {
          const aptDate = parseISO(apt.appointment_date);
          return format(aptDate, 'yyyy-MM-dd') === format(day, 'yyyy-MM-dd') && 
                 apt.payment_status === 'paid';
        })
        .reduce((sum, apt) => sum + apt.price, 0);

      const dayAppointments = appointments
        .filter(apt => {
          const aptDate = parseISO(apt.appointment_date);
          return format(aptDate, 'yyyy-MM-dd') === format(day, 'yyyy-MM-dd');
        }).length;

      return {
        date: format(day, days > 30 ? 'MMM dd' : 'MM/dd'),
        revenue: dayRevenue,
        appointments: dayAppointments
      };
    });
  };

  const getPaymentMethodData = () => {
    const paymentMethods = {};
    appointments
      .filter(apt => apt.payment_status === 'paid' && apt.payment_method)
      .forEach(apt => {
        paymentMethods[apt.payment_method] = (paymentMethods[apt.payment_method] || 0) + apt.price;
      });

    return Object.entries(paymentMethods).map(([method, amount]) => ({
      method: method.replace('_', ' ').toUpperCase(),
      amount
    }));
  };

  const chartData = generateRevenueChart();
  const paymentData = getPaymentMethodData();

  const totalRevenue = appointments
    .filter(apt => apt.payment_status === 'paid')
    .reduce((sum, apt) => sum + apt.price, 0);

  const averageOrderValue = appointments.length > 0 
    ? totalRevenue / appointments.filter(apt => apt.payment_status === 'paid').length 
    : 0;

  return (
    <div className="space-y-8">
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
          <CardContent className="p-6 text-center">
            <h3 className="text-sm font-medium text-slate-600">Total Revenue</h3>
            <p className="text-3xl font-bold text-slate-900 mt-2">${totalRevenue.toFixed(2)}</p>
          </CardContent>
        </Card>
        <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
          <CardContent className="p-6 text-center">
            <h3 className="text-sm font-medium text-slate-600">Average Order Value</h3>
            <p className="text-3xl font-bold text-slate-900 mt-2">${averageOrderValue.toFixed(2)}</p>
          </CardContent>
        </Card>
        <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
          <CardContent className="p-6 text-center">
            <h3 className="text-sm font-medium text-slate-600">Paid Appointments</h3>
            <p className="text-3xl font-bold text-slate-900 mt-2">
              {appointments.filter(apt => apt.payment_status === 'paid').length}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="date" stroke="#64748b" fontSize={12} />
                  <YAxis stroke="#64748b" fontSize={12} tickFormatter={(value) => `$${value}`} />
                  <Tooltip 
                    formatter={(value) => [`$${value}`, 'Revenue']}
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px'
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#6366f1"
                    strokeWidth={2}
                    fill="url(#revenueGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
          <CardHeader>
            <CardTitle>Payment Methods</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={paymentData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="method" stroke="#64748b" fontSize={12} />
                  <YAxis stroke="#64748b" fontSize={12} tickFormatter={(value) => `$${value}`} />
                  <Tooltip 
                    formatter={(value) => [`$${value}`, 'Revenue']}
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar dataKey="amount" fill="#6366f1" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}