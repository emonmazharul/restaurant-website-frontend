import { useState, useContext, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../my_components/dashboard/sidebar";
import Chart from "../my_components/dashboard/chart";
import OrdersTable from "../my_components/dashboard/ordersTable";
import ReservationsTable from "../my_components/dashboard/reservationsTable";
import MenuTable from "../my_components/dashboard/menuTable";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { AdminContext, AdminContextComponent } from "../context/adminContext";
import { urlRoutes } from "../lib/urlRoutes";
import { socket } from "../socket/socket";

const DashboardComponent = () => {
  const [isConnected, setIsConnected] = useState(socket.connected);
  const navigate = useNavigate();
  const {
    newOrders,
    newReservations,
    orders,
    reservations,
    fullMenu,
    adminActions,
    last30DaySale,
  } = useContext(AdminContext);
  const [currentDataType, setCurrentDataType] = useState("dashboard");
  const [audioEnabled, setAudioEnabled] = useState(false);
  const audio =
    typeof Audio !== "undefined" ? new Audio("/notification.mp3") : null;
  const [duplicate, setDuplicate] = useState([]);

  const checkAdmin = async () => {
    try {
      const response = await fetch(urlRoutes.adminUrls.adminDataUrl, {
        credentials: "include",
      });
      if (response.status !== 200) return navigate("/dashboard/login");
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    if (!audioEnabled || !audio) return;

    function onNewReservation(data) {
      audio.play().catch((err) => {
        console.log("Audio play was prevented by browser:", err);
      });
      adminActions.addNewReservation(data);
    }

    function onNewOrder(data) {
      audio.play().catch((err) => {
        console.log("Audio play was prevented by browser:", err);
      });
      adminActions.addNewOrder(data);
    }

    socket.on("newReservation", onNewReservation);
    socket.on("newOrder", onNewOrder);

    return () => {
      socket.off("newReservation", onNewReservation);
      socket.off("newOrder", onNewOrder);
    };
  }, [audioEnabled]);

  useEffect(() => {
    checkAdmin();
  }, []);

  useEffect(() => {
    adminActions.fetchOrders();
    adminActions.fetchReservations();
    adminActions.fetchFullMenu();
    adminActions.fetchLast30DaySales();
  }, []);

  // Summary counts
  const todayOrders = orders.length;
  const todayReservations = reservations.length;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <div>
        {!audioEnabled && (
          <button
            onClick={() => {
              audio.play().catch(() => {}); // play once to unlock audio
              setAudioEnabled(true);
            }}
            className="px-4 py-2 bg-green-600 text-white rounded"
          >
            Enable Sound Notifications
          </button>
        )}
      </div>
      {/* Sidebar */}
      <Sidebar
        currentDataType={currentDataType}
        setCurrentDataType={setCurrentDataType}
      />

      {/* Main Content */}
      <div className="flex-1 p-6 space-y-6">
        {currentDataType === "dashboard" && (
          <>
            {/* Summary Cards */}
            {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Today’s Orders</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold">{todayOrders}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Today’s Reservations</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold">{todayReservations}</p>
                </CardContent>
              </Card>
            </div> */}

            {/* Chart Placeholder */}
            <Card className="mt-4">
              <CardHeader>
                <CardTitle>Sales (Last 30 Days)</CardTitle>
              </CardHeader>
              <CardContent>
                <Chart />
              </CardContent>
            </Card>
            <h1 className="text-2xl font-semibold mb-2">Today’s Activity</h1>
            <div className="flex-col md:flex md:flex-col gap-3 flex-nowrap">
              {newOrders.length > 0 && (
                <div className="md:w-3/3">
                  <OrdersTable orders={newOrders} />
                </div>
              )}
              {/* <div><h1>hello world</h1></div> */}
              {newReservations.length > 0 && (
                <div className="md:w-2/3">
                  <ReservationsTable reservations={newReservations} />
                </div>
              )}
            </div>
          </>
        )}

        {currentDataType === "order" && <OrdersTable orders={orders} />}
        {currentDataType === "reservation" && (
          <ReservationsTable reservations={reservations} />
        )}
        {currentDataType === "menu" && <MenuTable menu={fullMenu} />}
      </div>
    </div>
  );
};

function Dashboard() {
  return <DashboardComponent />;
}

export default Dashboard;
