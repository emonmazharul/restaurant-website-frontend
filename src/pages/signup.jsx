import { useNavigate } from "react-router-dom";
import { useContext, useEffect } from "react";
import { DataContext } from "../context/context";
import { LoginSkeleton } from "../my_components/login/loginSkeleton";
import { SignUpForm } from "../my_components/signup/signUpForm";

export default function SignUpPage() {
  const navigate = useNavigate();
  const { user, actions } = useContext(DataContext);

  useEffect(() => {
    if (user.isAuthenticated) {
      navigate("/profile");
    }
  }, [user]);

  if (user.isAuthenticated === true) return <LoginSkeleton />;
  return <SignUpForm signUpUser={actions.signUpUser} />;

  return;
}
