import { LogOut } from "lucide-react";
import { useNavigate } from "react-router";

interface HeaderProps {
  title: string;
}

export function Header({ title }: HeaderProps) {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <header className="fixed left-64 right-0 top-0 z-10 h-16 border-b border-gray-200 bg-white">
      <div className="flex h-full items-center justify-between px-8">
        <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900"
        >
          <LogOut className="h-4 w-4" />
          ログアウト
        </button>
      </div>
    </header>
  );
}
