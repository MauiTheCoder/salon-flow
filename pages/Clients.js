
import React, { useState, useEffect } from "react";
import { Client } from "@/entities/all";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, Search, Users, Phone, Mail, Star, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { format, parseISO } from "date-fns";
import { useToast } from "@/components/ui/toast";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import ClientForm from "../components/clients/ClientForm";
import ClientDetails from "../components/clients/ClientDetails";

export default function ClientsPage() {
  const [clients, setClients] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const [editingClient, setEditingClient] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [deletingClient, setDeletingClient] = useState(null);
  const { addToast } = useToast();

  useEffect(() => {
    loadClients();
  }, []);

  const loadClients = async () => {
    setIsLoading(true);
    const data = await Client.list("-last_visit");
    setClients(data);
    setIsLoading(false);
  };

  const handleSubmit = async (clientData) => {
    try {
      if (editingClient) {
        await Client.update(editingClient.id, clientData);
        addToast('Client updated successfully', 'success');
      } else {
        await Client.create(clientData);
        addToast('Client created successfully', 'success');
      }
      setShowForm(false);
      setEditingClient(null);
      loadClients();
    } catch (error) {
      addToast('Failed to save client', 'error');
    }
  };

  const handleDeleteClient = async () => {
    if (deletingClient) {
      try {
        await Client.delete(deletingClient.id);
        if (selectedClient?.id === deletingClient.id) {
          setSelectedClient(null);
        }
        addToast('Client deleted successfully', 'success');
        setShowDeleteDialog(false);
        setDeletingClient(null);
        loadClients();
      } catch (error) {
        addToast('Failed to delete client', 'error');
      }
    }
  };

  const filteredClients = clients.filter(client =>
    `${client.first_name} ${client.last_name}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.phone?.includes(searchTerm)
  );

  const statusColors = {
    active: "bg-emerald-100 text-emerald-800",
    inactive: "bg-gray-100 text-gray-800",
    vip: "bg-amber-100 text-amber-800"
  };

  return (
    <div className="p-6 md:p-10 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Clean Page Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Clients
            </h1>
            <p className="text-slate-600 text-base">
              Manage your client database and relationships
            </p>
          </div>
          <Button
            onClick={() => setShowForm(true)}
            className="h-10 px-5 text-sm font-medium bg-black hover:bg-slate-800 text-white rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add client
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Client List */}
          <div className="lg:col-span-2">
            <Card className="bg-white/70 backdrop-blur-sm border-slate-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Clients ({filteredClients.length})
                  </CardTitle>
                </div>
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                  <Input
                    placeholder="Search clients by name, email, or phone..."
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
                  ) : filteredClients.length === 0 ? (
                    <div className="text-center py-16">
                      <Users className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-slate-900 mb-2">
                        {searchTerm ? "No clients found" : "No clients yet"}
                      </h3>
                      <p className="text-slate-500 mb-6 max-w-sm mx-auto">
                        {searchTerm
                          ? "Try adjusting your search terms"
                          : "Get started by adding your first client to the database"}
                      </p>
                      {!searchTerm && (
                        <Button
                          onClick={() => setShowForm(true)}
                          className="h-10 px-5 text-sm font-medium bg-black hover:bg-slate-800 text-white rounded-lg transition-colors"
                        >
                          <Plus className="w-4 h-4 mr-2" />
                          Add your first client
                        </Button>
                      )}
                    </div>
                  ) : (
                    filteredClients.map((client) => (
                      <div
                        key={client.id}
                        onClick={() => setSelectedClient(client)}
                        className="flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer transition-all duration-200 hover:shadow-md"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center text-white font-medium text-sm">
                            {client.first_name[0]}{client.last_name[0]}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-semibold text-slate-900">
                                {client.first_name} {client.last_name}
                              </h4>
                              {client.status === 'vip' && (
                                <Star className="w-4 h-4 text-amber-500" />
                              )}
                            </div>
                            <div className="flex items-center gap-4 text-sm text-slate-500">
                              {client.email && (
                                <span className="flex items-center gap-1">
                                  <Mail className="w-3 h-3" />
                                  {client.email}
                                </span>
                              )}
                              {client.phone && (
                                <span className="flex items-center gap-1">
                                  <Phone className="w-3 h-3" />
                                  {client.phone}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge className={statusColors[client.status]}>
                            {client.status}
                          </Badge>
                          {client.last_visit && (
                            <p className="text-xs text-slate-500 mt-1">
                              Last: {format(parseISO(client.last_visit), 'MMM d')}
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

          {/* Client Details Sidebar */}
          <div>
            <ClientDetails
              client={selectedClient}
              onEdit={(client) => {
                setEditingClient(client);
                setShowForm(true);
              }}
              onDelete={(client) => {
                setDeletingClient(client);
                setShowDeleteDialog(true);
              }}
            />
          </div>
        </div>

        {/* Client Form Modal */}
        {showForm && (
          <ClientForm
            client={editingClient}
            onSubmit={handleSubmit}
            onCancel={() => {
              setShowForm(false);
              setEditingClient(null);
            }}
          />
        )}

        {/* Delete Confirmation Dialog */}
        {showDeleteDialog && deletingClient && (
          <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 text-red-600">
                  <Trash2 className="w-5 h-5" />
                  Delete Client
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <p className="text-slate-600">
                  Are you sure you want to delete <strong>{deletingClient.first_name} {deletingClient.last_name}</strong>?
                  This action cannot be undone.
                </p>
                <div className="flex justify-end gap-3">
                  <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
                    Cancel
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={handleDeleteClient}
                    className="bg-red-600 hover:bg-red-700"
                  >
                    Delete Client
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
