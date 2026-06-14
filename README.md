# 6th Avenue Hair & Beauty Website

A modern salon website and booking system built for 6th Avenue Hair & Beauty, a hair and beauty salon in Ulverston, Cumbria.

The goal of this project was to create something more useful than a simple brochure website. The site gives customers a clean way to browse services, view recent work, check reviews, contact the salon, and request an appointment online. The owner also has a private admin area to manage booking requests.

## Live Features

- Modern responsive salon website
- Homepage with featured services, reviews and selected gallery images
- Full gallery page for hair, nails, brows, lashes and aesthetics work
- Services page
- Reviews page
- Contact page with Google Map
- Online booking request form
- Custom date selector
- Time slot selection
- Booked time slots are blocked automatically
- Booking data stored in Supabase
- Email notification sent to the owner when a booking is submitted
- Admin login
- Admin dashboard for viewing booking requests
- Booking status updates:
  - New
  - Confirmed
  - Completed
  - Cancelled
- Cancelled/completed bookings free the slot again
- Mobile-friendly layout

## Tech Stack

- Next.js
- TypeScript
- Tailwind CSS
- Supabase
- Resend
- Vercel

## Pages

### Public Pages

- `/`
- `/services`
- `/gallery`
- `/reviews`
- `/booking`
- `/contact`

### Admin Pages

- `/admin/login`
- `/admin/bookings`

## Booking Flow

1. Customer chooses a service.
2. Customer selects an available date.
3. Customer chooses an available time slot.
4. Booking request is saved in Supabase.
5. The owner receives an email notification.
6. The request appears in the admin dashboard.
7. The owner can mark the booking as confirmed, completed or cancelled.

## Environment Variables

Create a `.env.local` file locally with:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
OWNER_EMAIL=
RESEND_API_KEY=
ADMIN_PASSWORD=
