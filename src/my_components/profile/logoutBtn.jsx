import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export function LogoutBtn({ logoutUser }) {
  const navigate = useNavigate();
  const handleLogOut = () => {
    logoutUser();
    navigate("/login");
  };
  return (
    <div className="text-center mx-auto mt-6 md:mt-10">
      <Button
        variant="outline"
        className="txt-xl md:text-2xl px-6 py-4 text-red-600"
        onClick={handleLogOut}
      >
        Logout
      </Button>
    </div>
  );
}
