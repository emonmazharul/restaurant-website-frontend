import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { SuccessAlert, ErrorAlert } from "../login_alert";

export function UpdateForm({ updateUser }) {
  const navigate = useNavigate();

  const [editableUser, setEditableUser] = useState({
    fullName: "",
    email: "",
    phone: "",
    fullAddress: "",
    postCode: "",
    newPassword: "",
    newConfirmPassword: "",
    password: "",
  });
  const [btnText, setBtnText] = useState("Update Profile");
  const [formError, setFormError] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { id, value } = e.target;
    setEditableUser({ ...editableUser, [id]: value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setFormError("");
    setBtnText("Updating...");
    setError("");
    setSuccess("");

    const keys = [
      "fullName",
      "phone",
      "fullAddress",
      "postCode",
      "newPassword",
      "newConfirmPassword",
    ];
    const isAnyChange = keys.some((key) => editableUser[key]);

    if (!isAnyChange) {
      setFormError("Please provide new information");
      setBtnText("Update Profile");
      return;
    }

    if (editableUser.newPassword !== editableUser.newConfirmPassword) {
      setFormError("Both new passwords did not match!");
      setBtnText("Update Profile");
      return;
    }

    const nonEmptyValues = {password:editableUser.password};
    // only add the value where the value is not empty or undefined;
    keys.forEach(key => {
      if(editableUser[key]) nonEmptyValues[key] = editableUser[key];
    });

    const response = await updateUser(nonEmptyValues);
    if (response.error) {
      setError(response.message);
      setBtnText("Update Profile");
      return;
    }
    setBtnText("Update Profile");
    setSuccess(response.message);
    setEditableUser({
      ...editableUser,
      fullName: "",
      phone: "",
      fullAddress: "",
      postCode: "",
      newPassword: "",
      newConfirmPassword: "",
      password: "",
    });
  };

  return (
    <Card className="flex-1 shadow-lg">
      <CardHeader>
        <CardTitle>Update Profile</CardTitle>
        <p className="text-sm text-gray-600">
          To update, type new values and provide your current password
        </p>
      </CardHeader>
      <CardContent>
        <form id="user-update-form" className="space-y-4" onSubmit={handleUpdate}>
          <div className="space-y-2">
            <Label htmlFor="fullName">Full Name</Label>
            <Input
              id="fullName"
              value={editableUser.fullName}
              onChange={handleChange}
            />
          </div>
          {/* as email field is unique we don't need to let them update it. if they really want they might need to contact with the restaurant */}
          {/* <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={editableUser.email}
                      onChange={handleChange}
                    />
                  </div> */}
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              id="phone"
              type="tel"
              value={editableUser.phone}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="fullAddress">Full Address</Label>
            <Input
              id="fullAddress"
              value={editableUser.fullAddress}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="postCode">Postcode</Label>
            <Input
              id="postCode"
              value={editableUser.postCode}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="newPassword">New Password</Label>
            <Input
              id="newPassword"
              type="password"
              value={editableUser.newPassword}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="newConfirmPassword">Confirm New Password</Label>
            <Input
              id="newConfirmPassword"
              type="password"
              value={editableUser.newConfirmPassword}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Current Password (required)</Label>
            <Input
              id="password"
              type="password"
              value={editableUser.password}
              onChange={handleChange}
              required
            />
          </div>

          {formError && <ErrorAlert errorMessage={formError} />}
          {error && <ErrorAlert errorMessage={error} />}
          {success && <SuccessAlert successMessage={success} />}

          <Button
            disabled={btnText !== "Update Profile"}
            type="submit"
            className="w-full"
          >
            {btnText}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
