import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Pencil, Phone, Mail, DollarSign, Clock, Star, Trash2, Crown, Users } from "lucide-react";

export default function StaffDetails({ staff, onEdit, onDelete }) {
  if (!staff) {
    return (
      <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
        <CardContent className="p-8 text-center">
          <Users className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-500">Select a staff member to view details</p>
        </CardContent>
      </Card>
    );
  }

  const roleColors = {
    stylist: "bg-purple-100 text-purple-800",
    colorist: "bg-pink-100 text-pink-800",
    esthetician: "bg-green-100 text-green-800",
    massage_therapist: "bg-blue-100 text-blue-800",
    nail_technician: "bg-orange-100 text-orange-800",
    manager: "bg-indigo-100 text-indigo-800",
    receptionist: "bg-cyan-100 text-cyan-800"
  };

  return (
    <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-bold text-slate-900">Staff Details</CardTitle>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => onEdit(staff)}
            >
              <Pencil className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => onDelete(staff)}
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Staff Avatar and Basic Info */}
        <div className="text-center">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-400 to-indigo-500 flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4 relative">
            {staff.first_name[0]}{staff.last_name[0]}
            {staff.role === 'manager' && (
              <Crown className="w-5 h-5 absolute -top-2 -right-2 text-amber-400 bg-white rounded-full p-0.5" />
            )}
          </div>
          <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2 justify-center">
            {staff.first_name} {staff.last_name}
            {staff.role === 'manager' && <Crown className="w-5 h-5 text-amber-500" />}
          </h3>
          <Badge className={`${roleColors[staff.role]} mt-2`}>
            {staff.role.replace('_', ' ').toUpperCase()}
          </Badge>
          {!staff.is_active && (
            <Badge variant="secondary" className="ml-2 mt-2">
              Inactive
            </Badge>
          )}
        </div>

        {/* Contact Information */}
        <div className="space-y-3">
          <h4 className="font-semibold text-slate-900">Contact Information</h4>
          {staff.email && (
            <div className="flex items-center gap-3 text-sm">
              <Mail className="w-4 h-4 text-slate-400" />
              <span className="text-slate-600">{staff.email}</span>
            </div>
          )}
          {staff.phone && (
            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-4 h-4 text-slate-400" />
              <span className="text-slate-600">{staff.phone}</span>
            </div>
          )}
        </div>

        {/* Compensation */}
        {(staff.hourly_rate || staff.commission_rate) && (
          <div className="space-y-3">
            <h4 className="font-semibold text-slate-900">Compensation</h4>
            <div className="grid grid-cols-2 gap-4">
              {staff.hourly_rate && (
                <div className="text-center p-3 rounded-lg bg-slate-50">
                  <p className="text-xs text-slate-500">Hourly Rate</p>
                  <p className="text-lg font-bold text-slate-900">${staff.hourly_rate}</p>
                </div>
              )}
              {staff.commission_rate && (
                <div className="text-center p-3 rounded-lg bg-slate-50">
                  <p className="text-xs text-slate-500">Commission</p>
                  <p className="text-lg font-bold text-slate-900">{staff.commission_rate}%</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Specialties */}
        {staff.specialties && staff.specialties.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-semibold text-slate-900">Specialties</h4>
            <div className="flex flex-wrap gap-2">
              {staff.specialties.map((specialty, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  <Star className="w-3 h-3 mr-1" />
                  {specialty.replace('_', ' ')}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Working Hours */}
        {staff.working_hours && (
          <div className="space-y-3">
            <h4 className="font-semibold text-slate-900 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Schedule
            </h4>
            <div className="space-y-2 text-sm">
              {Object.entries(staff.working_hours).map(([day, hours]) => (
                <div key={day} className="flex justify-between items-center py-1">
                  <span className="capitalize text-slate-600">{day}</span>
                  <span className="text-slate-900 font-medium">
                    {hours?.start && hours?.end ? `${hours.start} - ${hours.end}` : 'Off'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}