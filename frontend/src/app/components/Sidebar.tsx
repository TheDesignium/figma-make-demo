import { Link, useLocation } from "react-router";
import { LayoutDashboard, BarChart3, Settings } from "lucide-react";
import { useState } from "react";
import { cn } from "./ui/utils";

export function Sidebar() {
  const location = useLocation();
  const [hoveredDisabled, setHoveredDisabled] = useState<string | null>(null);

  const menuItems = [
    {
      icon: LayoutDashboard,
      label: "ダッシュボード",
      path: "/dashboard",
      disabled: false,
    },
    { icon: BarChart3, label: "分析", path: "/analytics", disabled: true },
    { icon: Settings, label: "設定", path: "/settings", disabled: true },
  ];

  return (
    <div className="fixed left-0 top-0 h-screen w-64 border-r border-gray-200 bg-white">
      <div className="p-6">
        <h1 className="text-xl font-bold text-gray-900">管理パネル</h1>
      </div>
      <nav className="px-3">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          if (item.disabled) {
            return (
              <div
                key={item.path}
                className="relative"
                onMouseEnter={() => setHoveredDisabled(item.path)}
                onMouseLeave={() => setHoveredDisabled(null)}
              >
                <div
                  className={cn(
                    "mb-1 flex cursor-not-allowed items-center gap-3 rounded-lg px-4 py-3 opacity-50",
                    "text-gray-400",
                  )}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </div>
                {hoveredDisabled === item.path && (
                  <div className="absolute left-full top-1/2 z-50 ml-2 -translate-y-1/2">
                    <div className="whitespace-nowrap rounded-md bg-gray-900 px-3 py-2 text-xs text-white shadow-lg">
                      ダミーのメニュー項目です
                      <div className="absolute right-full top-1/2 h-0 w-0 -translate-y-1/2 border-b-4 border-r-4 border-t-4 border-b-transparent border-r-gray-900 border-t-transparent" />
                    </div>
                  </div>
                )}
              </div>
            );
          }

          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "mb-1 flex items-center gap-3 rounded-lg px-4 py-3 transition-colors",
                isActive
                  ? "bg-blue-50 font-medium text-blue-600"
                  : "text-gray-700 hover:bg-gray-50",
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
