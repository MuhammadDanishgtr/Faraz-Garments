"use client";

import { useCheckoutStore } from "@/store/checkoutStore";
import { PROVINCES, CITIES } from "@/lib/constants";
import { validatePakistaniPhone } from "@/lib/utils";

export default function ShippingForm({
  onNext,
}: {
  onNext: () => void;
}) {
  const { shippingAddress, setShippingAddress } = useCheckoutStore();
  const cities = shippingAddress.province
    ? CITIES[shippingAddress.province] || []
    : [];

  const isValid =
    shippingAddress.full_name.length >= 2 &&
    validatePakistaniPhone(shippingAddress.phone) &&
    shippingAddress.address_line1.length >= 5 &&
    shippingAddress.city &&
    shippingAddress.province;

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-foreground">Shipping Details</h2>
      <p className="text-sm text-muted">
        We deliver across Pakistan via TCS Courier
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Full Name *</label>
          <input
            type="text"
            value={shippingAddress.full_name}
            onChange={(e) => setShippingAddress({ full_name: e.target.value })}
            className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
            placeholder="Muhammad Ahmad"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">
            Phone Number *
          </label>
          <input
            type="tel"
            value={shippingAddress.phone}
            onChange={(e) => setShippingAddress({ phone: e.target.value })}
            className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
            placeholder="03001234567"
          />
          {shippingAddress.phone &&
            !validatePakistaniPhone(shippingAddress.phone) && (
              <p className="text-red-500 text-xs mt-1">
                Enter a valid Pakistani mobile number (03XXXXXXXXX)
              </p>
            )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">
          Address Line 1 *
        </label>
        <input
          type="text"
          value={shippingAddress.address_line1}
          onChange={(e) =>
            setShippingAddress({ address_line1: e.target.value })
          }
          className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
          placeholder="House/Flat #, Street, Area"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">
          Address Line 2
        </label>
        <input
          type="text"
          value={shippingAddress.address_line2}
          onChange={(e) =>
            setShippingAddress({ address_line2: e.target.value })
          }
          className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
          placeholder="Landmark (optional)"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Province *</label>
          <select
            value={shippingAddress.province}
            onChange={(e) =>
              setShippingAddress({ province: e.target.value, city: "" })
            }
            className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary bg-white"
          >
            <option value="">Select Province</option>
            {PROVINCES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">City *</label>
          <select
            value={shippingAddress.city}
            onChange={(e) => setShippingAddress({ city: e.target.value })}
            disabled={!shippingAddress.province}
            className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary bg-white disabled:bg-cream"
          >
            <option value="">Select City</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Postal Code</label>
          <input
            type="text"
            value={shippingAddress.postal_code}
            onChange={(e) =>
              setShippingAddress({ postal_code: e.target.value })
            }
            className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
            placeholder="Optional"
          />
        </div>
      </div>

      <button
        onClick={onNext}
        disabled={!isValid}
        className="w-full bg-primary hover:bg-primary-dark disabled:bg-muted text-white py-3 rounded-lg font-medium transition-colors mt-4"
      >
        Continue to Payment
      </button>
    </div>
  );
}
