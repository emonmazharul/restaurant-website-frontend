import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SuccessAlert, ErrorAlert } from "../login_alert";

export function LoginForm({ loginUser }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [btnText, setBtnText] = useState("Login");
  const [error, setError] = useState("");
  // const [success,setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBtnText("Loading...");
    setError("");
    const response = await loginUser(email, password);
    if (response.error) {
      setError(response.message);
      setBtnText("Login");
      return;
    }
    navigate("/profile");
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh] md:min-h-screen bg-gray-50 px-4 sm:px-6 md:px-8">
      <Card className="w-full max-w-sm sm:max-w-md shadow-xl rounded-2xl">
        <CardHeader className="px-6 pt-6 sm:px-8 sm:pt-8">
          <CardTitle className="text-center text-2xl sm:text-3xl font-extrabold">
            Login
          </CardTitle>
          <CardDescription className="text-center text-sm sm:text-base mt-1">
            Enter your credentials to access your account
          </CardDescription>
        </CardHeader>

        <CardContent className="px-6 sm:px-8 py-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="text-sm sm:text-base"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="********"
                required
                className="text-sm sm:text-base"
              />
            </div>

            {error && <ErrorAlert errorMessage={error} />}

            <Button
              disabled={btnText !== "Login"}
              type="submit"
              className="w-full py-3 sm:py-4 text-base sm:text-lg rounded-xl sm:rounded-2xl shadow-md hover:shadow-lg transition-all mt-2"
            >
              {btnText}
            </Button>
          </form>
        </CardContent>

        <CardFooter className="flex flex-col space-y-2 text-sm sm:text-base text-center px-6 sm:px-8 pb-6">
          <p>
            Don’t have an account?{" "}
            <Link to="/signup" className="text-blue-600 hover:underline">
              Sign up
            </Link>
          </p>
          <p>
            <Link
              to="/forgot-password"
              className="text-blue-600 hover:underline"
            >
              Forgot password?
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
