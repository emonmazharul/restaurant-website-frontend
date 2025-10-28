import { createContext, useEffect, useState } from "react";
import { urlRoutes } from "../lib/urlRoutes";

export const AdminContext = createContext({});

export function AdminContextComponent({ children }) {
  const { adminUrls } = urlRoutes;
  const [orders, setOrders] = useState([]);
  const [allReservations, setAllReservations] = useState([]);
  const [fullMenu, setFullMenu] = useState([]);
  const [admin, setAdmin] = useState({
    isAdmin: false,
    error: {},
    success: {},
  });
  const [newOrders, setNewOrders] = useState([]);
  const [newReservations, setNewReservations] = useState([]);
  const [last30DaySale, setLast30DaySale] = useState([]);
  // new order
  const addNewOrder = (newOrder) => {
    setOrders((prevOrders) => [newOrder, ...prevOrders]);
    setNewOrders((prevOrders) => [newOrder, ...prevOrders]);
  };
  // new reservation
  const addNewReservation = (newReservation) => {
    setAllReservations((prevReservations) => [
      newReservation,
      ...prevReservations,
    ]);
    setNewReservations((prevReservations) => [
      newReservation,
      ...prevReservations,
    ]);
  };

  // fetch orders
  const fetchOrders = async () => {
    try {
      const response = await fetch(adminUrls.orderUrl, {
        credentials: "include",
      });
      const json = await response.json();
      if (response.status === 200) {
        setOrders(orders.concat(json.data));
      }
    } catch (e) {
      // console.log(e);
    }
  };

  // fetch reservations
  const fetchReservations = async () => {
    try {
      const response = await fetch(adminUrls.reserVationUrl, {
        credentials: "include",
      });
      const json = await response.json();
      if (response.status === 200) {
        setAllReservations(allReservations.concat(json.data));
      }
    } catch (e) {
      // console.log(e);
    }
  };

  // fetch full menu
  const fetchFullMenu = async () => {
    try {
      const response = await fetch(adminUrls.fullMenuUrl, {
        credentials: "include",
      });
      const json = await response.json();
      if (response.status === 200) {
        setFullMenu(fullMenu.concat(json.data));
      }
    } catch (e) {
      // console.log(e);
    }
  };

  const updateReservationStatus = (reservations, setReservation, data) => {
    const modified_reservations = reservations.map((item) => {
      if (data.id === item.id) {
        return { ...item, confirmed: true };
      }
      return item;
    });
    setReservation(modified_reservations);
  };

  const updateOrderStatus = (orders, setOrder, orderId) => {
    const modified_order = orders.map((item) => {
      if (item.orderId === orderId) {
        return { ...item, checkedByAdmin: true };
      }
      return item;
    });
    setOrder(modified_order);
  };

  //confirm reservation
  const confirmReservation = async (reservation) => {
    try {
      const response = await fetch(adminUrls.confirmReservationUrl, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(reservation),
      });
      const data = await response.json();
      if (response.status !== 201) return data;
      updateReservationStatus(allReservations, setAllReservations, reservation);
      updateReservationStatus(newReservations, setNewReservations, reservation);
      return data;
    } catch (e) {
      // console.log(e);
    }
  };

  // confirm order
  const confirmOrder = async (orderId) => {
    try {
      const response = await fetch(adminUrls.adminCheckUrl, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ orderId }),
      });
      const data = await response.json();
      if (response.status !== 201) return data;
      updateOrderStatus(orders, setOrders, orderId);
      updateOrderStatus(newOrders, setNewOrders, orderId);
      return data;
    } catch (e) {
      // console.log(e);
    }
  };

  // login admin
  const loginAdmin = async (email, password) => {
    try {
      const response = await fetch(adminUrls.loginUrl, {
        method: "POST",
        body: JSON.stringify({ email, password }),
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });
      const data = await response.json();
      if (response.status !== 201) {
        setAdmin({
          ...admin,
        });
        return data;
      }
      if (!data.isAdmin)
        return {
          error: "login failed",
          message: "please provide correct information",
        };
      // here data has isAdmin property
      return data;
    } catch (e) {
      return {
        error: "login failed",
        message: "please provide correct information",
      };
    }
  };

  //  get last 30 days sales report
  const fetchLast30DaySales = async () => {
    try {
      const response = await fetch(adminUrls.last30DaySaleUrl, {
        credentials: "include",
      });
      if (response.status !== 200) {
        console.log("could not fetch sale report");
        return;
      }
      const { data } = await response.json();
      setLast30DaySale(data);
    } catch (e) {
      console.log(e);
    }
  };
  return (
    <AdminContext
      value={{
        newOrders,
        newReservations,
        orders,
        reservations: allReservations,
        fullMenu,
        admin,
        last30DaySale,
        adminActions: {
          addNewOrder,
          addNewReservation,
          fetchFullMenu,
          fetchOrders,
          fetchReservations,
          loginAdmin,
          confirmOrder,
          confirmReservation,
          fetchLast30DaySales,
        },
      }}
    >
      {children}
    </AdminContext>
  );
}
