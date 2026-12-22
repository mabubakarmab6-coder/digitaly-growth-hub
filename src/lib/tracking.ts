type TrackParams = Partial<
  Record<
    "form_name" | "lead_type" | "service_name" | "event_id" | "error_type",
    string | undefined
  >
>;

/** Sends an event to public/tracking.js. Never pass names, emails or form answers. */
export function track(event: string, params: TrackParams = {}) {
  if (typeof window === "undefined") return;
  try {
    (
      window as unknown as { dymTrack?: { track: (e: string, p: TrackParams) => unknown } }
    ).dymTrack?.track(event, params);
  } catch {
    /* Measurement must never break the inquiry form. */
  }
}
