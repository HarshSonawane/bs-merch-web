"use client";

import { Input } from "@/components/ui/Input";
import type { Address } from "@/lib/types";

type AddressFormProps = {
  value: Address;
  onChange: (partial: Partial<Address>) => void;
  errors?: Partial<Record<keyof Address, string>>;
};

export function AddressForm({ value, onChange, errors = {} }: AddressFormProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <Input
          label="Full name / company"
          name="name"
          value={value.name}
          onChange={(e) => onChange({ name: e.target.value })}
          error={errors.name}
        />
      </div>
      <div className="sm:col-span-2">
        <Input
          label="Phone"
          name="phone"
          type="tel"
          value={value.phone}
          onChange={(e) =>
            onChange({ phone: e.target.value.replace(/\D/g, "").slice(0, 10) })
          }
          error={errors.phone}
        />
      </div>
      <div className="sm:col-span-2">
        <Input
          label="Address line 1"
          name="line1"
          value={value.line1}
          onChange={(e) => onChange({ line1: e.target.value })}
          error={errors.line1}
        />
      </div>
      <div className="sm:col-span-2">
        <Input
          label="Address line 2"
          name="line2"
          value={value.line2}
          onChange={(e) => onChange({ line2: e.target.value })}
          hint="Optional"
        />
      </div>
      <Input
        label="City"
        name="city"
        value={value.city}
        onChange={(e) => onChange({ city: e.target.value })}
        error={errors.city}
      />
      <Input
        label="State"
        name="state"
        value={value.state}
        onChange={(e) => onChange({ state: e.target.value })}
        error={errors.state}
      />
      <Input
        label="PIN code"
        name="pincode"
        value={value.pincode}
        onChange={(e) =>
          onChange({ pincode: e.target.value.replace(/\D/g, "").slice(0, 6) })
        }
        error={errors.pincode}
      />
    </div>
  );
}
