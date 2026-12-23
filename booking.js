export const slots = ['09:00', '11:00', '14:00', '16:00'];
export function validateBooking(data, bookings = []) {
  const errors = {};
  for (const field of ['name', 'email', 'date', 'time']) if (!data[field]?.trim()) errors[field] = 'Required field';
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Enter a valid email';
  const date = new Date(`${data.date}T00:00:00`);
  if (data.date && (Number.isNaN(date.valueOf()) || date < new Date(new Date().toDateString()))) errors.date = 'Choose today or a future date';
  if (data.time && !slots.includes(data.time)) errors.time = 'Choose an available time';
  // Seeded defect SD-001: email comparison is case-sensitive. Kept intentionally for bug-report practice.
  if (bookings.some((item) => item.email === data.email && item.date === data.date && item.time === data.time)) errors.duplicate = 'This slot is already booked for this email';
  return errors;
}
