TripFit - restored original frontend, static build
==================================================

Run: serve this folder over http (any static server), e.g.
  python3 -m http.server 8080
then open http://localhost:8080

All data is served by a browser-local data layer (src/services/localBackend.js),
so there is no backend to start. Data is seeded on first load and stored in
localStorage under the key tripfit_local_db_v1. To reset, clear that key.

Demo accounts (password for all: 123456)
  traveler@tripfit.com   traveler
  agency@tripfit.com     agency (Nile Compass Travel)
  admin@tripfit.com      admin

Pages: 22 routes, the original set.
