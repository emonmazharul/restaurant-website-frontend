import { createContext, useEffect, useState } from "react";
import { urlRoutes } from "../lib/urlRoutes";
export const DataContext = createContext({});

export function ContextComponent({ children }) {
  const { userUrls } = urlRoutes;
  const [menu, setMenu] = useState({});
  const [user, setUser] = useState({
    isAuthenticated: false,
    isUserDataLoading:true,
    error: {},
    success: {},
  });

  const [reservation, setRerservation] = useState({ error: {}, success: {} });
  const [cart, addToCart] = useState([]);

  // cart actions
  const handleCart = (cartItems) => {
    cartItems.name = cartItems.name.toLowerCase()
    if (cartItems.category === 'Traditional') {
      const variants = ['chicken', 'chicken tikka', 'lamb', 'lamb tikka', 'king prawn', 'prawn'];
      const isVariantExist = variants.find(item => cartItems.name.includes(item));
      if(isVariantExist === undefined) cartItems.name = 'chicken ' + cartItems.name;
    }
    delete cartItems.variant;
    const isProductExist = cart.find((item) => item.name == cartItems.name);
    if (isProductExist) {
      const modified_cart = cart.map((item) => {
        if (item.name == cartItems.name) {
          return { ...item, quantity: item.quantity + 1 };
        }
        return item;
      });
      addToCart(modified_cart);
      return;
    }
    addToCart(cart.concat(cartItems));
  };

  const deleteItemFromCart = (cartId) => {
    const modified_cart = cart.filter((item, index) => item.id !== cartId);
    addToCart(modified_cart);
  };

  const increaseOrDecreseCartItem = (cartItem, actionType) => {
    if (cartItem.quantity - 1 == 0 && actionType === "dec") return;

    const isProductExist = cart.find((item) => cartItem.name === item.name);
    if (!isProductExist) return;

    const increasedValue = actionType === "inc" ? 1 : -1;

    const modifiedCart = cart.map((item) => {
      if (item.name == cartItem.name) {
        return {
          ...item,
          quantity: item.quantity + increasedValue,
        };
      }
      return item;
    });

    addToCart(modifiedCart);
  };

  // menu actions
  const fetchMenu = async () => {
    try {
      const response = await fetch(userUrls.menuUrl);
      const { data } = await response.json();
      if (response.status !== 200) {
        return;
      }
      setMenu({ ...menu, ...data });
    } catch (e) {}
  };

  const changeMenuVariant = (category, categoryId, newVariant) => {
    const modifiedMenu = menu[category].map((item) => {
      if (item.id !== categoryId) return item;
      return {
        ...item,
        price: newVariant.price,
        name: newVariant.variant,
      };
    });
    setMenu({
      ...menu,
      [category]: modifiedMenu,
    });
  };

  // order actions
  const placeOrder = async (orderInformation) => {
    try {
      const response = await fetch(userUrls.orderUrl, {
        method: "POST",
        body: JSON.stringify(orderInformation),
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (e) {
      console.log(e);
    }
  };

  // user actions
  const fetchUser = async () => {
    try {
      const response = await fetch(userUrls.userUrl, {
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await response.json();
      if (response.status !== 200) {
        setUser({
          ...user,
          isUserDataLoading:false,
          error: {},
          success: {},
        });
        return;
      }
      setUser({
        ...user,
        isUserDataLoading:false,
        isAuthenticated: true,
        data: data.data,
        error: {},
        success: {},
      });
    } catch (e) {
      // console.log(e);
      setUser({
        ...user,
        isUserDataLoading:false,
      })
    }
  };

  const loginUser = async (email, password) => {
    try {
      const response = await fetch(userUrls.loginUrl, {
        method: "POST",
        body: JSON.stringify({ email, password }),
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });
      const data = await response.json();
      if (response.status != 200) {
        setUser({
          ...user,
          data: {},
          isAuthenticated: false,
        });
        return data;
      }
      setUser({
        ...user,
        isAuthenticated: true,
        data: data.data,
      });
      return data;
    } catch (e) {
      return {
        error: "sever error",
        message: "Failed to login. Please try again",
      };
    }
  };
  const signUpUser = async ({
    fullName,
    email,
    phone,
    fullAddress,
    postCode,
    password,
  }) => {
    try {
      const response = await fetch(userUrls.userUrl, {
        method: "POST",
        body: JSON.stringify({
          fullName,
          email,
          phone,
          fullAddress,
          postCode,
          password,
        }),
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });
      const data = await response.json();
      if (response.status != 201) {
        setUser({
          ...user,
          data: {},
          isAuthenticated: false,
        });
        return data;
      }
      setUser({
        ...user,
        isAuthenticated: true,
        data: data.data,
      });
      return data;
    } catch (e) {
      return {
        error: "server failed",
        message: "Sign up failed, Please try again",
      };
    }
  };

  const forgetPassword = async (email) => {
    try {
      const response = await fetch(userUrls.forgetPassword, {
        method: "POST",
        body: JSON.stringify({ email }),
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await response.json();
      console.log(data);
      return data;
    } catch (e) {
      return {
        error: "server error",
        message: "Failed to login. Please try again",
      };
    }
  };

  const resetPassword = async (newPassword,confirmedNewPassword,resetToken) => {
    try {
      const response = await fetch(userUrls.resetPassword, {
        method: "POST",
        body: JSON.stringify({ newPassword,confirmedNewPassword,resetToken }),
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await response.json();
      return data;
    } catch (e) {
      return {
        error: "server error",
        message: "Failed to login. Please try again",
      };
    }
  };

  const logoutUser = async () => {
    try {
      const response = await fetch(userUrls.logoutUrl, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await response.json();
      setUser({
        ...user,
        isAuthenticated: false,
        error: {},
        success: {},
        data: {},
      });
    } catch (e) {
      console.log(e);
    }
  };

  const updateUser = async (reqBody) => {
    setUser({
      ...user,
      error: {},
      success: {},
    });

    try {
      const response = await fetch(userUrls.signUpUrl, {
        method: "PATCH",
        body: JSON.stringify(reqBody),
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });
      const data = await response.json();
      if (response.status != 201) {
        setUser({
          ...user,
        });
        return data;
      }
      setUser({
        ...user,
        isAuthenticated: true,
        data: data.data,
      });
      return data;
    } catch (e) {
      // console.log(e);
      return { error: "serve failed", message: "Update failed!" };
    }
  };

  const reserveTable = async (reqBody) => {
    try {
      const response = await fetch(userUrls.reservationUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(reqBody),
        credentials: "include",
      });
      const data = await response.json();
      return data;
    } catch (e) {
      return {
        error: "server failed",
        message: "failed to book the table.try again or call the restaurant",
      };
    }
  };

  useEffect(() => {
    fetchMenu();
    fetchUser();
  }, []);

  return (
    <>
      <DataContext
        value={{
          menu,
          user,
          reservation,
          cart,
          actions: {
            loginUser,
            signUpUser,
            logoutUser,
            updateUser,
            reserveTable,
            handleCart,
            deleteItemFromCart,
            increaseOrDecreseCartItem,
            changeMenuVariant,
            placeOrder,
            forgetPassword,
            resetPassword
          },
        }}
      >
        {children}
      </DataContext>
    </>
  );
}
