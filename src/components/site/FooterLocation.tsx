import { useEffect, useState } from "react";
import { MAP_URL } from "./constants";
import { ExternalButton } from "./parts";

// Coordinates from the place pin in MAP_URL.
const locationCoordinates = "26.9532127,75.864946";

/** The footer's address and a small Google map. */
export function FooterLocation() {
  const [ready, setReady] = useState(false);
  const key = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY"];
  useEffect(() => {
    // Never expose credential-bearing preview hostnames to external map requests.
    const host = window.location.hostname;
    setReady(!host.endsWith(".lovableproject.com") && host !== "localhost" && host !== "127.0.0.1");
  }, []);
  const embedUrl = key
    ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(key)}&q=${encodeURIComponent(locationCoordinates)}&zoom=16`
    : null;
  return (
    <div className="foot">
      <div>
        <h2 className="h2">Based in Jaipur, working worldwide</h2>
        <p>
          We work with businesses anywhere. If you’d like to visit us in Jaipur, India, please write
          first.
        </p>
        <ExternalButton href={MAP_URL} yellow>
          Find us on the map
        </ExternalButton>
      </div>
      <div className="map vis">
        {ready && embedUrl ? (
          <iframe
            title="DigitalyMarket location on Google Maps"
            src={embedUrl}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <span>Jaipur, Rajasthan, India</span>
        )}
      </div>
    </div>
  );
}
