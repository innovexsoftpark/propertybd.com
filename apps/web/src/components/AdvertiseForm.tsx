"use client";

import { useState } from "react";

// Lead form for the advertise page. It is not connected to the API yet:
// submitting only shows a confirmation. The lead endpoint comes with the
// agent dashboard work, so nothing is sent or stored today.
export function AdvertiseForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <p
        role="status"
        className="rounded-xl border border-brand bg-brand/10 p-6 text-sm"
      >
        Thanks. This form is a preview and did not send anything yet. Once it is
        connected, our team will reply within one working day.
      </p>
    );
  }

  const field =
    "w-full rounded-lg border border-line bg-surface px-3 py-2.5 text-sm";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="grid gap-4 sm:grid-cols-2"
    >
      <label className="flex flex-col gap-1 text-sm font-medium">
        Your name
        <input required name="name" autoComplete="name" className={field} />
      </label>
      <label className="flex flex-col gap-1 text-sm font-medium">
        Mobile number
        <input
          required
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="01XXXXXXXXX"
          pattern="(\+?88)?01[3-9][0-9]{8}"
          title="A Bangladeshi mobile number, e.g. 01712345678"
          className={field}
        />
      </label>
      <label className="flex flex-col gap-1 text-sm font-medium">
        I am
        <select name="role" className={field} defaultValue="owner">
          <option value="owner">An owner selling or renting</option>
          <option value="agent">A property agent</option>
          <option value="developer">A developer with a project</option>
          <option value="dealer">A car dealer</option>
        </select>
      </label>
      <label className="flex flex-col gap-1 text-sm font-medium">
        Number of listings
        <select name="volume" className={field} defaultValue="1">
          <option value="1">Just one</option>
          <option value="2-10">2 to 10</option>
          <option value="11-50">11 to 50</option>
          <option value="50+">More than 50</option>
        </select>
      </label>
      <label className="flex flex-col gap-1 text-sm font-medium sm:col-span-2">
        What would you like to promote? (optional)
        <textarea
          name="message"
          rows={3}
          placeholder="For example: a 3 bed flat in Mirpur, or a new project in Purbachal"
          className={field}
        />
      </label>
      <div className="sm:col-span-2">
        <button
          type="submit"
          className="rounded-lg bg-brand px-6 py-2.5 text-sm font-semibold text-on-brand"
        >
          Request a call back
        </button>
      </div>
    </form>
  );
}
