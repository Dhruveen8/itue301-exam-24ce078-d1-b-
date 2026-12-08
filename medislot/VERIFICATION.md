# Verification record

Verified on 8 December 2026.

- All backend JavaScript files passed node --check.
- Frontend production build passed using locally installed Vite 8.2.1 and React packages from the existing workspace. A clean installation of package.json versions remains pending because DNS prevented npm registry access.
- Eager main bundle measured 236.56 kB. Lazy main bundle measured 236.53 kB with a separate 0.22 kB DoctorPanel chunk.
- Fixed missing React bindings in JSX components.
- Fixed cancelled-to-booked transition and guarded concurrent cancellation/status changes with conditional database updates.
- Registered logging before body parsing so malformed JSON requests are logged.
- Added index initialization before accepting requests. Slot uniqueness is enforced by MongoDB for active appointments.
- Explicit collection names are User, Doctor and Appointment.

## Pending runtime requirements
Backend startup, authentication and role checks, all eight API endpoint tests, MongoDB validation/index behavior, booking fee and clash tests, cancellation/rebooking, cache measurements, reminder log ordering, and full browser flows require installed backend packages and a running MongoDB instance. They have not passed runtime verification.

Required Postman, Compass and Slow 3G screenshots and the final PDF report remain pending. No measured cache times have been invented.
