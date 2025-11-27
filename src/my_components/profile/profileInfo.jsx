import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function ProfileInfo({ profile }) {
  return (
    <Card className="flex-1 shadow-lg">
      <CardHeader className="flex flex-col items-center space-y-4">
        <Avatar className="w-24 h-24">
          <AvatarImage src="https://github.com/shadcn.png" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <CardTitle className="text-2xl text-center">
          {profile.data.fullName}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p>
          <strong data-slot="email">Email:</strong> {profile.data.email}
        </p>
        <p>
          <strong data-slot="phone">Phone:</strong> {profile.data.phone}
        </p>
        <p>
          <strong data-slot="fullAddress">Address:</strong> {profile.data.fullAddress}
        </p>
        <p>
          <strong data-slot="postCode">Postcode:</strong> {profile.data.postCode}
        </p>
      </CardContent>
    </Card>
  );
}
