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
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { ErrorAlert } from "../login_alert";

export function SignUpForm({ signUpUser }) {
  const navigate = useNavigate();
  const [btnText, setBtnText] = useState("Sign Up");
  // signup error message
  const [error, setError] = useState("");

  const [userInformation, setUserInformation] = useState({
    fullName: "",
    email: "",
    fullAddress: "",
    postCode: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setUserInformation({ ...userInformation, [id]: value });
  };

  const [fieldError, setFieldError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBtnText("Loading...");
    setFieldError("");
    setError("");
    if (userInformation.password !== userInformation.confirmPassword) {
      setFieldError("Both passwords should be the same!");
      setBtnText("Sign Up");
      return;
    }
    const response = await signUpUser(userInformation);
    if (response.error) {
      setError(response.message);
      setBtnText("Sign Up");
      return;
    }
    navigate("/profile");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4 sm:px-6 md:px-8">
      <Card className="w-full max-w-md sm:max-w-lg shadow-xl rounded-2xl my-12">
        <CardHeader className="px-6 pt-6 sm:px-8 sm:pt-8">
          <CardTitle className="text-center text-2xl sm:text-3xl font-extrabold">
            Sign Up
          </CardTitle>
          <CardDescription className="text-center text-sm sm:text-base mt-1">
            Create your account to continue
          </CardDescription>
        </CardHeader>

        <CardContent className="px-6 sm:px-8 py-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                value={userInformation.fullName}
                onChange={handleChange}
                id="fullName"
                type="text"
                placeholder="John Doe"
                required
                className="text-sm sm:text-base"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                value={userInformation.email}
                onChange={handleChange}
                type="email"
                placeholder="you@example.com"
                required
                className="text-sm sm:text-base"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                onChange={handleChange}
                value={userInformation.phone}
                placeholder="+44 7123 456789"
                required
                className="text-sm sm:text-base"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="fullAddress">Full Address</Label>
              <Input
                id="fullAddress"
                type="text"
                onChange={handleChange}
                value={userInformation.fullAddress}
                placeholder="123 Main St, London"
                required
                className="text-sm sm:text-base"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="postCode">Post Code</Label>
              <Input
                id="postCode"
                type="text"
                onChange={handleChange}
                value={userInformation.postCode}
                placeholder="CM22 7EB"
                required
                className="text-sm sm:text-base"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                onChange={handleChange}
                value={userInformation.password}
                placeholder="********"
                min="6"
                required
                className="text-sm sm:text-base"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <Input
                id="confirmPassword"
                onChange={handleChange}
                value={userInformation.confirmPassword}
                type="password"
                placeholder="********"
                required
                className="text-sm sm:text-base"
              />
            </div>

            {fieldError && <ErrorAlert errorMessage={fieldError} />}
            {error && <ErrorAlert errorMessage={error} />}

            <Button
              disabled={btnText !== "Sign Up"}
              type="submit"
              className="w-full py-3 sm:py-4 text-base sm:text-lg rounded-xl sm:rounded-2xl shadow-md hover:shadow-lg transition-all mt-2"
            >
              {btnText}
            </Button>
          </form>
        </CardContent>

        <CardFooter className="flex flex-col space-y-2 text-sm sm:text-base text-center px-6 sm:px-8 pb-6">
          <p>
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600 hover:underline">
              Login
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
