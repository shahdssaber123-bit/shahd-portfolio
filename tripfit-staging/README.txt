TripFit - restored original frontend, static build
==================================================

Serve this folder over http from the site root it will live at, e.g.
  python3 -m http.server 8080
then open http://localhost:8080
The build uses relative asset paths and a hash router, so it also works from a
sub-path such as /tripfit/. Path-style deep links (/tripfit/admin/dashboard)
are rewritten to their hash route on boot.

All data is served by a browser-local data layer, so there is no backend.
Data is seeded on first load and stored in localStorage under
tripfit_local_db_v1. To reset, clear that key.

Demo accounts (password for all: 123456)
  traveler@tripfit.com   traveler
  agency@tripfit.com     agency (Nile Compass Travel)
  admin@tripfit.com      admin
