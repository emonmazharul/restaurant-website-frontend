import { useContext } from "react";
import { AdminContext } from "../context/adminContext";
import { AdminLoginForm } from "../my_components/admin-login/adminLoginForm";

export default function AdminLoginPage() {
  const { adminActions } = useContext(AdminContext);
  return (
    <>
      <AdminLoginForm loginAdmin={adminActions.loginAdmin} />
    </>
  );
}
