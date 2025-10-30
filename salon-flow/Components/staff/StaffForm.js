import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { UserPlus, Clock } from "lucide-react";

const ROLES = [
  "stylist", "colorist", "esthetician", "massage_therapist", 
  "nail_technician", "manager", "receptionist"
];

const SPECIALTIES = [
  "haircut", "coloring", "styling", "facial", "massage", 
  "manicure", "pedicure", "waxing", "eyebrows", "makeup"
];

const WEEKDAYS = [
  "monday", "tuesday", "wednesday", "thursday", 
  "friday", "saturday", "sunday"
];

export default function StaffForm({ staff, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(staff || {
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    role: "stylist",
    specialties: [],
    hourly_rate: 0,
    commission_rate: 0,
    working_hours: {},
    is_active: true
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      hourly_rate: parseFloat(formData.hourly_rate) || 0,
      commission_rate: parseFloat(formData.commission_rate) || 0
    });
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSpecialtyToggle = (specialty) => {
    const currentSpecialties = formData.specialties || [];
    if (currentSpecialties.includes(specialty)) {
      handleChange('specialties', currentSpecialties.filter(s => s !== specialty));
    } else {
      handleChange('specialties', [...currentSpecialties, specialty]);
    }
  };

  const handleWorkingHoursChange = (day, type, value) => {
    const currentHours = formData.working_hours || {};
    const dayHours = currentHours[day] || {};
    handleChange('working_hours', {
      ...currentHours,
      [day]: { ...dayHours, [type]: value }
    });
  };

  return (
    <Dialog open={true} onOpenChange={onCancel}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <UserPlus className="w-5 h-5" />
            {staff ? 'Edit Staff Member' : 'Add New Staff Member'}
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="first_name">First Name *</Label>
              <Input
                id="first_name"
                value={formData.first_name}
                onChange={(e) => handleChange('first_name', e.target.value)}
                placeholder="First name"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="last_name">Last Name *</Label>
              <Input
                id="last_name"
                value={formData.last_name}
                onChange={(e) => handleChange('last_name', e.target.value)}
                placeholder="Last name"
                required
              />
            </div>
          </div>

          {/* Contact Information */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="staff@salon.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                placeholder="+1 (555) 123-4567"
              />
            </div>
          </div>

          {/* Role and Status */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="role">Role *</Label>
              <Select value={formData.role} onValueChange={(value) => handleChange('role', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  {ROLES.map((role) => (
                    <SelectItem key={role} value={role}>
                      {role.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="is_active">Employment Status</Label>
              <div className="flex items-center space-x-2 pt-2">
                <Switch
                  id="is_active"
                  checked={formData.is_active}
                  onCheckedChange={(checked) => handleChange('is_active', checked)}
                />
                <span className="text-sm text-slate-600">
                  {formData.is_active ? 'Active Employee' : 'Inactive'}
                </span>
              </div>
            </div>
          </div>

          {/* Compensation */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="hourly_rate">Hourly Rate ($)</Label>
              <Input
                id="hourly_rate"
                type="number"
                min="0"
                step="0.01"
                value={formData.hourly_rate}
                onChange={(e) => handleChange('hourly_rate', e.target.value)}
                placeholder="25.00"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="commission_rate">Commission Rate (%)</Label>
              <Input
                id="commission_rate"
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={formData.commission_rate}
                onChange={(e) => handleChange('commission_rate', e.target.value)}
                placeholder="40"
              />
            </div>
          </div>

          {/* Specialties */}
          <div className="space-y-3">
            <Label>Specialties</Label>
            <div className="grid grid-cols-3 gap-3">
              {SPECIALTIES.map((specialty) => (
                <div key={specialty} className="flex items-center space-x-2">
                  <Checkbox
                    id={specialty}
                    checked={(formData.specialties || []).includes(specialty)}
                    onCheckedChange={() => handleSpecialtyToggle(specialty)}
                  />
                  <Label htmlFor={specialty} className="text-sm">
                    {specialty.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Working Hours */}
          <div className="space-y-3">
            <Label className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Working Hours
            </Label>
            <div className="space-y-3">
              {WEEKDAYS.map((day) => (
                <div key={day} className="grid grid-cols-4 gap-3 items-center">
                  <Label className="capitalize">{day}</Label>
                  <Input
                    type="time"
                    value={formData.working_hours?.[day]?.start || ''}
                    onChange={(e) => handleWorkingHoursChange(day, 'start', e.target.value)}
                    placeholder="Start time"
                  />
                  <Input
                    type="time"
                    value={formData.working_hours?.[day]?.end || ''}
                    onChange={(e) => handleWorkingHoursChange(day, 'end', e.target.value)}
                    placeholder="End time"
                  />
                  <span className="text-sm text-slate-500">
                    {formData.working_hours?.[day]?.start && formData.working_hours?.[day]?.end ? 
                      'Working' : 'Day off'
                    }
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="submit" className="bg-indigo-600 hover:bg-indigo-700">
              {staff ? 'Update Staff Member' : 'Add Staff Member'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}