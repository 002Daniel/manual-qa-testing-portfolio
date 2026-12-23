import { slots, validateBooking } from './booking.js';
const form = document.querySelector('form'); const result = document.querySelector('#result'); let bookings = [];
document.querySelector('#time').innerHTML = `<option value="">Select a time</option>${slots.map((x) => `<option>${x}</option>`).join('')}`;
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form)); const errors = validateBooking(data, bookings);
  document.querySelectorAll('[data-error]').forEach((e) => { e.textContent = ''; });
  if (Object.keys(errors).length) { Object.entries(errors).forEach(([key, message]) => { const e = document.querySelector(`[data-error="${key}"]`); if (e) e.textContent = message; }); result.textContent = errors.duplicate || 'Please correct the highlighted fields.'; return; }
  bookings.push(data); form.reset(); result.textContent = `Reservation confirmed for ${data.date} at ${data.time}.`;
});
