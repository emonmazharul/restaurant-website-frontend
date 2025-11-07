import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductVariant } from "./product_vriant";

export function MenuItems({
  menu,
  activeCategory,
  changeMenuVariant,
  handleCart,
}) {
  return (
    <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-2 gap-6 lg:w-3/6">
      {menu[activeCategory]?.map((item) => (
        <div
          id={item.category + 'Category'}
          key={item.id}
          className="border rounded-2xl shadow hover:shadow-lg flex flex-col"
        >
          <div className="p-4 flex-1 flex flex-col justify-between">
            <div>
              <h3 className="font-semibold text-lg">{item.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
              {item.variant && (
                <div className="mt-2">
                  {/* Your ProductVariant Component */}
                  <ProductVariant
                    category={activeCategory}
                    categoryId={item.id}
                    changeMenuVariant={changeMenuVariant}
                    variants={item.variant}
                  />
                </div>
              )}
            </div>
            <div className="flex justify-between items-center mt-4">
              <span className="font-bold">£{item.price}</span>
              <Button
                data-item={item.name}
                size="sm"
                onClick={() => handleCart({ ...item, quantity: 1 })}
              >
                <ShoppingCart />
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
