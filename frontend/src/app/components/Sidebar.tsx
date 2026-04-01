import { Link, useLocation } from "react-router";
import { LayoutDashboard, BarChart3, Settings } from "lucide-react";
import { cn } from "./ui/utils";

export function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { icon: LayoutDashboard, label: "ダッシュボード", path: "/dashboard" },
    { icon: BarChart3, label: "分析", path: "/analytics" },
    { icon: Settings, label: "設定", path: "/settings" },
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
