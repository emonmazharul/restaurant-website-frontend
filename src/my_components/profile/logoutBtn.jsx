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
      <Button variant="primary" className="dark:bg-red-700 bg-red-300 hover:border hover:scale-105" onClick={handleLogOut}>Logout</Button>
    </div>
  );
}
