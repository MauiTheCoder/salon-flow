import React, { useState, useEffect } from "react";
import { Staff } from "@/entities/all";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Plus, Search, UserCheck, Phone, Mail, Star, Trash2, Crown } from "lucide-react";
import { Badge } from "@/components/ui/badge";

import StaffForm from "../components/staff/StaffForm";
import StaffDetails from "../components/staff/StaffDetails";

export default function StaffPage() {
  const [staff, setStaff] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [editingStaff, setEditingStaff] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [deletingStaff, setDeletingStaff] = useState(null);

  useEffect(() => {
    loadStaff();
  }, []);

  const loadStaff = async () => {
    setIsLoading(true);
    const data = await Staff.list("first_name");
    setStaff(data);
    setIsLoading(false);
  };

  const handleSubmit = async (staffData) => {
    if (editingStaff) {
      await Staff.update(editingStaff.id, staffData);
    } else {
      await Staff.create(staffData);
    }
    setShowForm(false);
    setEditingStaff(null);
    loadStaff();
  };

  const handleDeleteStaff = async () => {
    if (deletingStaff) {
      await Staff.delete(deletingStaff.id);
      if (selectedStaff?.id === deletingStaff.id) {
        setSelectedStaff(null);
      }
      setShowDeleteDialog(false);
      setDeletingStaff(null);
      loadStaff();
    }
  };

  const filteredStaff = staff.filter(member =>
    `${member.first_name} ${member.last_name}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.role?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.phone?.includes(searchTerm)
  );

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
    <div className="p-6 md:p-10 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Staff
            </h1>
            <p className="text-slate-600 text-base">
              Manage your team and schedules
            </p>
          </div>
          <Button
            onClick={() => setShowForm(true)}
            className="h-10 px-5 text-sm font-medium bg-black hover:bg-slate-800 text-white rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add staff
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Staff List */}
          <div className="lg:col-span-2">
            <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <UserCheck className="w-5 h-5" />
                    Team Members ({filteredStaff.length})
                  </CardTitle>
                </div>
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                  <Input
                    placeholder="Search staff by name, email, role, or phone..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {isLoading ? (
                    Array(6).fill(0).map((_, i) => (
                      <div key={i} className="flex items-center space-x-4 p-4">
                        <Skeleton className="w-12 h-12 rounded-full" />
                        <div className="flex-1 space-y-2">
                          <Skeleton className="h-4 w-32" />
                          <Skeleton className="h-3 w-48" />
                        </div>
                        <Skeleton className="h-6 w-16" />
                      </div>
                    ))
                  ) : filteredStaff.length === 0 ? (
                    <div className="text-center py-16">
                      <UserCheck className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-slate-900 mb-2">
                        {searchTerm ? "No staff found" : "No team members yet"}
                      </h3>
                      <p className="text-slate-500 mb-6 max-w-sm mx-auto">
                        {searchTerm
                          ? "Try adjusting your search terms"
                          : "Build your team by adding your first staff member"}
                      </p>
                      {!searchTerm && (
                        <Button
                          onClick={() => setShowForm(true)}
                          className="h-10 px-5 text-sm font-medium bg-black hover:bg-slate-800 text-white rounded-lg transition-colors"
                        >
                          <Plus className="w-4 h-4 mr-2" />
                          Add your first team member
                        </Button>
                      )}
                    </div>
                  ) : (
                    filteredStaff.map((member) => (
                      <div 
                        key={member.id}
                        onClick={() => setSelectedStaff(member)}
                        className="flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer transition-all duration-200 hover:shadow-md"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center text-white font-medium text-sm relative">
                            {member.first_name[0]}{member.last_name[0]}
                            {member.role === 'manager' && (
                              <Crown className="w-3 h-3 absolute -top-1 -right-1 text-amber-400" />
                            )}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-semibold text-slate-900">
                                {member.first_name} {member.last_name}
                              </h4>
                              {!member.is_active && (
                                <Badge variant="secondary" className="text-xs">Inactive</Badge>
                              )}
                            </div>
                            <div className="flex items-center gap-4 text-sm text-slate-500">
                              {member.email && (
                                <span className="flex items-center gap-1">
                                  <Mail className="w-3 h-3" />
                                  {member.email}
                                </span>
                              )}
                              {member.phone && (
                                <span className="flex items-center gap-1">
                                  <Phone className="w-3 h-3" />
                                  {member.phone}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge className={roleColors[member.role]}>
                            {member.role.replace('_', ' ')}
                          </Badge>
                          {member.hourly_rate && (
                            <p className="text-xs text-slate-500 mt-1">
                              ${member.hourly_rate}/hr
                            </p>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Staff Details Sidebar */}
          <div>
            <StaffDetails 
              staff={selectedStaff}
              onEdit={(staff) => {
                setEditingStaff(staff);
                setShowForm(true);
              }}
              onDelete={(staff) => {
                setDeletingStaff(staff);
                setShowDeleteDialog(true);
              }}
            />
          </div>
        </div>

        {/* Staff Form Modal */}
        {showForm && (
          <StaffForm
            staff={editingStaff}
            onSubmit={handleSubmit}
            onCancel={() => {
              setShowForm(false);
              setEditingStaff(null);
            }}
          />
        )}

        {/* Delete Confirmation Dialog */}
        {showDeleteDialog && deletingStaff && (
          <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 text-red-600">
                  <Trash2 className="w-5 h-5" />
                  Remove Staff Member
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <p className="text-slate-600">
                  Are you sure you want to remove <strong>{deletingStaff.first_name} {deletingStaff.last_name}</strong> from your team? 
                  This action cannot be undone and will affect any scheduled appointments.
                </p>
                <div className="flex justify-end gap-3">
                  <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
                    Cancel
                  </Button>
                  <Button 
                    variant="destructive" 
                    onClick={handleDeleteStaff}
                    className="bg-red-600 hover:bg-red-700"
                  >
                    Remove Staff Member
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  );
}