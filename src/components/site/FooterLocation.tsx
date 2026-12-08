import { MapPin, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

const locationUrl = "https://maps.app.goo.gl/2L7PwnkLXAcJ3Zsq5";
// Coordinates from the place pin in the user-supplied Google Maps link.
const locationCoordinates = "26.9532127,75.864946";

export function FooterLocation() {
  const [ready, setReady] = useState(false);
  const key = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY"];
  useEffect(() => {
    // Never expose credential-bearing preview hostnames to external map requests.
    setReady(!window.location.hostname.endsWith(".lovableproject.com") && window.location.hostname !== "localhost" && window.location.hostname !== "127.0.0.1");
  }, []);
  const embedUrl = key
    ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(key)}&q=${encodeURIComponent(locationCoordinates)}&zoom=16`
    : null;
  return (
    <section aria-labelledby="footer-location-title" className="mt-8 border-t border-hairline pt-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 id="footer-location-title" className="flex items-center gap-2 text-base font-semibold text-foreground">
          <MapPin className="h-4 w-4 text-primary" aria-hidden="true" /> Our Location
        </h3>
        <Button asChild variant="outline" size="sm">
          <a href={locationUrl} target="_blank" rel="noopener noreferrer">
            Open in Google Maps <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </Button>
      </div>
      {ready && embedUrl ? (
        <iframe
          title="DigitalyMarket location on Google Maps"
          src={embedUrl}
          className="block h-64 w-full rounded-md border border-hairline sm:h-72"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <div className="flex h-64 items-center justify-center rounded-md border border-hairline bg-surface sm:h-72">
          <Button asChild variant="outline">
            <a href={locationUrl} target="_blank" rel="noopener noreferrer">
              <MapPin className="h-4 w-4" aria-hidden="true" /> DigitalyMarket on Google Maps
            </a>
          </Button>
        </div>
      )}
    </section>
  );
}