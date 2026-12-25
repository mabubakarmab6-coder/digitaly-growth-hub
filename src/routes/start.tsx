import { createFileRoute, redirect } from "@tanstack/react-router";

/** The old inquiry address. The form is now on the Contact page. */
export const Route = createFileRoute("/start")({
  beforeLoad: () => {
    throw redirect({ href: "/contact", statusCode: 301 });
  },
});
