import { useNavigate } from "react-router-dom";
import { useState, useContext, useEffect } from "react";
import { DataContext } from "../context/context";
import { LoginSkeleton } from "../my_components/login/loginSkeleton";
import { LoginForm } from "../my_components/login/loginForm";

export default function LoginPage() {
  const navigate = useNavigate();
  const { user, actions } = useContext(DataContext);

  useEffect(() => {
    if (user.isAuthenticated) {
      navigate("/profile");
    }
  }, [user.isAuthenticated]);

  if (user.isAuthenticated === true) return <LoginSkeleton />;
  return <LoginForm loginUser={actions.loginUser} />;
}
