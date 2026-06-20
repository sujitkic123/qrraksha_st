"use client";

import { useState, useRef, useEffect } from "react";
import {
    LayoutDashboard,
    QrCode,
    History,
    BarChart3,
    Settings,
    LogOut,
    Bell,
    Menu,
    X
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/lib/supabase";

const sidebarItems = [
    { icon: <LayoutDashboard size={20} />, label: "Dashboard", href: "/admin/dashboard" },
    { icon: <QrCode size={20} />, label: "QR Codes", href: "/admin/qr-codes" },
    { icon: <History size={20} />, label: "Scan Logs", href: "/admin/scan-logs" },
    { icon: <BarChart3 size={20} />, label: "Reports", href: "/admin/reports" },
    { icon: <Settings size={20} />, label: "Settings", href: "/admin/settings" },
];

type Notification = {
    id: string;
    message: string;
    time: string;
    type: string;
};

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const notificationRef = useRef<HTMLDivElement>(null);
    const pathname = usePathname();
    const { user, logout } = useAuth();

    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

    // Check if user is suspended - auto logout
    useEffect(() => {
        const checkSuspendedStatus = async () => {
            const userStr = localStorage.getItem('user');
            if (!userStr) {
                window.location.href = '/login';
                return;
            }
            const localUser = JSON.parse(userStr);
            if (!localUser?.id) return;

            try {
                const { data: reseller } = await supabase
                    .from('resellers')
                    .select('status')
                    .eq('user_id', localUser.id)
                    .single();

                if (reseller && reseller.status === 'suspended') {
                    localStorage.removeItem('user');
                    window.location.href = '/login?reason=suspended';
                }
            } catch (err) {
                // ignore - user may not have reseller profile
            }
        };

        checkSuspendedStatus();
        // Re-check every 60 seconds
        const suspendInterval = setInterval(checkSuspendedStatus, 60000);
        return () => clearInterval(suspendInterval);
    }, []);

    // Fetch notifications - only for logged-in user's QR codes
    useEffect(() => {
        const fetchNotifications = async () => {
            const userStr = localStorage.getItem('user');
            if (!userStr) return;
            const localUser = JSON.parse(userStr);
            if (!localUser?.id) return;

            try {
                const { data: scans } = await supabase
                    .from('scan_logs')
                    .select(`
                        id,
                        scan_type,
                        created_at,
                        qr_codes!inner (vehicle_number, user_id)
                    `)
                    .eq('qr_codes.user_id', localUser.id)
                    .order('created_at', { ascending: false })
                    .limit(5);

                if (scans) {
                    const notifs: Notification[] = scans.map((scan: any) => {
                        const timeAgo = getTimeAgo(new Date(scan.created_at));
                        const vehicleNum = scan.qr_codes?.vehicle_number || 'Unknown';
                        const isEmergency = scan.scan_type === 'emergency';

                        return {
                            id: scan.id,
                            message: isEmergency
                                ? `🚨 Emergency scan for ${vehicleNum}`
                                : `QR Code scanned: ${vehicleNum}`,
                            time: timeAgo,
                            type: scan.scan_type
                        };
                    });
                    setNotifications(notifs);
                }
            } catch (err) {
                console.error('Error fetching notifications:', err);
            }
        };

        fetchNotifications();
        // Refresh every 30 seconds
        const interval = setInterval(fetchNotifications, 30000);
        return () => clearInterval(interval);
    }, []);

    const getTimeAgo = (date: Date) => {
        const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
        if (seconds < 60) return 'Just now';
        const minutes = Math.floor(seconds / 60);
        if (minutes < 60) return `${minutes}m ago`;
        const hours = Math.floor(minutes / 60);
        if (hours < 24) return `${hours}h ago`;
        const days = Math.floor(hours / 24);
        return `${days}d ago`;
    };


    // Close notifications dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
                setIsNotificationsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [notificationRef]);

    // Get user initials for avatar
    const getUserInitials = () => {
        if (!user?.full_name) return "AD";
        const names = user.full_name.split(" ");
        if (names.length >= 2) {
            return (names[0][0] + names[1][0]).toUpperCase();
        }
        return user.full_name.substring(0, 2).toUpperCase();
    };

    return (
        <div className="flex h-screen bg-gray-50 overflow-hidden">
            {/* Mobile Backdrop */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm transition-opacity"
                    onClick={toggleSidebar}
                />
            )}

            {/* Sidebar */}
            <aside className={`
                fixed inset-y-0 left-0 z-50 w-72 bg-white/80 backdrop-blur-xl border-r border-gray-100 flex flex-col transition-all duration-500 lg:relative lg:translate-x-0 shadow-2xl shadow-gray-200/50
                ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
            `}>
                <div className="p-6 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="bg-[#14B8A6] p-1.5 rounded-lg">
                            <QrCode className="text-white w-5 h-5" />
                        </div>
                        <span className="font-bold text-xl text-gray-900">Qrrakshak</span>
                    </div>
                    <button onClick={toggleSidebar} className="lg:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-xl transition">
                        <X size={20} />
                    </button>
                </div>

                <nav className="flex-grow p-6 space-y-2 overflow-y-auto scrollbar-hide">
                    {sidebarItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setIsSidebarOpen(false)}
                                className={`flex items-center gap-4 px-5 py-4 rounded-[24px] transition-all duration-300 font-bold text-sm group ${isActive
                                    ? 'bg-[#14B8A6] text-white shadow-xl shadow-blue-100 scale-[1.02]'
                                    : 'text-gray-400 hover:bg-gray-50 hover:text-gray-900'
                                    }`}
                            >
                                <div className={`transition-transform duration-300 group-hover:scale-110 ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-[#14B8A6]'}`}>
                                    {item.icon}
                                </div>
                                <span className="tracking-tight">{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-6 border-t border-gray-50 bg-gray-50/30">
                    <button
                        onClick={logout}
                        className="flex items-center gap-4 px-5 py-4 text-red-500 hover:bg-red-50 rounded-[22px] transition-all duration-300 font-black text-sm w-full group"
                    >
                        <div className="group-hover:rotate-12 transition-transform">
                            <LogOut size={20} />
                        </div>
                        Logout Session
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-grow flex flex-col overflow-hidden w-full">
                {/* Header */}
                <header className="h-20 bg-white border-b border-gray-50 flex items-center justify-between px-4 md:px-8 shrink-0">
                    <div className="flex items-center gap-4">
                        <button onClick={toggleSidebar} className="lg:hidden p-2.5 bg-gray-50 border border-gray-100 text-gray-600 rounded-xl hover:bg-gray-100 transition">
                            <Menu size={20} />
                        </button>
                        <h2 className="text-xl font-black text-gray-900 tracking-tight hidden sm:block">
                            {sidebarItems.find(i => i.href === pathname)?.label || "Overview"}
                        </h2>
                    </div>
                    <div className="flex items-center gap-2 md:gap-4">
  {/* Notifications */}
  <div className="relative" ref={notificationRef}>
    <button
      onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
      className={`
        relative p-2.5 rounded-full transition-all duration-200
        ${isNotificationsOpen 
          ? 'bg-teal-50 text-teal-600' 
          : 'text-gray-400 hover:bg-gray-100 hover:text-gray-600'
        }
        focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2
      `}
      aria-label="Notifications"
      aria-expanded={isNotificationsOpen}
    >
      <Bell size={20} strokeWidth={1.5} />
      
      {/* Notification Badge */}
      {notifications.length > 0 && (
        <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center min-w-[18px] h-[18px] px-1 bg-red-500 text-white text-[10px] font-bold rounded-full shadow-md animate-pulse">
          {notifications.length > 9 ? '9+' : notifications.length}
        </span>
      )}
    </button>

    {/* Dropdown */}
    {isNotificationsOpen && (
      <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl ring-1 ring-black/5 focus:outline-none z-50 animate-fadeInDown origin-top-right">
        {/* Header */}
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-900">Notifications</h3>
            {notifications.length > 0 && (
              <span className="text-xs font-medium text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full">
                {notifications.length} new
              </span>
            )}
          </div>
          <p className="text-xs text-gray-500 mt-0.5">Recent activity from your scans</p>
        </div>

        {/* List */}
        <div className="py-1 max-h-80 overflow-y-auto divide-y divide-gray-50">
          {notifications.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gray-50 rounded-full mb-3">
                <Bell size={24} className="text-gray-300" strokeWidth={1.5} />
              </div>
              <p className="text-sm font-medium text-gray-600">All caught up!</p>
              <p className="text-xs text-gray-400 mt-1">No new notifications</p>
            </div>
          ) : (
            notifications.map((notif, index) => (
              <Link
                key={notif.id}
                href="/admin/scan-logs"
                onClick={() => setIsNotificationsOpen(false)}
                className="group block px-4 py-3 hover:bg-gray-50/80 transition-colors duration-150 cursor-pointer"
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-2 h-2 mt-1.5 rounded-full bg-teal-400 group-hover:bg-teal-500 transition-colors" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 group-hover:text-gray-900 line-clamp-2">
                      {notif.message}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-1">
                      <span className="inline-block w-1 h-1 rounded-full bg-gray-300" />
                      {notif.time}
                    </p>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-gray-100 bg-gray-50/50 rounded-b-2xl">
          <Link
            href="/admin/scan-logs"
            onClick={() => setIsNotificationsOpen(false)}
            className="flex items-center justify-center gap-2 text-sm font-semibold text-teal-600 hover:text-teal-700 transition-colors group"
          >
            View All Scan Logs
            <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    )}
  </div>

  {/* User Profile */}
  <Link
    href="/admin/settings"
    className="group flex items-center gap-2 md:gap-3 px-1.5 py-1 rounded-full hover:bg-gray-50 transition-all duration-200 border border-transparent hover:border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
  >
    {/* Avatar */}
    <div className="relative flex-shrink-0">
      <div className="w-9 h-9 bg-gradient-to-br from-teal-100 to-blue-50 text-teal-600 rounded-full flex items-center justify-center font-bold text-xs shadow-sm group-hover:shadow-md transition-shadow">
        {getUserInitials()}
      </div>
      {/* Online status indicator */}
      <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 border-2 border-white rounded-full shadow-sm" />
    </div>

    {/* User info */}
    <div className="hidden lg:block min-w-0">
      <p className="text-sm font-semibold text-gray-800 group-hover:text-gray-900 truncate">
        {user?.full_name || "Admin User"}
      </p>
      <div className="flex items-center gap-1.5">
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
          Premium
        </span>
        <span className="inline-block w-1 h-1 rounded-full bg-teal-400" />
        <span className="text-[10px] font-medium text-teal-600 bg-teal-50 px-1.5 py-0.5 rounded-full">
          Active
        </span>
      </div>
    </div>

    {/* Chevron icon */}
    <svg 
      className="hidden lg:block w-4 h-4 text-gray-300 group-hover:text-gray-400 transition-colors" 
      fill="none" 
      viewBox="0 0 24 24" 
      stroke="currentColor"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  </Link>
</div>
                </header>

                {/* Dynamic Page Content */}
                <div className="flex-grow overflow-y-auto p-4 md:p-10">
                    <div className="max-w-7xl mx-auto">
                        {children}
                    </div>
                </div>
            </main>
        </div>
    );
}
{/* Add animation keyframes in your global CSS */}
<style jsx>{`
  @keyframes fadeInDown {
    from {
      opacity: 0;
      transform: translateY(-8px) scale(0.98);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }
  
  .animate-fadeInDown {
    animation: fadeInDown 0.15s ease-out forwards;
  }
`}</style>
