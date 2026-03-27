import tourKayak from "@/assets/tour-kayak.jpg";
import tourHiking from "@/assets/tour-hiking.jpg";
import tourSnorkel from "@/assets/tour-snorkel.jpg";
import tourCatamaran from "@/assets/tour-catamaran.jpg";
import type { Reservation, Tour, TripDay } from "@/data/mockData";
import { supabase } from "@/services/supabaseClient";

const fallbackTips = ["Protetor solar", "Roupa confortável", "Garrafa de água"];
const monthNames = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];
const weekdayNames = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];
const tourImages = [tourKayak, tourHiking, tourSnorkel, tourCatamaran];

type DifficultyUi = Tour["difficulty"];

interface QuoteRow {
  id: string;
  client_name: string | null;
  quote_number: string | null;
  check_in: string | null;
  check_out: string | null;
  adults: number | null;
  children: number | null;
  seniors: number | null;
}

interface QuoteActivityRow {
  id: string;
  scheduled_date: string | null;
  scheduled_time: string | null;
  activity_name: string | null;
  activity_supplier: string | null;
  activity_details: string | null;
  activity_ref_id: string | null;
}

export async function getCurrentReservation(): Promise<Reservation | null> {
  try {
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return null;
    }

    return getReservationFromQuotes(user.id);
  } catch (error) {
    console.error("Erro ao buscar reserva atual:", error);
    return null;
  }
}

async function getReservationFromQuotes(userId: string): Promise<Reservation | null> {
  const { data: quote, error: quoteError } = await supabase
    .from("quotes")
    .select("id, client_name, quote_number, check_in, check_out, adults, children, seniors")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle<QuoteRow>();

  if (quoteError || !quote) {
    if (quoteError) {
      console.error("Erro ao buscar quote:", quoteError.message);
    }
    return null;
  }

  const { data: activities, error: activitiesError } = await supabase
    .from("quote_activities")
    .select("id, scheduled_date, scheduled_time, activity_name, activity_supplier, activity_details, activity_ref_id")
    .eq("quote_id", quote.id)
    .order("scheduled_date", { ascending: true })
    .order("scheduled_time", { ascending: true })
    .returns<QuoteActivityRow[]>();

  if (activitiesError) {
    console.error("Erro ao buscar atividades da quote:", activitiesError.message);
    return null;
  }

  const guests = (quote.adults || 0) + (quote.children || 0) + (quote.seniors || 0);
  const tours = (activities || []).map((activity, index) => {
    const details = toText(activity.activity_details) || "Aproveite sua atividade com conforto.";
    const activityName = toText(activity.activity_name) || "Atividade";
    const supplier = toText(activity.activity_supplier) || "A confirmar";
    const scheduledTime = toText(activity.scheduled_time);

    return {
      id: activity.id,
      name: activityName,
      company: supplier,
      difficulty: inferDifficulty(activityName, details),
      image: pickImage(index),
      description: details,
      activityTime: normalizeTimeLabel(scheduledTime),
      hotelDepartureTime: calculateDepartureTime(scheduledTime),
      voucherCode: activity.activity_ref_id || `VOC-${activity.id.slice(0, 8).toUpperCase()}`,
      whatToBring: extractTips(details),
      mapsUrl: buildMapsUrl(activityName),
      date: activity.scheduled_date,
    };
  });

  return {
    id: quote.id,
    clientName: quote.client_name || "Cliente",
    reservationCode: quote.quote_number || `RES-${quote.id.slice(0, 8).toUpperCase()}`,
    checkIn: formatDatePtBr(quote.check_in),
    checkOut: formatDatePtBr(quote.check_out),
    guests,
    tripDays: buildTripDays(tours),
  };
}


function buildTripDays(tours: Array<Tour & { date: string | null }>): TripDay[] {
  const grouped = tours.reduce<Record<string, Tour[]>>((acc, tour) => {
    const key = tour.date || "";
    const withoutDate = { ...tour };
    delete (withoutDate as { date?: string }).date;
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(withoutDate);
    return acc;
  }, {});

  return Object.entries(grouped)
    .sort(([a], [b]) => getSortableDateValue(a) - getSortableDateValue(b))
    .map(([dateKey, dayTours]) => {
      const parsed = parseDateInput(dateKey);
      return {
        date: !parsed ? "Data a confirmar" : `${String(parsed.day).padStart(2, "0")} ${monthNames[parsed.month - 1]}`,
        dayOfWeek: !parsed ? "Dia a confirmar" : weekdayNames[parsed.weekday],
        tours: dayTours,
      };
    });
}

