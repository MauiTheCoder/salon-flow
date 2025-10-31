import React, { useState } from 'react';
import { sampleClients, sampleStaff, sampleServices, generateSampleAppointments } from '../utils/seedData';
import { Client, Staff, Service, Appointment } from '@/entities/all';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { CheckCircle, AlertCircle, Database, Trash2 } from 'lucide-react';

export default function SeedData() {
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [seeded, setSeeded] = useState(false);

  const checkExistingData = () => {
    const clients = localStorage.getItem('Client');
    const staff = localStorage.getItem('Staff');
    const services = localStorage.getItem('Service');
    const appointments = localStorage.getItem('Appointment');

    return {
      hasClients: clients && JSON.parse(clients).length > 0,
      hasStaff: staff && JSON.parse(staff).length > 0,
      hasServices: services && JSON.parse(services).length > 0,
      hasAppointments: appointments && JSON.parse(appointments).length > 0
    };
  };

  const seedDatabase = async () => {
    setLoading(true);
    setStatus('Starting database seeding...');

    try {
      // Clear existing data
      setStatus('Clearing existing data...');
      localStorage.removeItem('Client');
      localStorage.removeItem('Staff');
      localStorage.removeItem('Service');
      localStorage.removeItem('Appointment');

      // Seed clients
      setStatus('Creating sample clients...');
      const createdClients = await Client.bulkCreate(sampleClients);
      console.log(`Created ${createdClients.length} clients`);

      // Seed staff
      setStatus('Creating sample staff...');
      const createdStaff = await Staff.bulkCreate(sampleStaff);
      console.log(`Created ${createdStaff.length} staff members`);

      // Seed services
      setStatus('Creating sample services...');
      const createdServices = await Service.bulkCreate(sampleServices);
      console.log(`Created ${createdServices.length} services`);

      // Generate and seed appointments
      setStatus('Generating sample appointments...');
      const appointments = generateSampleAppointments(createdClients, createdStaff, createdServices);

      setStatus('Creating sample appointments...');
      const createdAppointments = await Appointment.bulkCreate(appointments);
      console.log(`Created ${createdAppointments.length} appointments`);

      setStatus(`✅ Successfully seeded database with:
        • ${createdClients.length} clients
        • ${createdStaff.length} staff members
        • ${createdServices.length} services
        • ${createdAppointments.length} appointments`);

      setSeeded(true);
    } catch (error) {
      console.error('Error seeding database:', error);
      setStatus(`❌ Error seeding database: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const clearDatabase = () => {
    if (confirm('Are you sure you want to clear all data? This cannot be undone.')) {
      localStorage.removeItem('Client');
      localStorage.removeItem('Staff');
      localStorage.removeItem('Service');
      localStorage.removeItem('Appointment');
      setStatus('🗑️ All data cleared from localStorage');
      setSeeded(false);
    }
  };

  const existing = checkExistingData();
  const hasData = existing.hasClients || existing.hasStaff || existing.hasServices || existing.hasAppointments;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <Card className="p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Database className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Seed Database</h1>
              <p className="text-slate-600">Populate your application with sample data for testing</p>
            </div>
          </div>

          {hasData && (
            <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-yellow-900">Existing Data Detected</h3>
                  <p className="text-sm text-yellow-800 mt-1">
                    The following data already exists in your database:
                  </p>
                  <ul className="text-sm text-yellow-800 mt-2 space-y-1">
                    {existing.hasClients && <li>• Clients</li>}
                    {existing.hasStaff && <li>• Staff</li>}
                    {existing.hasServices && <li>• Services</li>}
                    {existing.hasAppointments && <li>• Appointments</li>}
                  </ul>
                  <p className="text-sm text-yellow-800 mt-2">
                    Seeding will replace all existing data.
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-4">
            <div className="bg-slate-50 p-6 rounded-lg">
              <h2 className="font-semibold text-slate-900 mb-3">What will be created:</h2>
              <ul className="space-y-2 text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>6 sample clients with realistic data</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>4 staff members with different roles and schedules</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>10 service offerings across different categories</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>100+ appointments spanning past 30 days and next 14 days</span>
                </li>
              </ul>
            </div>

            {status && (
              <div className={`p-4 rounded-lg ${
                status.includes('✅')
                  ? 'bg-green-50 border border-green-200 text-green-800'
                  : status.includes('❌')
                  ? 'bg-red-50 border border-red-200 text-red-800'
                  : status.includes('🗑️')
                  ? 'bg-slate-50 border border-slate-200 text-slate-800'
                  : 'bg-blue-50 border border-blue-200 text-blue-800'
              }`}>
                <pre className="whitespace-pre-wrap font-mono text-sm">{status}</pre>
              </div>
            )}

            <div className="flex gap-3">
              <Button
                onClick={seedDatabase}
                disabled={loading}
                className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Seeding...
                  </>
                ) : (
                  <>
                    <Database className="w-4 h-4 mr-2" />
                    Seed Database
                  </>
                )}
              </Button>

              <Button
                onClick={clearDatabase}
                disabled={loading}
                variant="outline"
                className="border-red-300 text-red-600 hover:bg-red-50"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Clear All Data
              </Button>
            </div>

            {seeded && (
              <div className="text-center pt-4">
                <a
                  href="/Dashboard"
                  className="text-indigo-600 hover:text-indigo-700 font-medium underline"
                >
                  Go to Dashboard →
                </a>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
