import { useContext } from "react";
import { DataContext } from "../context/context";
import { MenuDetails } from "../my_components/menu_details";
import { Cart } from "../my_components/cart";

const categories = [
  "startar",
  "traditional",
  "tandoori",
  "biryani",
  "rice",
  "bread",
];

export default function MenuPage() {
  const {
    menu,
    actions: { handleCart, changeMenuVariant },
  } = useContext(DataContext);
  return (
    <div className="flex min-h-screen p-6 gap-6 scroll-smooth">
      {/* Left Sidebar Categories */}
      <div className="w-1/6 space-y-2 sticky top-6 h-fit">
        {categories.map((category) => (
          <a
            key={category}
            href={`#${category.toLowerCase().replace(/\s+/g, "-")}`}
            className="block text-left px-4 py-2 rounded-md hover:bg-gray-100 font-medium"
          >
            {category.toLocaleUpperCase()}
          </a>
        ))}
      </div>
      {menu.startar ? (
        <MenuDetails
          menuItems={menu}
          changeMenuVariant={changeMenuVariant}
          handleCart={handleCart}
        />
      ) : null}
      {/* cart */}
      <Cart />
    </div>
  );
}
