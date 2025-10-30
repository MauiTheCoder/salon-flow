import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { TrendingUp } from "lucide-react";

const colorVariants = {
  emerald: "from-emerald-500 to-emerald-600 text-emerald-600",
  blue: "from-blue-500 to-blue-600 text-blue-600", 
  purple: "from-purple-500 to-purple-600 text-purple-600",
  orange: "from-orange-500 to-orange-600 text-orange-600"
};

export default function StatsOverview({ title, value, icon: Icon, trend, color, isLoading }) {
  if (isLoading) {
    return (
      <Card className="overflow-hidden bg-white/70 backdrop-blur-sm border-slate-200">
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-8 w-16" />
              <Skeleton className="h-3 w-20" />
            </div>
            <Skeleton className="w-12 h-12 rounded-xl" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 bg-white/70 backdrop-blur-sm border-slate-200 group">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-slate-600">{title}</p>
            <h3 className="text-3xl font-bold text-slate-900">{value}</h3>
            {trend && (
              <div className="flex items-center text-sm text-slate-500">
                <TrendingUp className="w-4 h-4 mr-1 text-emerald-500" />
                {trend}
              </div>
            )}
          </div>
          <div className={`p-3 rounded-xl bg-gradient-to-br ${colorVariants[color]} bg-opacity-10 group-hover:scale-110 transition-transform duration-300`}>
            <Icon className={`w-6 h-6 ${colorVariants[color].split(' ')[2]}`} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}