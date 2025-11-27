import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";

export function ProductVariant(props) {
  const {category,categoryId,variants} = props
  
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
    props.changeMenuVariant(category, categoryId, newVariant);
  };
  return (
    <div className="md:my-2 text-left text-indigo-500">
      {variants.info ? (
        <span>{variants.info}</span>
      ) : (
        <div className="flex flex-wrap gap-2">
          {variants.map((item, index) => {
            return (
              <div key={index}>
                <Checkbox
                  data-variant={item.vairant + '-variant'}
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
