"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { formatPKR } from "@/lib/utils";
import type { CartItem as CartItemType } from "@/types";

export default function CartItem({ item }: { item: CartItemType }) {
  const { updateQuantity, removeItem } = useCartStore();

  return (
    <div className="flex gap-3 py-3 border-b border-border last:border-0">
      {/* Image placeholder */}
      <div className="w-16 h-20 bg-cream rounded shrink-0 flex items-center justify-center text-xs text-muted text-center px-1">
        {item.name.slice(0, 20)}
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-medium text-foreground line-clamp-1">
          {item.name}
        </h4>
        <div className="flex gap-2 text-xs text-muted mt-0.5">
          {item.size && <span>Size: {item.size}</span>}
          {item.color && <span>Color: {item.color}</span>}
        </div>
        <p className="text-sm font-bold text-primary mt-1">
          {formatPKR(item.price)}
        </p>

        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-2 border border-border rounded">
            <button
              onClick={() =>
                updateQuantity(
                  item.product_id,
                  Math.max(1, item.quantity - 1),
                  item.size,
                  item.color
                )
              }
              className="p-1 hover:bg-cream transition-colors"
            >
              <Minus size={14} />
            </button>
            <span className="text-sm font-medium w-6 text-center">
              {item.quantity}
            </span>
            <button
              onClick={() =>
                updateQuantity(
                  item.product_id,
                  item.quantity + 1,
                  item.size,
                  item.color
                )
              }
              className="p-1 hover:bg-cream transition-colors"
            >
              <Plus size={14} />
            </button>
          </div>
          <button
            onClick={() => removeItem(item.product_id, item.size, item.color)}
            className="text-muted hover:text-red-500 transition-colors p-1"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
