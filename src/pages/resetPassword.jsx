import { Link,useParams } from "react-router-dom";
import { useState, useContext, useEffect } from "react";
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
import { ErrorAlert, SuccessAlert } from "../my_components/login_alert";
import { DataContext } from "../context/context";

export default function ResetPassword() {
    const {resetToken} = useParams();
    const [btnText, setBtnText] = useState("Reset Password");
    const [newPassword, setNewPassword] = useState("");
    const [confirmedNewPassword, setConfirmedNewPassword] = useState("");
    const [error,setError] = useState("");
    const [success,setSuccess] = useState("");
    const [isBothPasswordSame,setPasswrodSameValue] = useState(true);

    useEffect(() => {
        let timer = setTimeout(() => {
            if(newPassword !== confirmedNewPassword) {
                setPasswrodSameValue(false);
                
            } else {
                setPasswrodSameValue(true);
            }
            return () => clearTimeout(timer);

        }, [600]);
        

    }, [newPassword,confirmedNewPassword]);

    const {actions} = useContext(DataContext);
    


    const handleSubmit = async (e) => {
        e.preventDefault();
        setBtnText("Loading...");
        setError('');
        setSuccess('');
        // check again if both password is same otherweise give an alert
        if(newPassword !== confirmedNewPassword) {
            setBtnText('Reset Password');
            setError('Both password should be same');
            return;
        }
        const response = await actions.resetPassword(newPassword,confirmedNewPassword,resetToken);
        if(response.error) {
            setError(response.message);
            setBtnText('Reset Password');
            return;
        }
        setBtnText('Reset Password');
        setSuccess(response.message);
      };
    
      return (
        <div className="flex items-center justify-center min-h-[80vh] md:min-h-screen bg-gray-50 px-4 sm:px-6 md:px-8">
          <Card className="w-full max-w-sm sm:max-w-md shadow-xl rounded-2xl">
            <CardHeader className="px-6 pt-6 sm:px-8 sm:pt-8">
              <CardTitle className="text-center text-2xl sm:text-3xl font-extrabold">
                Reset Password
              </CardTitle>
              <CardDescription className="text-center text-sm sm:text-base mt-1">
                Please provide a strong passwrod
              </CardDescription>
            </CardHeader>
    
            <CardContent className="px-6 sm:px-8 py-4">
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="space-y-2">
                    <Label htmlFor="password">New Password</Label>
                    <Input
                        id="newPassword"
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="********"
                        required
                        className="text-sm sm:text-base"
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="confirmedNewPassword">Confirm New Password</Label>
                    <Input
                        id="confirmedNewPassword"
                        type="password"
                        value={confirmedNewPassword}
                        onChange={(e) => setConfirmedNewPassword(e.target.value)}
                        placeholder="********"
                        required
                        className="text-sm sm:text-base"
                    />
                </div>
               {
                 !isBothPasswordSame ?  <div>
                        <Label htmlFor="confirmedNewPassword" className="text-red-600">Password does not match</Label>
                    </div> : null
               }
    
                {error && (
                  <ErrorAlert errorMessage={error} />
                )}
                {success && (
                  <SuccessAlert successMessage={success} />
                )}
    
                <Button
                  disabled={btnText !== "Reset Password"}
                  type="submit"
                  className="w-full py-3 sm:py-4 text-base sm:text-lg rounded-xl sm:rounded-2xl shadow-md hover:shadow-lg transition-all mt-2"
                >
                  {btnText}
                </Button>
              </form>
            </CardContent>
    
            <CardFooter className="flex flex-col space-y-2 text-sm sm:text-base text-center px-6 sm:px-8 pb-6">
              <p>Go back your account</p>
              <Link className="text-blue-500 hover:underline" to="/login">Login</Link>
            </CardFooter>
          </Card>
        </div>
      );
}