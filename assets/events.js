/* ==========================================================================
   @ Bliss event data: THE ONE PLACE TO CHANGE A SESSION'S DATE, TIME, OR ZOOM.

   Every page reads its session from here, and computes the visible date and
   time (in English or Turkish), hidden form fields, registration cutoffs, and
   Google / Apple / Outlook calendar links from it. Nothing else to edit.

   start:   the session start as an exact moment in UTC (ends in "Z").
            Example: 6:30 PM New York (EST, UTC-5) = 23:30 UTC.
   minutes: total length of the session.
   zoom:    only for pages that gate the Zoom link behind registration.
            Stored base64-encoded (obscurity, not security).

   After changing a session here, also update that form's Web3Forms auto-reply
   (date, time, Zoom link) in the Web3Forms dashboard.
   ========================================================================== */
window.ATBLISS_EVENTS = {

  /* English /breathwork session: Thursday, December 17, 2026, 7:00 to 8:30 PM EST */
  'breathwork-en': {
    title: '@ Bliss | Somatic Breathwork Session',
    start: '2026-12-18T00:00:00Z',
    minutes: 90,
    zoom: 'aHR0cHM6Ly91czA2d2ViLnpvb20udXMvai85NzQ3NDI3Mjk1P3B3ZD1NRXBETDBOdlpXNWhUbGg1UTB3eGVtMVdVak1yZHowOQ=='
  },

  /* Turkish /tr/breathwork session: same session as English, shown in US Eastern time:
     17 Aralık 2026 Perşembe, 19:00 to 20:30 EST */
  'breathwork-tr': {
    title: '@ Bliss | Somatik Nefes Çalışması Seansı',
    start: '2026-12-18T00:00:00Z',
    minutes: 90,
    zoom: 'aHR0cHM6Ly91czA2d2ViLnpvb20udXMvai85NzQ3NDI3Mjk1P3B3ZD1NRXBETDBOdlpXNWhUbGg1UTB3eGVtMVdVak1yZHowOQ=='
  },

  /* Come Breathe With Me (English and Turkish pages share this):
     Wednesday, November 25, 2026, 21:00 Türkiye = 13:00 ET */
  'cbwm': {
    title: 'Come Breathe With Me',
    start: '2026-11-25T18:00:00Z',
    minutes: 90,
    zoom: 'aHR0cHM6Ly91czA2d2ViLnpvb20udXMvai84MjMyMTQ3MTgyND9wd2Q9ME9qc1dvYzFYcVRqR2gwcXduUFh0aFhnU05XOHZ5LjE='
  }

};
