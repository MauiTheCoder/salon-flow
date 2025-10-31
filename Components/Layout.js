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
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200 shadow-xl transform transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        {/* Sidebar Header */}
        <div className="border-b border-slate-200 p-6 bg-gradient-to-br from-indigo-600 to-purple-600">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
                <Scissors className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-white text-xl tracking-tight">SalonFlow</h2>
                <p className="text-xs text-indigo-100">Beauty & Wellness</p>
              </div>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-white hover:bg-white/20 p-2 rounded-lg transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Sidebar Content */}
        <div className="p-4 flex-1 overflow-y-auto">
          <div className="mb-6">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider px-3 py-4 mb-2">
              Navigation
            </p>
            <nav className="space-y-1.5">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = router.pathname === item.url;
                return (
                  <Link
                    key={item.title}
                    href={item.url}
                    className={`flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 group ${
                      isActive
                        ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/30'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-indigo-700'
                    }`}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-indigo-600'}`} />
                    <span className="font-semibold text-sm">{item.title}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="border-t border-slate-200 p-4 bg-slate-50">
          <div className="flex items-center gap-3 p-3 bg-white rounded-xl border border-slate-200 hover:border-indigo-300 transition-colors cursor-pointer">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md">
              SO
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-slate-900 text-sm truncate">Salon Owner</p>
              <p className="text-xs text-slate-500 truncate">owner@salonflow.com</p>
            </div>
            <Button variant="ghost" size="icon" className="text-slate-400 hover:text-indigo-600 hover:bg-indigo-50">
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
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {/* Simplified Header */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden hover:bg-slate-100 p-2.5 rounded-xl transition-all duration-200 hover:shadow-sm"
            >
              <Menu className="w-6 h-6 text-slate-600" />
            </button>
            <div className="hidden md:flex items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                <Input
                  placeholder="Search clients, appointments..."
                  className="pl-10 w-96 border-slate-300 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 rounded-xl"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="relative hover:bg-slate-100 rounded-xl">
              <Bell className="w-5 h-5 text-slate-600" />
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            </Button>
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
