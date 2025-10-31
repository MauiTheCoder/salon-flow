import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import {
  Calendar,
  Users,
  Scissors,
  UserCheck,
  BarChart3,
  Settings,
  Home,
  Bell,
  Search,
  Menu,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const navigationItems = [
  { title: "Dashboard", url: "/Dashboard", icon: Home },
  { title: "Calendar", url: "/Calendar", icon: Calendar },
  { title: "Appointments", url: "/Appointments", icon: UserCheck },
  { title: "Clients", url: "/Clients", icon: Users },
  { title: "Services", url: "/Services", icon: Scissors },
  { title: "Staff", url: "/Staff", icon: UserCheck },
  { title: "Analytics", url: "/Analytics", icon: BarChart3 }
];

export default function Layout({ children }) {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex w-full bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white/80 backdrop-blur-sm border-r border-slate-200 transform transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        {/* Sidebar Header */}
        <div className="border-b border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <Scissors className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-slate-900 text-lg">SalonFlow</h2>
                <p className="text-xs text-slate-500">Beauty & Wellness</p>
              </div>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden">
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Sidebar Content */}
        <div className="p-3 flex-1 overflow-y-auto">
          <div className="mb-6">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-3 py-3">
              Main Menu
            </p>
            <nav className="space-y-1">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = router.pathname === item.url;
                return (
                  <Link
                    key={item.title}
                    href={item.url}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                      isActive
                        ? 'bg-indigo-100 text-indigo-700 shadow-sm'
                        : 'text-slate-700 hover:bg-indigo-50 hover:text-indigo-700'
                    }`}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.title}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-3 py-3">
              Quick Actions
            </p>
            <div className="px-3 space-y-3">
              <Button
                size="sm"
                className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white shadow-lg"
              >
                <Calendar className="w-4 h-4 mr-2" />
                Book Appointment
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="w-full border-slate-200 hover:bg-slate-50"
              >
                <Users className="w-4 h-4 mr-2" />
                Add Client
              </Button>
            </div>
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="border-t border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full flex items-center justify-center text-white font-medium text-sm">
              A
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-slate-900 text-sm truncate">Salon Owner</p>
              <p className="text-xs text-slate-500 truncate">Premium Account</p>
            </div>
            <Button variant="ghost" size="icon" className="text-slate-400 hover:text-slate-600">
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-screen">
        {/* Header */}
        <header className="bg-white/90 backdrop-blur-sm border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden hover:bg-slate-100 p-2 rounded-lg transition-colors duration-200"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="hidden md:flex items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                <Input
                  placeholder="Search clients, appointments..."
                  className="pl-10 w-80 border-slate-200 focus:border-indigo-300 focus:ring-indigo-200"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5 text-slate-600" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs"></span>
            </Button>
            <div className="hidden sm:block text-right">
              <p className="font-semibold text-slate-900 text-sm">Today's Revenue</p>
              <p className="text-indigo-600 font-bold text-lg">$0.00</p>
            </div>
          </div>
        </header>

        {/* Main content area */}
        <div className="flex-1 overflow-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
