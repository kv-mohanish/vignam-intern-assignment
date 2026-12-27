"use client";

import { useState } from "react";

export default function UploadPreview() {
  const [message, setMessage] = useState("");
  return (
    <section id="upload" className="mx-auto max-w-7xl px-6 py-16">
      <div className="rounded-3xl border border-black/10 bg-neutral-50 p-8">
        <h2 className="text-2xl font-semibold">Try the CAD file picker</h2>
        <p className="my-3 text-neutral-600">A local-only prototype. Files are never uploaded, stored or sent to a manufacturing service.</p>
        <label htmlFor="cad-file" className="font-medium">Choose a STEP, STL or IGES file (up to 20 MB)</label>
        <input id="cad-file" type="file" accept=".step,.stp,.stl,.iges,.igs"
          className="mt-3 block max-w-full rounded border border-neutral-300 p-2"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (!file) return setMessage("");
            if (!/\.(step|stp|stl|iges|igs)$/i.test(file.name) || file.size > 20 * 1024 * 1024) {
              event.target.value = "";
              return setMessage("Choose a supported CAD format under 20 MB.");
            }
            setMessage(`${file.name} — ${(file.size / 1024).toFixed(1)} KB selected locally.`);
          }}
        />
        <p role="status" className="mt-3 text-neutral-700">{message}</p>
      </div>
    </section>
  );
}
