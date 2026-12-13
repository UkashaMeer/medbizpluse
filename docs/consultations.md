# Consultation requests

Use Node.js 22.13+ and run `npm ci` followed by `npm run dev`. The site and email endpoint run together. Run `npm test` to exercise the form API without sending email.

## Mailbox setup

1. If `.env.local` is missing, copy `.env.example` to `.env.local` in the project root.
2. Enter the full sending address in `GMAIL_ADDRESS` and its Google app password in `GMAIL_APP_PASSWORD`. Keep these on the server and out of Git. Never add a `VITE_` prefix.
3. The defaults use Gmail on port 465. For another provider, set `SMTP_HOST` and `SMTP_PORT` to its SMTP settings. Port 465 uses implicit TLS. Other ports require STARTTLS.
4. The default `BOOKING_TO` sends to `ukashacoder@gmail.com,medbizpluse@gmail.com`. Set it to a comma-separated list of inboxes if you want to change the recipients. Each address must accept the email or the form will report a delivery problem. Restart the server after changing these values.

Reply to the request email to confirm the time with the visitor. The form does not book a calendar event, block duplicate times, or check holidays. Edit the schedule in [shared/booking.js](../shared/booking.js). The default is eight workweeks of 30-minute meetings from 9 AM to 5 PM Central with an hour of lead time.

## Deployment

Run `npm run build` and `npm start` on a Node host. Set `GMAIL_ADDRESS`, `GMAIL_APP_PASSWORD`, `SMTP_HOST`, `SMTP_PORT`, and `BOOKING_TO` in the hosting dashboard. The server serves `dist` and handles `POST /api/consultations` on `PORT` (default 3000). A static upload of `dist` alone cannot send mail. A host with Node functions can instead route the same endpoint to [api/consultations.js](../api/consultations.js).

The endpoint limits requests per connected IP in each server process. Behind a proxy, configure rate limiting at the host to account for shared proxy addresses and multiple instances.
