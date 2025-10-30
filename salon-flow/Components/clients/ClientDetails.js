import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Pencil, Phone, Mail, Calendar, Star, DollarSign, Trash2 } from "lucide-react";
import { format, parseISO } from "date-fns";

export default function ClientDetails({ client, onEdit, onDelete }) {
  if (!client) {
    return (
      <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
        <CardContent className="p-8 text-center">
          <Star className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-500">Select a client to view details</p>
        </CardContent>
      </Card>
    );
  }

  const statusColors = {
    active: "bg-emerald-100 text-emerald-800",
    inactive: "bg-gray-100 text-gray-800",
    vip: "bg-amber-100 text-amber-800"
  };

  return (
    <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-bold text-slate-900">Client Details</CardTitle>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => onEdit(client)}
            >
              <Pencil className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => onDelete(client)}
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Client Avatar and Basic Info */}
        <div className="text-center">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
            {client.first_name[0]}{client.last_name[0]}
          </div>
          <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2 justify-center">
            {client.first_name} {client.last_name}
            {client.status === 'vip' && <Star className="w-5 h-5 text-amber-500" />}
          </h3>
          <Badge className={`${statusColors[client.status]} mt-2`}>
            {client.status.toUpperCase()}
          </Badge>
        </div>

        {/* Contact Information */}
        <div className="space-y-3">
          <h4 className="font-semibold text-slate-900">Contact Information</h4>
          {client.email && (
            <div className="flex items-center gap-3 text-sm">
              <Mail className="w-4 h-4 text-slate-400" />
              <span className="text-slate-600">{client.email}</span>
            </div>
          )}
          {client.phone && (
            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-4 h-4 text-slate-400" />
              <span className="text-slate-600">{client.phone}</span>
            </div>
          )}
          {client.date_of_birth && (
            <div className="flex items-center gap-3 text-sm">
              <Calendar className="w-4 h-4 text-slate-400" />
              <span className="text-slate-600">
                {format(parseISO(client.date_of_birth), 'MMM d, yyyy')}
              </span>
            </div>
          )}
        </div>

        {/* Client Stats */}
        <div className="space-y-3">
          <h4 className="font-semibold text-slate-900">Client Statistics</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 rounded-lg bg-slate-50">
              <p className="text-xs text-slate-500">Total Spent</p>
              <p className="text-lg font-bold text-slate-900">${(client.total_spent || 0).toFixed(2)}</p>
            </div>
            <div className="text-center p-3 rounded-lg bg-slate-50">
              <p className="text-xs text-slate-500">Last Visit</p>
              <p className="text-sm font-medium text-slate-900">
                {client.last_visit ? format(parseISO(client.last_visit), 'MMM d') : 'Never'}
              </p>
            </div>
          </div>
        </div>

        {/* Notes */}
        {client.notes && (
          <div className="space-y-2">
            <h4 className="font-semibold text-slate-900">Notes</h4>
            <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg">
              {client.notes}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}