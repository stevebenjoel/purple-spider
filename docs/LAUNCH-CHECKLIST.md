# Private launch checklist — not public website content

Implementation is not deployment approval. Do not deploy publicly, change production infrastructure or send real leads without explicit authorisation.

- [ ] Confirm Appwrite host, server version (SDK targets Cloud 2.7.x), project, region, database/table IDs and minimum runtime key scopes.
- [ ] Run setup twice against an isolated project; run ordinary-user and anonymous permission verification. Review schema permissions in Console.
- [ ] Verify fleet/estate HTTP submissions through the staging proxy, durable references, concurrent retries, private rows and shared throttling across replicas.
- [ ] Configure trusted proxy header overwrite, direct-port firewall, body-size/time limits and spoofed-header tests. Never set the trust flag on assumption.
- [ ] Confirm domain, DNS, HTTPS, runtime SITE_URL, canonical links, PNG social image, health check and staging noindex. Enable production indexing only on approval.
- [ ] Confirm public contact channels. Unverified phone, email, address, social, registration and WhatsApp details remain absent. A general contact form is currently the privacy-request channel; agree an alternative channel for outages before launch.
- [ ] Owner/privacy adviser approves controller identity, lawful processing basis, retention periods, deletion process, rights-request verification, response obligations, complaint/escalation route, Appwrite/hosting subprocessors, actual hosting region and international-transfer arrangements. Update public notice to reflect confirmed facts; do not invent them.
- [ ] Assign the privacy contact and operational enquiry reviewer. Confirm no marketing, unsolicited notifications or analytics.
- [ ] Verify backup ownership, retention, restoration, incident response, key rotation and scheduled limiter cleanup; test cleanup with synthetic expired records.
- [ ] Review all copy and social previews. Current projects are confirmed; facility ownership, routes, capacity, dates, availability and operator agreements remain unsupplied and are not claimed.
- [ ] Approve original illustrations as illustrative, font licence and future photography rights. See ASSETS.md. No company facility is depicted.
- [ ] Review accessibility results plus manual keyboard, zoom and screen-reader checks. Verify 360/390/768/1024/1440 widths and both primary CTAs above fold.
- [ ] Run quality gates, Docker smoke tests and client-bundle inspection on the final commit. Record any skipped live checks in the handover.
- [ ] Explicit owner release approval, tested image digest and rollback target recorded.
