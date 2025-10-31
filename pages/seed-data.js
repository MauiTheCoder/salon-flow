import React, { useState, useEffect } from 'react';
import { sampleClients, sampleStaff, sampleServices, generateSampleAppointments } from '../utils/seedData';
import { Client, Staff, Service, Appointment } from '@/entities/all';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { CheckCircle, AlertCircle, Database, Trash2 } from 'lucide-react';

export default function SeedData() {
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [seeded, setSeeded] = useState(false);
  const [existing, setExisting] = useState({
    hasClients: false,
    hasStaff: false,
    hasServices: false,
    hasAppointments: false
  });

  const checkExistingData = () => {
    if (typeof window === 'undefined') return {
      hasClients: false,
      hasStaff: false,
      hasServices: false,
      hasAppointments: false
    };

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

  useEffect(() => {
    setExisting(checkExistingData());
  }, []);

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
      setExisting(checkExistingData());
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
      setExisting({
        hasClients: false,
        hasStaff: false,
        hasServices: false,
        hasAppointments: false
      });
    }
  };

  const hasData = existing.hasClients || existing.hasStaff || existing.hasServices || existing.hasAppointments;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <Card className="shadow-xl border-0 overflow-hidden">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-10 text-white">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                <Database className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <h1 className="text-4xl font-bold mb-2">Database Seeding</h1>
                <p className="text-indigo-100 text-lg leading-relaxed">
                  Populate your application with realistic sample data for development and testing purposes
                </p>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="px-8 py-8">{hasData && (
            <div className="mb-8 p-5 bg-amber-50 border-l-4 border-amber-400 rounded-r-lg shadow-sm">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-6 h-6 text-amber-600 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <h3 className="font-bold text-amber-900 text-lg mb-2">Existing Data Detected</h3>
                  <p className="text-amber-800 mb-3 leading-relaxed">
                    The following data already exists in your database:
                  </p>
                  <ul className="text-amber-900 mb-3 space-y-1.5 ml-1">
                    {existing.hasClients && <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-amber-600 rounded-full"></span>Clients</li>}
                    {existing.hasStaff && <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-amber-600 rounded-full"></span>Staff</li>}
                    {existing.hasServices && <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-amber-600 rounded-full"></span>Services</li>}
                    {existing.hasAppointments && <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-amber-600 rounded-full"></span>Appointments</li>}
                  </ul>
                  <p className="text-amber-800 font-semibold">
                    ⚠️ Seeding will replace all existing data
                  </p>
                </div>
              </div>
            </div>
          )}

            {/* What Will Be Created */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-5 flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-green-600" />
                Sample Data Overview
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-blue-600 font-bold text-lg">6</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-1">Sample Clients</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">With realistic profiles and purchase history</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-purple-600 font-bold text-lg">4</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-1">Staff Members</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">With different roles and working schedules</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-green-600 font-bold text-lg">10</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-1">Service Offerings</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">Across haircut, coloring, and beauty categories</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-indigo-600 font-bold text-lg">100+</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-1">Appointments</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">Spanning past 30 days and next 14 days</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Status Messages */}
            {status && (
              <div className={`mb-8 p-6 rounded-xl shadow-sm border-l-4 ${
                status.includes('✅')
                  ? 'bg-green-50 border-green-500 text-green-900'
                  : status.includes('❌')
                  ? 'bg-red-50 border-red-500 text-red-900'
                  : status.includes('🗑️')
                  ? 'bg-slate-50 border-slate-400 text-slate-900'
                  : 'bg-blue-50 border-blue-500 text-blue-900'
              }`}>
                <pre className="whitespace-pre-wrap font-medium text-base leading-relaxed">{status}</pre>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={seedDatabase}
                disabled={loading}
                className="flex-1 h-14 text-base font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin mr-3" />
                    Seeding Database...
                  </>
                ) : (
                  <>
                    <Database className="w-5 h-5 mr-3" />
                    Seed Database
                  </>
                )}
              </Button>

              <Button
                onClick={clearDatabase}
                disabled={loading}
                variant="outline"
                className="h-14 text-base font-semibold border-2 border-red-300 text-red-600 hover:bg-red-50 hover:border-red-400 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed px-8"
              >
                <Trash2 className="w-5 h-5 mr-3" />
                Clear All Data
              </Button>
            </div>

            {/* Success Link */}
            {seeded && (
              <div className="mt-8 text-center p-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-200">
                <p className="text-slate-700 mb-3 font-medium">Database seeding completed successfully!</p>
                <a
                  href="/Dashboard"
                  className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-semibold text-lg transition-colors"
                >
                  Go to Dashboard
                  <span className="text-xl">→</span>
                </a>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
