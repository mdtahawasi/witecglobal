# Google Calendar booking on both Contact pages

## Visitor experience
- Add a booking section to the existing BIM and Construction Contact pages, preserving their current forms, contacts, copy and business figures.
- Visitors select the relevant work/service for the active division, choose **15, 30 or 60 minutes**, pick an available date and time, and enter their name, email and optional project notes.
- Booking hours: **Monday–Saturday, 9:00am–6:00pm, India time (Asia/Kolkata)**. Meetings must finish by 6pm; Sundays and past times are unavailable.
- Clearly label India time and show the visitor’s local-time equivalent before confirmation.
- Use the existing visual style, accessible controls, mobile layout, eight languages and Arabic RTL support.

## Google Calendar and Meet
- After approval, open the Google Calendar connection card so you can authorize the calendar account that will host meetings. No connection is currently available to this project’s agent.
- Verify calendar write access and Google Meet support, then use the connected account’s primary calendar unless another suitable calendar is selected during setup.
- Read free/busy information without exposing private event names, attendees or descriptions to visitors.
- Recheck availability immediately before booking, create the event with the visitor as an attendee, request Google Meet conference creation, and send Google’s invitation email.
- Show confirmed date, time, duration and Meet link only after Google confirms creation. If Meet creation is still pending, show that state and retrieve the link rather than inventing one or creating another event.

## Reliability and privacy
- Keep Google credentials and calendar calls server-side in Lovable Cloud; visitors will not need a website account.
- Validate service, duration, dates, working hours and visitor details on the server. Offer a bounded booking window; proposed default: the next 30 days.
- Use private booking reservations with atomic overlap protection across both divisions and idempotent submission handling to prevent repeated clicks or simultaneous requests creating duplicate bookings.
- Reconcile uncertain Google responses before releasing a reservation or retrying. Handle unavailable slots, no free times, expired connection, invitation errors and pending Meet links with clear visitor states.
- Keep visitor records inaccessible to public browser reads. Add bot protection to the public booking submission; any required setup will be surfaced rather than silently left unsecured.
- A shared calendar prevents BIM and Construction bookings from overlapping; division-specific service choices remain isolated.

## Technical implementation
- Add a shared booking component to the two Contact implementations and a shared schedule configuration with tested Asia/Kolkata date calculations.
- Add Lovable Cloud functions for availability and booking through the Google Calendar connector. Create a private reservations table with explicit grants, RLS and server-only access.
- Request conference creation with a unique request ID and `conferenceDataVersion=1`; use attendee updates for Google invitation delivery.
- Record the schedule as a confirmed booking-hours rule without altering unrelated office-hours copy.

## Verification and delivery
- Test the exact Monday–Saturday 9am–6pm rules, all three durations, Sunday rejection, closing-time boundaries, time-zone conversion, busy/all-day conflicts and concurrent duplicate submissions.
- Check both Contact pages on desktop and mobile, including loading, empty, failure and confirmation states.
- Verify one real booking end-to-end with an explicitly approved test attendee: event read-back, Meet link and invite delivery where observable; remove the test event afterward with approval.
- Report any Google-account restriction or missing authorization explicitly. **Do not publish the website.**