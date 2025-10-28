import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";

export function ProductVariant(props) {
  const [selectedVariant, changeSelectedVariant] = useState({
    variant: "Chicken",
    price: 10.5,
  });

  const handleVariantChange = (newVariant) => {
    changeSelectedVariant({
      ...selectedVariant,
      variant: newVariant.variant,
      price: newVariant.price,
    });
    props.changeMenuVariant(props.category, props.categoryId, newVariant);
  };
  const variantObject = JSON.parse(props.variants);
  return (
    <div className="md:my-2 text-left text-indigo-500">
      {variantObject.info ? (
        <span>{variantObject.info}</span>
      ) : (
        <div className="flex flex-wrap gap-2">
          {variantObject.map((item, index) => {
            return (
              <div key={index}>
                <Checkbox
                  id={item.vairant}
                  checked={selectedVariant.variant == item.variant}
                  onCheckedChange={() => {
                    handleVariantChange(item);
                  }}
                />
                <label
                  className="ml-3 text-gray-600 text-sm font-normal"
                  htmlFor={item.variant}
                >
                  {item.variant} £{item.price}
                </label>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
