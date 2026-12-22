# Tracking contract v1.0.0

`public/tracking.js` handles consent, GTM loading and events for digitalymarket.com (DyM) and
mabubakar.digitalymarket.com (MA). Both sites must serve the same file; only `data-property` differs.

- GTM (`GTM-KKPZ3XL5`) is requested only after the visitor allows analytics or marketing.
- The choice lives in the `dym_consent` cookie on `.digitalymarket.com` for 180 days.
- Without consent, events are dropped, not queued.
- `[data-cookie-settings]` on any element reopens the choices.

| Event | Fires when | Main parameters |
| --- | --- | --- |
| `generate_lead` | The server confirms an inquiry (DyM) | `event_id`, `service_name`, `lead_type`, `form_name` |
| `inquiry_start` | First field edited | `form_name` |
| `inquiry_error` | Validation or submission fails | `error_type` |
| `cta_click` | A link that opens the inquiry form is clicked | `cta_text`, `cta_location` |
| `contact_click` | Email, phone or LinkedIn link is clicked | `contact_method`, `lead_type`, `cta_location` |
| `property_switch` | A link between DyM and MA is clicked | `destination_property`, `cta_location` |

Every event also carries `website_property`, `page_type` and `contract_version`.
GA4 supplies page views, scrolls, outbound clicks and downloads; do not push those.

Rules: never push names, emails, phone numbers, company names or form answers. New parameters must be
added to `ALLOWED` in `tracking.js`. `contact_click` shows intent, not a received enquiry.
Rollback: revert the commit and publish the previous version in Lovable.
