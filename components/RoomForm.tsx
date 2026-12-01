"use client";

import Link from "next/link";
import { useActionState } from "react";
import FieldError from "./FieldError";
import type { FormState, Room } from "@/lib/types";

interface RoomFormProps {
  action: (prevState: FormState, formData: FormData) => Promise<FormState>;
  room?: Room; // filled in when editing
  submitLabel: string;
}

const initialState: FormState = { message: null, errors: {} };

// Shared by "Post a Room" and "Edit Room"
export default function RoomForm({ action, room, submitLabel }: RoomFormProps) {
  const [state, formAction, isPending] = useActionState(action, initialState);
  const errors = state.errors ?? {};
  // After an error, show what the user typed. Otherwise show the saved room (when editing).
  const values = state.values;

  return (
    <form action={formAction} noValidate className="card space-y-5">
      {state.message && (
        <p id="form-message" role="alert" className="rounded-lg bg-red-50 p-3 text-red-800">
          {state.message}
        </p>
      )}

      <div>
        <label htmlFor="title" className="font-semibold">
          Title
        </label>
        <input
          id="title"
          name="title"
          type="text"
          defaultValue={values?.title ?? room?.title}
          aria-describedby="title-error"
          aria-invalid={errors.title ? true : undefined}
          className="input-field"
        />
        <FieldError id="title-error" errors={errors.title} />
      </div>

      <div>
        <label htmlFor="description" className="font-semibold">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          defaultValue={values?.description ?? room?.description}
          aria-describedby="description-error"
          aria-invalid={errors.description ? true : undefined}
          className="input-field"
        />
        <FieldError id="description-error" errors={errors.description} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="price" className="font-semibold">
            Monthly price (₱)
          </label>
          <input
            id="price"
            name="price"
            type="number"
            min={500}
            step={100}
            defaultValue={values?.price ?? room?.price}
            aria-describedby="price-error"
            aria-invalid={errors.price ? true : undefined}
            className="input-field"
          />
          <FieldError id="price-error" errors={errors.price} />
        </div>
        <div>
          <label htmlFor="location" className="font-semibold">
            Location (city, province)
          </label>
          <input
            id="location"
            name="location"
            type="text"
            defaultValue={values?.location ?? room?.location}
            aria-describedby="location-error"
            aria-invalid={errors.location ? true : undefined}
            className="input-field"
          />
          <FieldError id="location-error" errors={errors.location} />
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={isPending} className="btn-primary">
          {isPending ? "Saving..." : submitLabel}
        </button>
        <Link href={room ? `/rooms/${room.id}` : "/profile"} className="btn-secondary">
          Cancel
        </Link>
      </div>
    </form>
  );
}
