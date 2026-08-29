import React from "react";
import Link from "next/link";
import { 
  Activity, 
  LayoutDashboard, 
  MessageSquare, 
  MapPin, 
  Utensils, 
  HeartPulse, 
  Droplet, 
  Smile, 
  ClipboardList, 
  User, 
  Settings,
  LogOut,
  Menu
} from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const navItems = [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { label: "AI Health Assistant", href: "/ai-assistant", icon: MessageSquare },
    { label: "Symptom Checker", href: "/symptom-checker", icon: Activity },
    { label: "Find Doctor", href: "/doctor-finder", icon: MapPin },
    { label: "Diet Planner", href: "/diet-planner", icon: Utensils },
    { label: "Health Metrics", href: "/health-metrics", icon: HeartPulse },
    { label: "Hydration", href: "/hydration", icon: Droplet },
    { label: "Meditation", href: "/meditation", icon: Smile },
    { label: "Health History", href: "/health-history", icon: ClipboardList },
    { label: "Health Profile", href: "/health-profile", icon: User },
    { label: "Settings", href: "/settings", icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-gray-100">
          <Link href="/dashboard" className="flex items-center gap-2">
            <Activity className="h-6 w-6 text-blue-600" />
            <span className="font-bold text-gray-900 tracking-tight truncate">
              AI Healthcare Companion
            </span>
          </Link>
        </div>
        
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {navItems.map((item) => (
            <Link 
              key={item.href} 
              href={item.href}
              className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-colors"
            >
              <item.icon className="w-5 h-5" strokeWidth={1.5} />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <Link href="/">
            <Button variant="ghost" className="w-full justify-start text-gray-600 hover:text-gray-900">
              <LogOut className="w-5 h-5 mr-3" strokeWidth={1.5} />
              Logout
            </Button>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Mobile Header */}
        <header className="md:hidden h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4">
          <Link href="/dashboard" className="flex items-center gap-2">
            <Activity className="h-6 w-6 text-blue-600" />
          </Link>
          <Button variant="ghost" size="sm">
            <Menu className="w-6 h-6" />
          </Button>
        </header>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
