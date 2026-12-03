import { CalendarOff, Clock3, ShieldCheck } from "lucide-react";

export function BookingEmbed() {
  const bookingUrl = process.env.NEXT_PUBLIC_CAL_BOOKING_URL;

  if (!bookingUrl) {
    return (
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 sm:p-8" data-reveal>
        <div className="flex items-center gap-3">
          <CalendarOff aria-hidden="true" className="size-5 text-amber-800" />
          <h2 className="font-heading text-xl font-bold text-amber-950">Online booking is not connected yet</h2>
        </div>
        <p className="mt-4 text-sm leading-7 text-amber-950">
          Appointments are not being simulated. Online scheduling will become available once the approved booking provider and company calendar are connected.
        </p>
        <p className="mt-4 text-sm leading-7 text-amber-950">
          In the meantime, you can send a discovery enquiry and we will arrange a suitable time with you directly.
        </p>
        <div className="mt-6 rounded-xl border border-amber-200 bg-white p-4 text-xs leading-6 text-amber-900">
          Required configuration: <code className="font-mono">NEXT_PUBLIC_CAL_BOOKING_URL</code>. The provider’s own confirmation, calendar invitation and joining instructions remain the source of truth.
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 soft-shadow" data-motion="scale">
      <iframe
        src={bookingUrl}
        title="DXPRESS Intelligence discovery call booking"
        className="h-[42rem] w-full border-0"
        loading="lazy"
      />
      <div className="flex items-center justify-between gap-4 border-t border-slate-100 px-4 py-3 text-xs text-slate-600">
        <span className="flex items-center gap-2"><Clock3 aria-hidden="true" className="size-3.5 text-teal-dark" />30-minute introductory conversation</span>
        <span className="flex items-center gap-2"><ShieldCheck aria-hidden="true" className="size-3.5 text-teal-dark" />Provider-confirmed bookings only</span>
      </div>
    </div>
  );
}
