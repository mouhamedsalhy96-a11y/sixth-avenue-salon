"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Loader2,
} from "lucide-react";
import { bookingServices } from "@/lib/data";

type Status = "idle" | "loading" | "success" | "error";

type DateOption = {
  value: string;
  day: string;
  date: string;
  month: string;
  label: string;
};

function formatDateValue(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function buildDateOptions() {
  const dates: DateOption[] = [];
  const today = new Date();
  let index = 0;

  while (dates.length < 90 && index < 140) {
    const date = new Date(today);
    date.setDate(today.getDate() + index);

    const isWeekend = date.getDay() === 0 || date.getDay() === 6;

    if (!isWeekend) {
      dates.push({
        value: formatDateValue(date),
        day: date.toLocaleDateString("en-GB", { weekday: "short" }),
        date: date.toLocaleDateString("en-GB", { day: "2-digit" }),
        month: date.toLocaleDateString("en-GB", { month: "short" }),
        label: date.toLocaleDateString("en-GB", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
      });
    }

    index += 1;
  }

  return dates;
}

function buildTimeSlots() {
  const slots: string[] = [];

  for (let hour = 9; hour <= 16; hour += 1) {
    slots.push(`${String(hour).padStart(2, "0")}:00`);

    if (hour !== 16) {
      slots.push(`${String(hour).padStart(2, "0")}:30`);
    }
  }

  return slots;
}

export default function BookingForm() {
  const dateOptions = useMemo(() => buildDateOptions(), []);
  const timeSlots = useMemo(() => buildTimeSlots(), []);

  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedDate, setSelectedDate] = useState(dateOptions[0]?.value || "");
  const [selectedTime, setSelectedTime] = useState("");
  const [bookedTimes, setBookedTimes] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(true);
  const [datePage, setDatePage] = useState(0);

  const datesPerPage = 8;

  const maxDatePage = Math.max(
    0,
    Math.ceil(dateOptions.length / datesPerPage) - 1
  );

  const visibleDates = dateOptions.slice(
    datePage * datesPerPage,
    datePage * datesPerPage + datesPerPage
  );

  const selectedDateLabel =
    dateOptions.find((date) => date.value === selectedDate)?.label || "";

  const isSelectedDayFullyBooked =
    bookedTimes.length >= timeSlots.length && timeSlots.length > 0;

  useEffect(() => {
    if (!selectedDate) {
      return;
    }

    let active = true;
    const controller = new AbortController();

    const timeout = window.setTimeout(() => {
      controller.abort();
    }, 8000);

    fetch(`/api/bookings?date=${encodeURIComponent(selectedDate)}`, {
      signal: controller.signal,
      cache: "no-store",
    })
      .then((response) => response.json())
      .then((data) => {
        if (active) {
          setBookedTimes(data.bookedTimes || []);
        }
      })
      .catch(() => {
        if (active) {
          setBookedTimes([]);
        }
      })
      .finally(() => {
        if (active) {
          setLoadingSlots(false);
        }
      });

    return () => {
      active = false;
    };
  }, [selectedDate]);

  function handleDateSelect(date: string) {
    setSelectedDate(date);
    setSelectedTime("");
    setBookedTimes([]);
    setLoadingSlots(true);
    setStatus("idle");
    setErrorMessage("");
  }

  function goToPreviousDatePage() {
    setDatePage((current) => Math.max(0, current - 1));
  }

  function goToNextDatePage() {
    setDatePage((current) => Math.min(maxDatePage, current + 1));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      fullName: String(formData.get("fullName") || ""),
      phone: String(formData.get("phone") || ""),
      email: String(formData.get("email") || ""),
      service: String(formData.get("service") || ""),
      preferredDate: selectedDate,
      preferredTime: selectedTime,
      message: String(formData.get("message") || ""),
      consent: formData.get("consent") === "on",
    };

    if (!selectedDate || !selectedTime) {
      setStatus("error");
      setErrorMessage("Please choose a date and available time slot.");
      return;
    }

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Booking failed");
      }

      form.reset();
      setSelectedTime("");
      setBookedTimes((current) => [...current, payload.preferredTime]);
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again or call the salon directly."
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-card soft-shadow w-full max-w-full rounded-[3rem] p-8 md:p-10"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="text-sm font-semibold text-[#1F1F1F]"
          >
            Full name
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            className="mt-2 w-full rounded-2xl border border-[#9C7B6A]/20 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#9C7B6A]"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="text-sm font-semibold text-[#1F1F1F]"
          >
            Phone number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            className="mt-2 w-full rounded-2xl border border-[#9C7B6A]/20 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#9C7B6A]"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="text-sm font-semibold text-[#1F1F1F]"
          >
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="mt-2 w-full rounded-2xl border border-[#9C7B6A]/20 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#9C7B6A]"
          />
        </div>

        <div>
          <label
            htmlFor="service"
            className="text-sm font-semibold text-[#1F1F1F]"
          >
            Service
          </label>
          <select
            id="service"
            name="service"
            required
            defaultValue=""
            className="mt-2 w-full rounded-2xl border border-[#9C7B6A]/20 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#9C7B6A]"
          >
            <option value="" disabled>
              Select a service
            </option>
            {bookingServices.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-8 rounded-[2rem] border border-[#9C7B6A]/10 bg-white/55 p-4 md:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-[#1F1F1F]">
              <CalendarDays size={18} className="text-[#9C7B6A]" />
              Choose a date
            </div>
            <p className="mt-1 text-xs text-[#1F1F1F]/55">
              Weekdays only. Use the arrows to view up to 90 working days ahead.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goToPreviousDatePage}
              disabled={datePage === 0}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#9C7B6A]/20 bg-white text-[#1F1F1F] transition hover:border-[#9C7B6A] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={18} />
            </button>

            <span className="min-w-[72px] text-center text-xs font-semibold text-[#1F1F1F]/55">
              {datePage + 1} / {maxDatePage + 1}
            </span>

            <button
              type="button"
              onClick={goToNextDatePage}
              disabled={datePage === maxDatePage}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#9C7B6A]/20 bg-white text-[#1F1F1F] transition hover:border-[#9C7B6A] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {visibleDates.map((date) => {
            const isSelected = selectedDate === date.value;

            return (
              <button
                key={date.value}
                type="button"
                onClick={() => handleDateSelect(date.value)}
                className={`rounded-2xl border px-3 py-3 text-center transition ${
                  isSelected
                    ? "border-[#1F1F1F] bg-[#1F1F1F] text-white"
                    : "border-[#9C7B6A]/20 bg-white text-[#1F1F1F] hover:border-[#9C7B6A]"
                }`}
              >
                <span
                  className={`block text-[11px] font-semibold uppercase tracking-[0.18em] ${
                    isSelected ? "text-[#D8C3B0]" : "text-[#9C7B6A]"
                  }`}
                >
                  {date.day}
                </span>
                <span className="mt-1 block font-serif text-2xl font-semibold">
                  {date.date}
                </span>
                <span
                  className={`mt-0.5 block text-xs ${
                    isSelected ? "text-white/70" : "text-[#1F1F1F]/60"
                  }`}
                >
                  {date.month}
                </span>
              </button>
            );
          })}
        </div>

        {selectedDateLabel && (
          <p className="mt-4 rounded-2xl bg-[#F8F3EF] px-4 py-3 text-sm font-medium text-[#1F1F1F]/70">
            Selected date:{" "}
            <span className="text-[#9C7B6A]">{selectedDateLabel}</span>
          </p>
        )}
      </div>

      <div className="mt-8 rounded-[2rem] border border-[#9C7B6A]/10 bg-white/55 p-4 md:p-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-[#1F1F1F]">
              <Clock size={18} className="text-[#9C7B6A]" />
              Choose a time
            </div>
            <p className="mt-1 text-xs text-[#1F1F1F]/55">
              Booked slots are blocked automatically.
            </p>
          </div>

          {isSelectedDayFullyBooked && !loadingSlots && (
            <p className="w-fit rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">
              Fully booked
            </p>
          )}
        </div>

        {loadingSlots ? (
          <div className="mt-4 flex items-center gap-2 rounded-2xl bg-white p-4 text-sm text-[#1F1F1F]/60">
            <Loader2 size={18} className="animate-spin text-[#9C7B6A]" />
            Loading available times
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-5">
            {timeSlots.map((time) => {
              const isBooked = bookedTimes.includes(time);
              const isSelected = selectedTime === time;

              return (
                <button
                  key={time}
                  type="button"
                  disabled={isBooked}
                  onClick={() => setSelectedTime(time)}
                  className={`rounded-full border px-4 py-3 text-sm font-semibold transition ${
                    isBooked
                      ? "cursor-not-allowed border-zinc-200 bg-zinc-100 text-zinc-400 line-through"
                      : isSelected
                        ? "border-[#1F1F1F] bg-[#1F1F1F] text-white"
                        : "border-[#9C7B6A]/20 bg-white text-[#1F1F1F] hover:border-[#9C7B6A]"
                  }`}
                >
                  {time}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="mt-6">
        <label
          htmlFor="message"
          className="text-sm font-semibold text-[#1F1F1F]"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Tell us what you would like, or add any useful appointment details."
          className="mt-2 w-full rounded-2xl border border-[#9C7B6A]/20 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#9C7B6A]"
        />
      </div>

      <label className="mt-6 flex gap-3 text-sm leading-6 text-[#1F1F1F]/65">
        <input
          name="consent"
          type="checkbox"
          required
          className="mt-1 h-4 w-4 rounded border-[#9C7B6A]/30"
        />
        <span>
          I agree for 6th Avenue Hair & Beauty to contact me about this booking
          request.
        </span>
      </label>

      <button
        type="submit"
        disabled={status === "loading" || !selectedDate || !selectedTime}
        className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#1F1F1F] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#9C7B6A] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "loading" ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Sending request
          </>
        ) : (
          <>
            <CalendarDays size={18} />
            Send Booking Request
          </>
        )}
      </button>

      {status === "success" && (
        <div className="mt-6 flex items-start gap-3 rounded-2xl bg-green-50 p-4 text-sm leading-6 text-green-800">
          <CheckCircle2 className="mt-0.5 shrink-0" size={18} />
          <span>
            Your booking request has been sent. The salon will contact you to
            confirm.
          </span>
        </div>
      )}

      {status === "error" && (
        <div className="mt-6 rounded-2xl bg-red-50 p-4 text-sm leading-6 text-red-800">
          {errorMessage ||
            "Something went wrong. Please try again or call the salon directly."}
        </div>
      )}
    </form>
  );
}