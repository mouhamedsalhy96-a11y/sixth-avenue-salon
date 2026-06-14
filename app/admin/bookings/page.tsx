"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  Loader2,
  LogOut,
  Mail,
  Phone,
  Search,
  User,
} from "lucide-react";

type Booking = {
  id: string;
  full_name: string;
  phone: string;
  email: string;
  service: string;
  preferred_date: string;
  preferred_time: string;
  message: string | null;
  status: "new" | "confirmed" | "completed" | "cancelled";
  created_at: string;
};

const statuses = ["new", "confirmed", "completed", "cancelled"] as const;

function statusClass(status: Booking["status"]) {
  if (status === "new") return "bg-blue-50 text-blue-700";
  if (status === "confirmed") return "bg-green-50 text-green-700";
  if (status === "completed") return "bg-zinc-100 text-zinc-700";
  return "bg-red-50 text-red-700";
}

function formatDate(date: string) {
  return new Date(`${date}T12:00:00`).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatCreatedAt(date: string) {
  return new Date(date).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [errorMessage, setErrorMessage] = useState("");

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const matchesStatus =
        statusFilter === "all" || booking.status === statusFilter;

      const searchableText = [
        booking.full_name,
        booking.phone,
        booking.email,
        booking.service,
        booking.preferred_date,
        booking.preferred_time,
        booking.status,
      ]
        .join(" ")
        .toLowerCase();

      return matchesStatus && searchableText.includes(search.toLowerCase());
    });
  }, [bookings, search, statusFilter]);

  async function loadBookings() {
    setLoading(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/admin/bookings");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to load bookings");
      }

      setBookings(data.bookings || []);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Unable to load bookings"
      );
    } finally {
      setLoading(false);
    }
  }

  async function updateStatus(id: string, status: Booking["status"]) {
    setUpdatingId(id);
    setErrorMessage("");

    try {
      const response = await fetch("/api/admin/bookings", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id, status }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to update booking");
      }

      setBookings((current) =>
        current.map((booking) =>
          booking.id === id ? { ...booking, status } : booking
        )
      );
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Unable to update booking"
      );
    } finally {
      setUpdatingId("");
    }
  }

  async function handleLogout() {
    await fetch("/api/logout", {
      method: "POST",
    });

    window.location.href = "/admin/login";
  }

  useEffect(() => {
    let active = true;

    fetch("/api/admin/bookings")
      .then((response) => response.json())
      .then((data) => {
        if (active) {
          setBookings(data.bookings || []);
        }
      })
      .catch(() => {
        if (active) {
          setErrorMessage("Unable to load bookings");
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="py-12">
      <div className="container-soft">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#9C7B6A]">
              Owner Dashboard
            </p>
            <h1 className="mt-3 font-serif text-5xl font-semibold text-[#1F1F1F]">
              Booking Requests
            </h1>
            <p className="mt-4 text-sm leading-7 text-[#1F1F1F]/60">
              Manage appointment requests, contact clients and update booking status.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={loadBookings}
              className="rounded-full border border-[#9C7B6A]/20 bg-white px-5 py-3 text-sm font-semibold text-[#1F1F1F] transition hover:border-[#9C7B6A]"
            >
              Refresh
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-full bg-[#1F1F1F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#9C7B6A]"
            >
              <LogOut size={17} />
              Logout
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-4 rounded-[2rem] bg-white p-4 soft-shadow md:grid-cols-[1fr_220px]">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9C7B6A]"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name, phone, email, service or date"
              className="w-full rounded-full border border-[#9C7B6A]/20 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#9C7B6A]"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-full border border-[#9C7B6A]/20 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#9C7B6A]"
          >
            <option value="all">All statuses</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        {errorMessage && (
          <div className="mt-6 rounded-2xl bg-red-50 p-4 text-sm text-red-800">
            {errorMessage}
          </div>
        )}

        {loading ? (
          <div className="mt-10 flex items-center gap-3 rounded-[2rem] bg-white p-8 text-[#1F1F1F]/60 soft-shadow">
            <Loader2 className="animate-spin text-[#9C7B6A]" />
            Loading bookings
          </div>
        ) : (
          <div className="mt-8 grid gap-5">
            {filteredBookings.length === 0 ? (
              <div className="rounded-[2rem] bg-white p-8 text-center text-sm text-[#1F1F1F]/60 soft-shadow">
                No bookings found.
              </div>
            ) : (
              filteredBookings.map((booking) => {
                const phoneHref = `tel:${booking.phone.replace(/\s/g, "")}`;
                const emailHref = `mailto:${booking.email}`;

                return (
                  <div
                    key={booking.id}
                    className="rounded-[2rem] bg-white p-6 soft-shadow"
                  >
                    <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h2 className="font-serif text-3xl font-semibold text-[#1F1F1F]">
                            {booking.full_name}
                          </h2>

                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] ${statusClass(
                              booking.status
                            )}`}
                          >
                            {booking.status}
                          </span>
                        </div>

                        <p className="mt-2 text-sm text-[#1F1F1F]/55">
                          Requested {formatCreatedAt(booking.created_at)}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {statuses.map((status) => (
                          <button
                            key={status}
                            type="button"
                            disabled={updatingId === booking.id}
                            onClick={() => updateStatus(booking.id, status)}
                            className={`rounded-full px-4 py-2 text-xs font-semibold capitalize transition ${
                              booking.status === status
                                ? "bg-[#1F1F1F] text-white"
                                : "bg-[#F8F3EF] text-[#1F1F1F]/70 hover:bg-[#E7D1C6]"
                            } disabled:cursor-not-allowed disabled:opacity-60`}
                          >
                            {updatingId === booking.id && booking.status !== status ? (
                              <Loader2 size={14} className="animate-spin" />
                            ) : (
                              status
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                      <div className="rounded-2xl bg-[#F8F3EF] p-4">
                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9C7B6A]">
                          <CalendarDays size={15} />
                          Date
                        </div>
                        <p className="mt-2 text-sm font-semibold text-[#1F1F1F]">
                          {formatDate(booking.preferred_date)}
                        </p>
                      </div>

                      <div className="rounded-2xl bg-[#F8F3EF] p-4">
                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9C7B6A]">
                          <Clock size={15} />
                          Time
                        </div>
                        <p className="mt-2 text-sm font-semibold text-[#1F1F1F]">
                          {booking.preferred_time}
                        </p>
                      </div>

                      <div className="rounded-2xl bg-[#F8F3EF] p-4">
                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9C7B6A]">
                          <CheckCircle2 size={15} />
                          Service
                        </div>
                        <p className="mt-2 text-sm font-semibold text-[#1F1F1F]">
                          {booking.service}
                        </p>
                      </div>

                      <div className="rounded-2xl bg-[#F8F3EF] p-4">
                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9C7B6A]">
                          <User size={15} />
                          Client
                        </div>
                        <p className="mt-2 text-sm font-semibold text-[#1F1F1F]">
                          {booking.full_name}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 grid gap-4 md:grid-cols-2">
                      <a
                        href={phoneHref}
                        className="flex items-center gap-3 rounded-2xl border border-[#9C7B6A]/10 p-4 text-sm font-semibold text-[#1F1F1F] transition hover:border-[#9C7B6A]"
                      >
                        <Phone size={18} className="text-[#9C7B6A]" />
                        {booking.phone}
                      </a>

                      <a
                        href={emailHref}
                        className="flex items-center gap-3 rounded-2xl border border-[#9C7B6A]/10 p-4 text-sm font-semibold text-[#1F1F1F] transition hover:border-[#9C7B6A]"
                      >
                        <Mail size={18} className="text-[#9C7B6A]" />
                        {booking.email}
                      </a>
                    </div>

                    {booking.message && (
                      <div className="mt-5 rounded-2xl border border-[#9C7B6A]/10 p-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9C7B6A]">
                          Message
                        </p>
                        <p className="mt-2 text-sm leading-7 text-[#1F1F1F]/70">
                          {booking.message}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </main>
  );
}