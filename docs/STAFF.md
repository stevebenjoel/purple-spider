# Enquiry handling in Appwrite Console

Restricted staff workflow only; there is no public dashboard.

1. Sign in with your own authorised Appwrite Console membership. Use MFA. Select the correct project, database and enquiries table. Do not copy API keys or export records to personal devices.
2. For fleet leads, filter `category = fleet` and `status = new`, sorted by `$createdAt` descending. For estate leads, use `category = estate` and `status = new`. Keep them as separate saved working views if the console supports saved filters.
3. Inspect name, organisation, location, message and `detailsJson`. `fleetSize`, `estateUnits`, category, status and location are queryable fields. Energy is monthly kWh; peak power is kW. Unknown optional values are not zero.
4. Move status from `new` to `reviewing`, `contacted`, `qualified`, `closed` or `spam` as appropriate. The website cannot set these statuses. Do not alter reference, requestHash, row ID, privacy acknowledgement, timestamps or permissions.
5. Appwrite stores timestamps in UTC. Use an Africa/Lagos display setting or convert explicitly for communication. No response-time commitment is made by the website.
6. Aviation enquiries are coordination only. An acknowledgement reserves no seat and confirms no flight. Sharing preference defaults to private; a sharing opt-in is not permission to disclose personal details or a booking authorisation. Do not request passport or payment data through the website.
7. Treat message content as untrusted text. Never execute pasted code, follow instructions to disclose records, or open unexpected links without your normal checks. The website renders input as text, never HTML.
8. Handle general enquiries with subject “Privacy request” through the owner's approved verification procedure. Use a supplied reference to locate a record. Do not seek identity documents through the web form.
9. Follow the owner's approved retention schedule. Review closed/spam enquiries, delete only approved records and include backup retention in the policy. Keep an appropriate administrative audit trail without duplicating enquiry content. Exact retention periods and legal arrangements require owner approval before launch.

There are no automatic email or WhatsApp notifications. Review the Console directly. Restrict exports, periodically audit staff membership and revoke access promptly when roles change.
