import Link from "next/link";
import type { RoomFilters } from "@/lib/types";

interface FilterBarProps {
  filters: RoomFilters;
}

// A plain GET form: submitting it updates the URL (?location=...&maxPrice=...),
// so filtered results can be bookmarked and shared.
export default function FilterBar({ filters }: FilterBarProps) {
  return (
    <form
      method="get"
      action="/"
      role="search"
      aria-label="Filter rooms"
      className="card grid gap-4 sm:grid-cols-[2fr_1fr_1fr_auto] sm:items-end"
    >
      <div>
        <label htmlFor="location" className="font-semibold">
          Location
        </label>
        <input
          id="location"
          name="location"
          type="text"
          placeholder="e.g. Manila, Cavite"
          defaultValue={filters.location ?? ""}
          className="input-field"
        />
      </div>
      <div>
        <label htmlFor="minPrice" className="font-semibold">
          Min price (₱)
        </label>
        <input
          id="minPrice"
          name="minPrice"
          type="number"
          min={0}
          step={500}
          defaultValue={filters.minPrice ?? ""}
          className="input-field"
        />
      </div>
      <div>
        <label htmlFor="maxPrice" className="font-semibold">
          Max price (₱)
        </label>
        <input
          id="maxPrice"
          name="maxPrice"
          type="number"
          min={0}
          step={500}
          defaultValue={filters.maxPrice ?? ""}
          className="input-field"
        />
      </div>
      <div className="flex gap-2">
        <button type="submit" className="btn-primary">
          Search
        </button>
        <Link href="/" className="btn-secondary">
          Clear
        </Link>
      </div>
    </form>
  );
}
