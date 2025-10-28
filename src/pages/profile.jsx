import { useContext, useEffect } from "react";
import { DataContext } from "../context/context";
import { UnauthorizedAlert } from "../my_components/profile/unauthorized_alert";
import { ProfileComponent } from "../my_components/profile/profile";

export default function ProfilePage() {
  const { user, actions } = useContext(DataContext);
  return user.isAuthenticated ? (
    <ProfileComponent
      profile={user}
      updateUser={actions.updateUser}
      logoutUser={actions.logoutUser}
    />
  ) : (
    <UnauthorizedAlert />
  );
}
