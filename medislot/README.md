# MediSlot clinic booking

## Run
Use Node.js 20+ and MongoDB. In backend, run `npm install`, copy `.env.example` to `.env`, set MONGO_URI and JWT_SECRET, then run `npm run seed` and `npm start`. Optional SEED_DOCTOR_EMAIL and SEED_DOCTOR_PASSWORD in .env create a doctor login during seeding. In frontend, run `npm install`, copy `.env.example` to `.env`, and run `npm run dev`. Open the Vite URL and register a patient.

## API
Eight routes at /api/v1 cover register, login, doctor list and availability, booking, patient list, cancellation and status transitions. This is Richardson level 2 because endpoints use resource URLs, HTTP methods and status codes.

## Evidence to record
| Build | Main JS | Gzip |
|---|---:|---:|
| Eager DoctorPanel | 236.56 kB | 75.63 kB |
| Lazy DoctorPanel | 236.53 kB | 75.66 kB |
Measured locally using existing Vite 8.2.1 and existing React dependencies because npm downloads were unavailable. Declared package versions still need a clean install verification. Lazy build emits DoctorPanel-C6AGdQ2t.js at 0.22 kB (0.18 kB gzip).
Capture the DoctorPanel chunk in the Vite build and in DevTools Network with Slow 3G when opening /doctor.

Cache GET /api/v1/doctors in Postman six times, alternating three MISS requests after TTL expiry or invalidation with three HIT requests. Record elapsed times:
| Request | 1 | 2 | 3 | Average |
|---|---:|---:|---:|---:|
| MISS | pending | pending | pending | pending |
| HIT | pending | pending | pending | pending |
Interpretation requires measured data. Record X-Cache MISS and HIT headers. The server log for POST /api/v1/appointments should precede [REMINDER] done by about two seconds.

## Scaling
With three instances, node-cache is local to each process, so replace it with Redis or publish invalidations across instances. EventEmitter only reaches listeners in its own process, so use a durable shared queue with workers. A read-before-write slot check races across instances, so retain the MongoDB partial unique index and handle duplicate-key conflicts. Keep API instances stateless and share durable state through MongoDB, Redis and the queue.
