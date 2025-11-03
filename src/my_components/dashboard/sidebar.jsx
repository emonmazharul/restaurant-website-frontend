import { Button } from "@/components/ui/button";
import {
  ShoppingCart,
  Calendar,
  Utensils,
  LayoutDashboard,
} from "lucide-react";

const Sidebar = ({ currentDataType, setCurrentDataType }) => {
  const buttons = [
    { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard /> },
    { id: "order", label: "Orders", icon: <ShoppingCart size={18} /> },
    { id: "reservation", label: "Reservations", icon: <Calendar size={18} /> },
    { id: "menu", label: "Menu", icon: <Utensils size={18} /> },
  ];

  return (
    <div className="w-56 bg-white dark:bg-neutral-900 border-r shadow-sm flex flex-col p-4 space-y-3">
      <h2 className="text-lg font-bold mb-4">🍴 Admin Panel</h2>
      {buttons.map((btn) => (
        <Button
          key={btn.id}
          variant={currentDataType === btn.id ? "default" : "outline"}
          className="flex items-center justify-start space-x-2"
          onClick={() => setCurrentDataType(btn.id)}
        >
          {btn.icon}
          <span>{btn.label}</span>
        </Button>
      ))}
    </div>
  );
};

export default Sidebar;
