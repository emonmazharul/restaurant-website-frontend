import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import ReservationDialog from "./reservation_dialog";
const ReservationsTable = ({ reservations }) => (
  <Card>
    <CardHeader>
      <CardTitle>Reservations</CardTitle>
    </CardHeader>
    <CardContent>
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b text-left">
            <th className="p-2">Name</th>
            <th className="p-2">Guests</th>
            <th className="p-2">Booking Date</th>
            <th className="p-2">Time</th>
            <th className="p-2">Booking Confirmed</th>
          </tr>
        </thead>
        <tbody>
          {reservations.map((r) => (
            <tr
              key={r.id}
              className={`border-b hover:bg-gray-50 dark:hover:bg-gray-800 ${
                !r.confirmed ? "border-r-4 border-green-500" : ""
              }`}
            >
              <td className="p-2">{r.fullName}</td>
              <td className="p-2">{r.guests}</td>
              <td
                className="p-2"
                style={{
                  backgroundColor:
                    new Date(r.booking_date).toDateString() ===
                    new Date().toDateString()
                      ? "#f3f4f6"
                      : "",
                }}
              >
                {new Date(r.booking_date).toDateString()}
              </td>
              <td className="p-2">{r.booking_time}</td>
              <td className="p-2">{r.confirmed ? "✅" : "❌"}</td>
              <td className="p-2">
                <ReservationDialog reservation={r} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </CardContent>
  </Card>
);

export default ReservationsTable;
