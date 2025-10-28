import { ProfileInfo } from "./profileInfo";
import { UpdateForm } from "./updateForm";
import { LogoutBtn } from "./logoutBtn";

export function ProfileComponent({ profile, updateUser, logoutUser }) {
  return (
    <section className="bg-gray-50 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8">
        {/* User Info Card */}
        <ProfileInfo profile={profile} />

        {/* Editable Form */}
        <UpdateForm updateUser={updateUser} />
      </div>

      {/* Logout Button */}
      <LogoutBtn logoutUser={logoutUser} />
    </section>
  );
}