function pickImage(index: number) {
  return tourImages[index % tourImages.length];
}

function inferDifficulty(name?: string | null, details?: string | null): DifficultyUi {
  const source = `${name || ""} ${details || ""}`.toLowerCase();
  if (source.includes("trilha") || source.includes("rapel") || source.includes("caminhada")) {
    return "Difícil";
  }
  if (source.includes("flut") || source.includes("mergulho") || source.includes("caiaque") || source.includes("bote")) {
    return "Moderado";
  }
  return "Fácil";
}

function calculateDepartureTime(activityTime?: string | null): string {
  const timeValue = toText(activityTime);
  if (!timeValue) {
    return "A confirmar";
  }

  const match = timeValue.match(/(\d{1,2}):(\d{2})/);
  if (!match) {
    return "A confirmar";
  }

  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  const departureHour = (hours + 23) % 24;
  return `${String(departureHour).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

function normalizeTimeLabel(value?: string | null): string {
  const text = toText(value);
  if (!text) {
    return "A confirmar";
  }

  const trimmed = text.trim();
  if (trimmed.includes("-")) {
    return trimmed;
  }
  return trimmed;
}

function extractTips(details?: unknown): string[] {
  const text = toText(details);
  if (!text) {
    return fallbackTips;
  }

  const normalized = text
    .split(/[;,\n]/)
    .map((item) => item.trim())
    .filter((item) => item.length >= 4)
    .slice(0, 5);

  return normalized.length ? normalized : fallbackTips;
}

function buildMapsUrl(activityName?: string | null): string {
  const query = encodeURIComponent(`${toText(activityName) || "Passeio"} Bonito MS`);
  return `https://maps.google.com/?q=${query}`;
}

function toText(value: unknown): string {
  if (typeof value === "string") {
    return value;
  }
  if (value == null) {
    return "";
  }
  if (typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }
  if (Array.isArray(value)) {
    return value.map((item) => toText(item)).filter(Boolean).join(", ");
  }
  if (typeof value === "object") {
    const maybeDescription = (value as { description?: unknown }).description;
    if (typeof maybeDescription === "string") {
      return maybeDescription;
    }
    return JSON.stringify(value);
  }
  return "";
}

function formatDatePtBr(value?: string | null): string {
  if (!value) {
    return "A confirmar";
  }

  const parsed = parseDateInput(value);
  if (!parsed) {
    return "A confirmar";
  }

  const day = String(parsed.day).padStart(2, "0");
  const month = String(parsed.month).padStart(2, "0");
  const year = parsed.year;
  return `${day}/${month}/${year}`;
}

function parseDateInput(value?: string | null): { year: number; month: number; day: number; weekday: number } | null {
  const text = toText(value).trim();
  if (!text) {
    return null;
  }

  // Postgres DATE usually comes as YYYY-MM-DD; parse it directly to avoid timezone shifts.
  const dateOnlyMatch = text.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (dateOnlyMatch) {
    const year = Number(dateOnlyMatch[1]);
    const month = Number(dateOnlyMatch[2]);
    const day = Number(dateOnlyMatch[3]);

    if (!isValidDateParts(year, month, day)) {
      return null;
    }

    const utcDate = new Date(Date.UTC(year, month - 1, day));
    return { year, month, day, weekday: utcDate.getUTCDay() };
  }

  const date = new Date(text);
  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return {
    year: date.getFullYear(),
    month: date.getMonth() + 1,
    day: date.getDate(),
    weekday: date.getDay(),
  };
}

function isValidDateParts(year: number, month: number, day: number): boolean {
  if (month < 1 || month > 12 || day < 1 || day > 31) {
    return false;
  }

  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

function getSortableDateValue(value: string): number {
  const parsed = parseDateInput(value);
  if (!parsed) {
    return Number.MAX_SAFE_INTEGER;
  }

  return Date.UTC(parsed.year, parsed.month - 1, parsed.day);
}
