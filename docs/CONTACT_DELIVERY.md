# Contact inquiry delivery

The contact form opens a prefilled email draft addressed to the email in
`src/components/contact/contactDetails.ts` by default. The visitor reviews and
sends it in their email application. Opening a draft does not confirm delivery.

To use direct delivery, configure `VITE_CONTACT_ENDPOINT` in the Vite
environment before building. The endpoint must accept a JSON POST with
`name`, `email`, `type`, `scope` and `message` fields and return a successful
HTTP status only after accepting the inquiry. Non-success responses and
network failures leave the entered values in place and show a retry message.
The form also remains available through the email link.

The endpoint URL is public in the client build. Configure the delivery service
separately. No delivery endpoint or credentials are included in this project.
