import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Skeleton } from "@/components/ui/skeleton";
import { Users, Crown, TrendingUp, Clock } from "lucide-react";

export default function StaffAnalytics({ data, isLoading }) {
  if (isLoading) {
    return (
      <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
        <CardHeader>
          <Skeleton className="h-6 w-32" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-64 w-full" />
        </CardContent>
      </Card>
    );
  }

  const { appointments, staff } = data;

  const getStaffPerformance = () => {
    const staffStats = {};
    
    appointments.forEach(apt => {
      if (!staffStats[apt.staff_id]) {
        staffStats[apt.staff_id] = { 
          appointments: 0, 
          revenue: 0,
          completed: 0 
        };
      }
      staffStats[apt.staff_id].appointments++;
      if (apt.payment_status === 'paid') {
        staffStats[apt.staff_id].revenue += apt.price;
      }
      if (apt.status === 'completed') {
        staffStats[apt.staff_id].completed++;
      }
    });

    return staff
      .map(member => ({
        ...member,
        appointments: staffStats[member.id]?.appointments || 0,
        revenue: staffStats[member.id]?.revenue || 0,
        completed: staffStats[member.id]?.completed || 0,
        completionRate: staffStats[member.id]?.appointments > 0 
          ? (staffStats[member.id]?.completed / staffStats[member.id]?.appointments * 100) 
          : 0
      }))
      .filter(member => member.appointments > 0)
      .sort((a, b) => b.revenue - a.revenue);
  };

  const staffPerformance = getStaffPerformance();
  const topPerformer = staffPerformance.length > 0 ? staffPerformance[0] : null;
  const avgCompletionRate = staffPerformance.length > 0 
    ? staffPerformance.reduce((sum, staff) => sum + staff.completionRate, 0) / staffPerformance.length 
    : 0;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
          <CardContent className="p-6 text-center">
            <Users className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
            <h3 className="text-sm font-medium text-slate-600">Active Staff</h3>
            <p className="text-2xl font-bold text-slate-900 mt-1">
              {staff.filter(s => s.is_active).length}
            </p>
          </CardContent>
        </Card>
        
        <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
          <CardContent className="p-6 text-center">
            <Crown className="w-8 h-8 text-amber-600 mx-auto mb-2" />
            <h3 className="text-sm font-medium text-slate-600">Top Performer</h3>
            <p className="text-lg font-bold text-slate-900 mt-1">
              {topPerformer ? `${topPerformer.first_name} ${topPerformer.last_name}` : 'No data'}
            </p>
            <p className="text-sm text-slate-500">
              {topPerformer ? `$${topPerformer.revenue.toFixed(0)} revenue` : ''}
            </p>
          </CardContent>
        </Card>
        
        <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
          <CardContent className="p-6 text-center">
            <TrendingUp className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
            <h3 className="text-sm font-medium text-slate-600">Avg Completion Rate</h3>
            <p className="text-2xl font-bold text-slate-900 mt-1">
              {avgCompletionRate.toFixed(1)}%
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
        <CardHeader>
          <CardTitle>Staff Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={staffPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis 
                  dataKey="first_name" 
                  stroke="#64748b" 
                  fontSize={12} 
                  tickFormatter={(name, index) => {
                    const staff = staffPerformance[index];
                    return `${name} ${staff.last_name}`;
                  }}
                />
                <YAxis stroke="#64748b" fontSize={12} tickFormatter={(value) => `$${value}`} />
                <Tooltip 
                  formatter={(value) => [`$${value}`, 'Revenue']}
                  labelFormatter={(label, payload) => {
                    if (payload && payload[0]) {
                      const staff = payload[0].payload;
                      return `${staff.first_name} ${staff.last_name}`;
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

      <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
        <CardHeader>
          <CardTitle>Staff Performance Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {staffPerformance.map((member, index) => (
              <div key={member.id} className="flex items-center justify-between p-4 rounded-lg bg-slate-50">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold">
                    {index + 1}
                  </div>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-indigo-500 flex items-center justify-center text-white font-medium">
                    {member.first_name[0]}{member.last_name[0]}
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">
                      {member.first_name} {member.last_name}
                    </h4>
                    <p className="text-sm text-slate-500">{member.role.replace('_', ' ')}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-900">${member.revenue.toFixed(0)}</p>
                  <p className="text-sm text-slate-500">
                    {member.appointments} appointments • {member.completionRate.toFixed(1)}% completion
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}