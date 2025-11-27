import { useState, useContext, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { DataContext } from "../../context/context";
import { SuccessAlert, ErrorAlert } from "../login_alert";

export function Reservations() {
  const { actions, reservation } = useContext(DataContext);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [btnText, setBtnText] = useState("Book Now");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    booking_date: "",
    booking_time: "",
    guests: "",
    special_request: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBtnText("Loading...");
    setSuccess("");
    setError("");
    const response = await actions.reserveTable(formData);
    if (response.error) {
      setError(response.message);
      setBtnText("Book Now");
      return;
    }
    setSuccess(response.message);
    // socket.emit("newReservation", reservation); // API call or action
    setBtnText("Book Now");
  };

  return (
    <section
      id="reservations"
      className="w-full bg-background  backdrop-blur-xl px-4 my-8 md:my-10 sm:px-6 md:px-8"
    >
      <Card className="max-w-[800px] mx-auto shadow-lg rounded-3xl overflow-hidden bg-[#f7f7f7] dark:bg-[#0F0F0F]">
        <CardContent className="p-8 md:p-12">
          {/* Heading */}
          <h1 className="text-3xl subpixel-antialiased sm:text-4xl md:text-5xl font-extrabold text-center text-foreground mb-8">
            Reserve a Table
          </h1>

          {/* Notes / Info */}
          <ul className="list-decimal list-inside text-foreground mb-10 space-y-2">
            <li>Restaurant opens after 5PM</li>
            <li>Be sure to provide the correct date and time</li>
            <li>Thanks for reading above!</li>
          </ul>

          {/* Form */}
          <form id="reservationForm" onSubmit={handleSubmit} className="space-y-6">
            {/* Name + Email */}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <Label htmlFor="fullName" className="mb-2">
                  Name
                </Label>
                <Input
                  id="fullName"
                  name="fullName"
                  placeholder="Your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="flex-1">
                <Label htmlFor="email" className="mb-2">
                  Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="example@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Phone + Guests */}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <Label htmlFor="phone" className="mb-2">
                  Phone
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="123-456-7890"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="flex-1">
                <Label htmlFor="guests" className="mb-2">
                  Guests
                </Label>
                <Input
                  id="guests"
                  name="guests"
                  type="number"
                  min="1"
                  placeholder="2"
                  value={formData.guests}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Date + Time */}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <Label htmlFor="booking_date" className="mb-2">
                  Date
                </Label>
                <Input
                  id="booking_date"
                  name="booking_date"
                  type="date"
                  value={formData.booking_date}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="flex-1">
                <Label htmlFor="booking_time" className="mb-2">
                  Time
                </Label>
                <Input
                  id="booking_time"
                  name="booking_time"
                  type="time"
                  value={formData.booking_time}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Special Requests */}
            <div>
              <Label htmlFor="special_request" className="mb-2">
                Special Requests
              </Label>
              <Textarea
                id="special_request"
                name="special_request"
                placeholder="Any special requests?"
                value={formData.special_request}
                onChange={handleChange}
              />
            </div>

            {/* Alerts */}
            {success && <SuccessAlert successMessage={success} />}
            {error && <ErrorAlert errorMessage={error} />}

            {/* Submit Button */}
            <Button
              disabled={btnText !== "Book Now"}
              type="submit"
              className="w-full py-4 text-lg sm:text-xl rounded-2xl shadow-lg hover:shadow-xl transition-all"
            >
              {btnText}
            </Button>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}
