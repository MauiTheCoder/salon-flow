
import React, { useState, useEffect } from "react";
import { Service } from "@/entities/all";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Plus, Scissors, Clock, DollarSign, Trash2 } from "lucide-react";

import ServiceForm from "../components/services/ServiceForm";

export default function ServicesPage() {
  const [services, setServices] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [deletingService, setDeletingService] = useState(null);

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    setIsLoading(true);
    const data = await Service.list("name");
    setServices(data);
    setIsLoading(false);
  };

  const handleSubmit = async (serviceData) => {
    if (editingService) {
      await Service.update(editingService.id, serviceData);
    } else {
      await Service.create(serviceData);
    }
    setShowForm(false);
    setEditingService(null);
    loadServices();
  };

  const handleDeleteService = async () => {
    if (deletingService) {
      await Service.delete(deletingService.id);
      setShowDeleteDialog(false);
      setDeletingService(null);
      loadServices();
    }
  };

  const categoryColors = {
    haircut: "bg-blue-100 text-blue-800",
    coloring: "bg-purple-100 text-purple-800",
    styling: "bg-pink-100 text-pink-800",
    facial: "bg-green-100 text-green-800",
    massage: "bg-indigo-100 text-indigo-800",
    manicure: "bg-red-100 text-red-800",
    pedicure: "bg-orange-100 text-orange-800",
    waxing: "bg-yellow-100 text-yellow-800",
    eyebrows: "bg-cyan-100 text-cyan-800",
    makeup: "bg-rose-100 text-rose-800",
    other: "bg-gray-100 text-gray-800"
  };

  return (
    <div className="p-6 md:p-10 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Services
            </h1>
            <p className="text-slate-600 text-base">
              Manage your service offerings and pricing
            </p>
          </div>
          <Button
            onClick={() => setShowForm(true)}
            className="h-10 px-5 text-sm font-medium bg-black hover:bg-slate-800 text-white rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add service
          </Button>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array(6).fill(0).map((_, i) => (
              <Card key={i} className="bg-white/70 backdrop-blur-sm border-slate-200">
                <CardHeader>
                  <div className="space-y-2">
                    <div className="h-5 bg-slate-200 rounded w-3/4 animate-pulse" />
                    <div className="h-4 bg-slate-200 rounded w-1/2 animate-pulse" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="h-4 bg-slate-200 rounded w-full animate-pulse" />
                    <div className="h-4 bg-slate-200 rounded w-2/3 animate-pulse" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : services.length === 0 ? (
          <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
            <CardContent className="text-center py-16">
              <Scissors className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                No services yet
              </h3>
              <p className="text-slate-500 mb-6 max-w-sm mx-auto">
                Create your service catalog to start booking appointments
              </p>
              <Button
                onClick={() => setShowForm(true)}
                className="h-10 px-5 text-sm font-medium bg-black hover:bg-slate-800 text-white rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add your first service
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
            <Card 
              key={service.id}
              className="bg-white/70 backdrop-blur-sm border-slate-200 hover:shadow-lg transition-all duration-300 group"
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {service.name}
                    </CardTitle>
                    <Badge className={categoryColors[service.category] + " mt-2"}>
                      {service.category.replace('_', ' ')}
                    </Badge>
                  </div>
                  <div className="flex opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        setEditingService(service);
                        setShowForm(true);
                      }}
                    >
                      <Scissors className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        setDeletingService(service);
                        setShowDeleteDialog(true);
                      }}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-slate-600 text-sm line-clamp-2">
                  {service.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Clock className="w-4 h-4" />
                    <span>{service.duration} min</span>
                  </div>
                  <div className="flex items-center gap-2 text-lg font-bold text-slate-900">
                    <DollarSign className="w-5 h-5" />
                    <span>{service.price}</span>
                  </div>
                </div>

                {!service.is_active && (
                  <Badge variant="secondary" className="w-full justify-center">
                    Inactive
                  </Badge>
                )}
              </CardContent>
            </Card>
            ))}
          </div>
        )}

        {showForm && (
          <ServiceForm
            service={editingService}
            onSubmit={handleSubmit}
            onCancel={() => {
              setShowForm(false);
              setEditingService(null);
            }}
          />
        )}

        {showDeleteDialog && deletingService && (
          <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 text-red-600">
                  <Trash2 className="w-5 h-5" />
                  Delete Service
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <p className="text-slate-600">
                  Are you sure you want to delete the service <strong>{deletingService.name}</strong>? 
                  This action cannot be undone and may affect past or future appointments.
                </p>
                <div className="flex justify-end gap-3">
                  <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
                    Cancel
                  </Button>
                  <Button 
                    variant="destructive" 
                    onClick={handleDeleteService}
                    className="bg-red-600 hover:bg-red-700"
                  >
                    Delete Service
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
