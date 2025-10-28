// pages/MenuPage.tsx
import { useContext, useState } from "react";
import { DataContext } from "../context/context";
import { CategoryMenu } from "../my_components/menu/categories";
import { MenuItems } from "../my_components/menu/menuItems";
import { Cart } from "../my_components/menu/cart";
import { categories } from "../lib/info";

export default function MenuPage() {
  const {
    menu,
    actions: {
      handleCart,
      changeMenuVariant,
      deleteItemFromCart,
      increaseOrDecreseCartItem,
    },
    cart,
  } = useContext(DataContext);

  const [activeCategory, setActiveCategory] = useState(categories[0]);

  const cartTotal = cart.length
    ? cart.reduce((total, item) => total + item.quantity * item.price, 0)
    : 0;

  return (
    <div className="flex flex-col lg:flex-row min-h-screen gap-6 p-4 lg:p-6">
      {/* Categories */}
      <CategoryMenu
        categories={categories}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />

      {/* Menu Items */}
      <MenuItems
        menu={menu}
        activeCategory={activeCategory}
        changeMenuVariant={changeMenuVariant}
        handleCart={handleCart}
      />

      {/* Cart */}
      <Cart
        cart={cart}
        cartTotal={cartTotal}
        increaseOrDecreseCartItem={increaseOrDecreseCartItem}
        deleteItemFromCart={deleteItemFromCart}
      />
    </div>
  );
}
