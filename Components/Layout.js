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
    <div className="min-h-screen flex w-full bg-white">
      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        {/* Sidebar Header */}
        <div className="border-b border-slate-200 px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                <Scissors className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-black text-lg tracking-tight">SalonFlow</h2>
              </div>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-black hover:bg-slate-100 p-2 rounded-lg transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Sidebar Content */}
        <div className="py-6 flex-1 overflow-y-auto">
          <nav className="space-y-1 px-3">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = router.pathname === item.url;
              return (
                <Link
                  key={item.title}
                  href={item.url}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                    isActive
                      ? 'bg-black text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-600'}`} />
                  <span className="font-medium text-sm">{item.title}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="border-t border-slate-200 p-4">
          <div className="flex items-center gap-3 px-3 py-2 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer">
            <div className="w-9 h-9 bg-slate-900 rounded-full flex items-center justify-center text-white font-semibold text-sm">
              SO
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-slate-900 text-sm truncate">Salon Owner</p>
              <p className="text-xs text-slate-500 truncate">owner@salonflow.com</p>
            </div>
            <Settings className="w-4 h-4 text-slate-400" />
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
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden bg-slate-50">
        {/* Clean Minimal Header */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden hover:bg-slate-100 p-2 rounded-lg transition-colors"
            >
              <Menu className="w-5 h-5 text-slate-900" />
            </button>
            <div className="hidden md:flex items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                <Input
                  placeholder="Search clients, appointments..."
                  className="pl-10 w-80 bg-slate-50 border-slate-200 focus:border-slate-300 focus:bg-white rounded-lg text-sm"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="relative hover:bg-slate-100 p-2 rounded-lg transition-colors">
              <Bell className="w-5 h-5 text-slate-700" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-black rounded-full"></span>
            </button>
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
