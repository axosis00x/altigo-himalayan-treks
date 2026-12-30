"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Minus, Plus } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Panel } from "@/components/dashboard/page-ui";
import { FormError, FormField } from "@/components/form-field";
import SelectField from "@/components/select-field";
import SignInPrompt from "@/components/sign-in-prompt";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { formatDate, formatUsd, parsePrice } from "@/lib/format";
import type { TrekPackage } from "@/lib/packages";

const TRIP_STYLES = [
  { value: "balanced", label: "Balanced" },
  { value: "comfort", label: "Comfort-focused" },
  { value: "adventure", label: "Adventure-focused" },
  { value: "photography", label: "Photography-focused" },
];

const STAYS = [
  { value: "standard", label: "Standard tea house" },
  { value: "premium", label: "Premium lodge" },
  { value: "mixed", label: "Mixed" },
];

const ADD_ONS = ["Private Transport", "Single Room Upgrade", "Extra Porter", "Airport Drop"];

/** Reads group-size labels such as "2-4 Pax", "4+ Pax" and "1 Pax". */
function parseTier(label: string) {
  const [first = 1, second] = (label.match(/\d+/g) ?? []).map(Number);
  if (second) return { min: first, max: second };
  return { min: first, max: label.includes("+") ? Infinity : first };
}

function pricePerPerson(pricing: TrekPackage["pricing"], people: number) {
  // Tiers can overlap ("2-4" and "4+"); the larger group's price wins.
  const tier = [...pricing]
    .sort((a, b) => parseTier(b.label).min - parseTier(a.label).min)
    .find(({ label }) => {
      const { min, max } = parseTier(label);
      return people >= min && people <= max;
    });
  return parsePrice(tier?.price ?? pricing[0]?.price ?? "");
}

