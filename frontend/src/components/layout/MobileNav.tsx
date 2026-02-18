"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Grid3X3, ShoppingBag, Package } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { cn } from "@/lib/utils";

export default function MobileNav() {
  const pathname = usePathname();
  const { itemCount, toggleDrawer } = useCartStore();

  const links = [
    { href: "/", label: "Home", icon: Home },
    { href: "/products", label: "Shop", icon: Grid3X3 },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-border z-50">
      <div className="flex items-center justify-around py-2">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex flex-col items-center gap-0.5 px-3 py-1 text-xs",
              pathname === href ? "text-primary" : "text-muted"
            )}
          >
            <Icon size={20} />
            <span>{label}</span>
          </Link>
        ))}
        <button
          onClick={toggleDrawer}
          className="flex flex-col items-center gap-0.5 px-3 py-1 text-xs text-muted relative"
        >
          <ShoppingBag size={20} />
          {itemCount > 0 && (
            <span className="absolute -top-0.5 right-1 bg-gold text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
              {itemCount}
            </span>
          )}
          <span>Cart</span>
        </button>
        <Link
          href="/track-order"
          className={cn(
            "flex flex-col items-center gap-0.5 px-3 py-1 text-xs",
            pathname.startsWith("/track-order") ? "text-primary" : "text-muted"
          )}
        >
          <Package size={20} />
          <span>Track Order</span>
        </Link>
      </div>
    </nav>
  );
}
