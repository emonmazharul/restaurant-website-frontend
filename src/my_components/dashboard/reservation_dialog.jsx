import { useState, useContext, useEffect } from "react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { AdminContext } from "../../context/adminContext";
import { ErrorAlert, SuccessAlert } from "../login_alert";
export default function ReservationDialog({ reservation }) {
  const [message, setMessage] = useState(
    `Hi ${reservation.fullName},Thank you for reserving a table with us! Your booking details are as follows:`,
  );

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [btnText, setBtnText] = useState("Confirm Booking");
  const { adminActions } = useContext(AdminContext);

  const handleConfirm = async (e) => {
    e.preventDefault();
    setBtnText("Loading...");
    const response = await adminActions.confirmReservation(reservation);
    setBtnText("Confirm Booking");
    if (response.error) return setError(response.message);
    if (response.success) return setSuccess(response.message);
  };

  useEffect(() => {
    let timer = setTimeout(() => {
      setError("");
      setSuccess("");
    }, 3000);
    return () => clearTimeout(timer);
  }, [success, error]);

  if (!reservation) return null;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">View</Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[425px] w-[800px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Reservation Details</DialogTitle>
          <DialogDescription>
            Review the reservation details and confirm the booking below.
          </DialogDescription>
        </DialogHeader>

        {/* Reservation Details Card */}
        <Card className="border-none shadow-none">
          <CardContent className="space-y-4">
            {/* Customer Info */}
            <div>
              <h3 className="font-semibold text-lg mb-2">
                Customer Information
              </h3>
              <div className="flex flex-col gap-1 text-sm">
                <p>
                  <span className="font-medium">Name:</span>{" "}
                  {reservation.fullName}
                </p>
                <p>
                  <span className="font-medium">Email:</span>{" "}
                  {reservation.email}
                </p>
                <p>
                  <span className="font-medium">Phone:</span>{" "}
                  {reservation.phone}
                </p>
              </div>
            </div>

            {/* Reservation Info */}
            <div>
              <h3 className="font-semibold text-lg mb-2">Reservation Info</h3>
              <div className="flex flex-col gap-1 text-sm">
                <p>
                  <span className="font-medium">Date:</span>{" "}
                  {new Date(reservation.booking_date).toLocaleDateString()}
                </p>
                <p>
                  <span className="font-medium">Time:</span>{" "}
                  {reservation.booking_time}
                </p>
                <p>
                  <span className="font-medium">Guests:</span>{" "}
                  {reservation.guests}
                </p>
                {reservation.special_request && (
                  <p>
                    <span className="font-medium">Special Request:</span>{" "}
                    {reservation.special_request}
                  </p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Confirmation Form */}
        {reservation.confirmed === false ? (
          <div className="mt-4">
            <h3 className="font-semibold text-lg mb-2">Confirm Booking</h3>
            <form>
              <Textarea
                placeholder="Write a confirmation message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="min-h-[100px]"
              />
              <br />
              {error && <ErrorAlert errorMessage={error} />}
              {success && <SuccessAlert successMessage={success} />}
              <br />
              <Button
                disabled={btnText === "Loading..."}
                type="submit"
                onClick={handleConfirm}
              >
                {btnText}
              </Button>
            </form>
          </div>
        ) : (
          <SuccessAlert successMessage="The booking has been confirmed" />
        )}

        <DialogFooter className="mt-4">
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