export default function BookingForm({
  packages,
  destinations,
  initialPackageId,
  user,
}: {
  packages: Pick<TrekPackage, "id" | "name" | "pricing">[];
  destinations: { id: string; name: string }[];
  initialPackageId?: string;
  user: { fullName: string; email: string } | null;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const nextPath = searchParams.size ? `${pathname}?${searchParams}` : pathname;

  const initialPackage = packages.find((item) => item.id === initialPackageId);
  const [packageId, setPackageId] = useState(initialPackage?.id ?? "");
  const [destinationId, setDestinationId] = useState(
    destinations.find((item) => item.id === initialPackage?.id)?.id ?? "",
  );
  const [startDate, setStartDate] = useState("");
  const [people, setPeople] = useState(1);
  const [tripStyle, setTripStyle] = useState("balanced");
  const [stay, setStay] = useState("standard");
  const [addOns, setAddOns] = useState<string[]>([]);

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [prompting, setPrompting] = useState(false);

  const selected = packages.find((item) => item.id === packageId);
  const destination = destinations.find((item) => item.id === destinationId);
  const unitPrice = selected ? pricePerPerson(selected.pricing, people) : 0;
  const total = unitPrice * people;
  const [firstName = "", ...otherNames] = user?.fullName.trim().split(/\s+/) ?? [];

  const choosePackage = (id: string) => {
    setPackageId(id);
    if (destinations.some((item) => item.id === id)) setDestinationId(id);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user) return setPrompting(true);
    if (!selected || !destination) return setError("Choose a package and a destination.");

    const form = new FormData(event.currentTarget);
    const text = (key: string) => String(form.get(key) ?? "").trim();
    const notes = [
      "Hello Altigo Treks, I would like to book a trek.",
      "",
      `Name: ${[text("firstName"), text("middleName"), text("lastName")].filter(Boolean).join(" ")}`,
      `Email: ${text("email")}`,
      `Phone: ${text("phone")}`,
      `Country: ${text("country")}`,
      `Pickup/Location: ${text("pickup")}`,
      `Destination: ${destination.name}`,
      `Package: ${selected.name}`,
      `Start Date: ${startDate}`,
      `No. of People: ${people}`,
      `Trip Style: ${tripStyle}`,
      `Accommodation: ${stay}`,
      `Add-ons: ${addOns.join(", ") || "None"}`,
      `Price per Person: ${formatUsd(unitPrice)}`,
      // The dashboard reads the quote back from this line.
      `Total Price: ${formatUsd(total)}`,
      "",
      `Customization Notes: ${text("customNotes") || "None"}`,
    ].join("\n");

    setError("");
    setSaving(true);
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          destination: destination.name,
          packageName: selected.name,
          startDate,
          people,
          notes,
        }),
      });
      if (response.ok) {
        setSaved(true);
      } else {
        const payload = await response.json().catch(() => null);
        setError(payload?.error || "Your booking wasn't sent. Please try again.");
      }
    } catch {
      setError("Your booking wasn't sent. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (saved) {
    return (
      <Panel>
        <div className="py-12 text-center">
          <h2 className="text-2xl font-semibold tracking-tight">Booking request sent</h2>
          <p className="mt-2 text-muted-foreground">
            You can follow its status from your dashboard.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild>
              <Link href="/dashboard/customer">See my bookings</Link>
            </Button>
            <Button variant="outline" onClick={() => setSaved(false)}>
              Book another trek
            </Button>
          </div>
        </div>
      </Panel>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start"
    >
      <div className="space-y-6">
        <Panel title="Trek">
          <div className="grid gap-5 sm:grid-cols-2">
            <SelectField
              id="package"
              label="Package"
              placeholder="Choose a package"
              value={packageId}
              onValueChange={choosePackage}
              options={packages.map((item) => ({ value: item.id, label: item.name }))}
            />
            <SelectField
              id="destination"
              label="Destination"
              placeholder="Choose a destination"
              value={destinationId}
              onValueChange={setDestinationId}
              options={destinations.map((item) => ({ value: item.id, label: item.name }))}
            />
            <FormField id="startDate" label="Start date">
              <Input
                id="startDate"
                type="date"
                required
                value={startDate}
                onChange={(event) => setStartDate(event.target.value)}
              />
            </FormField>
            <div className="space-y-2">
              <Label id="peopleLabel">People</Label>
              <div role="group" aria-labelledby="peopleLabel" className="flex items-center gap-4">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Fewer people"
                  disabled={people === 1}
                  onClick={() => setPeople(people - 1)}
                >
                  <Minus />
                </Button>
                <output className="min-w-6 text-center font-medium tabular-nums">{people}</output>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="More people"
                  disabled={people === 50}
                  onClick={() => setPeople(people + 1)}
                >
                  <Plus />
                </Button>
              </div>
            </div>
          </div>
        </Panel>

        <Panel title="Lead traveller">
          <div className="grid gap-5 sm:grid-cols-6">
            <FormField id="firstName" label="First name" className="sm:col-span-2">
              <Input
                id="firstName"
                name="firstName"
                required
                autoComplete="given-name"
                defaultValue={firstName}
              />
            </FormField>
            <FormField id="middleName" label="Middle name (optional)" className="sm:col-span-2">
              <Input id="middleName" name="middleName" autoComplete="additional-name" />
            </FormField>
            <FormField id="lastName" label="Last name" className="sm:col-span-2">
              <Input
                id="lastName"
                name="lastName"
                required
                autoComplete="family-name"
                defaultValue={otherNames.join(" ")}
              />
            </FormField>
            <FormField id="email" label="Email" className="sm:col-span-3">
              <Input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                defaultValue={user?.email}
              />
            </FormField>
            <FormField id="phone" label="Phone" className="sm:col-span-3">
              <Input id="phone" name="phone" type="tel" required autoComplete="tel" />
            </FormField>
            <FormField id="country" label="Country" className="sm:col-span-3">
              <Input id="country" name="country" required autoComplete="country-name" />
            </FormField>
            <FormField id="pickup" label="Pickup location" className="sm:col-span-3">
              <Input id="pickup" name="pickup" required placeholder="Hotel, airport or city" />
            </FormField>
          </div>
        </Panel>

        <Panel title="Preferences">
          <div className="grid gap-5 sm:grid-cols-2">
            <SelectField
              id="tripStyle"
              label="Trip style"
              value={tripStyle}
              onValueChange={setTripStyle}
              options={TRIP_STYLES}
            />
            <SelectField
              id="stay"
              label="Accommodation"
              value={stay}
              onValueChange={setStay}
              options={STAYS}
            />
            <fieldset className="sm:col-span-2">
              <legend className="mb-3 text-sm font-medium">Add-ons</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {ADD_ONS.map((item) => (
                  <label key={item} className="flex w-fit items-center gap-3 text-sm">
                    <Checkbox
                      checked={addOns.includes(item)}
                      onCheckedChange={(checked) =>
                        setAddOns(
                          checked ? [...addOns, item] : addOns.filter((entry) => entry !== item),
                        )
                      }
                    />
                    {item}
                  </label>
                ))}
              </div>
            </fieldset>
            <FormField id="customNotes" label="Notes (optional)" className="sm:col-span-2">
              <Textarea
                id="customNotes"
                name="customNotes"
                rows={4}
                placeholder="Food, fitness, alternate routes or special requests"
              />
            </FormField>
          </div>
        </Panel>
      </div>

      <div className="lg:sticky lg:top-24">
        <Panel title="Your booking">
          <dl className="space-y-3 text-sm">
            <SummaryRow label="Package" value={selected?.name} />
            <SummaryRow label="Start date" value={startDate && formatDate(startDate)} />
            <SummaryRow label="People" value={String(people)} />
            <SummaryRow label="Per person" value={selected && formatUsd(unitPrice)} />
            <div className="flex items-baseline justify-between border-t pt-4">
              <dt className="font-medium">Total</dt>
              <dd className="text-2xl font-semibold tracking-tight">
                {selected ? formatUsd(total) : "–"}
              </dd>
            </div>
          </dl>
          <div className="mt-5 space-y-3">
            <FormError>{error}</FormError>
            {user ? (
              <Button type="submit" size="lg" disabled={saving} className="w-full">
                {saving ? "Sending…" : "Request booking"}
              </Button>
            ) : (
              <Button type="button" size="lg" className="w-full" onClick={() => setPrompting(true)}>
                Sign in to book
              </Button>
            )}
          </div>
        </Panel>
      </div>

      <SignInPrompt open={prompting} onOpenChange={setPrompting} nextPath={nextPath} />
    </form>
  );
}

function SummaryRow({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right">{value || "–"}</dd>
    </div>
  );
}
