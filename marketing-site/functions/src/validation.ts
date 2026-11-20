export interface ConsultForm {
  name: string;
  email: string;
  businessName?: string;
  phone?: string;
  service: string;
  message: string;
}

export type ConsultValidationResult =
  | { ok: true; data: ConsultForm }
  | { ok: false; error: string };

const allowedServices = new Set(["reach", "optimize", "operate", "full", "other"]);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function boundedString(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (trimmed.length === 0 || trimmed.length > maxLength) return null;
  return trimmed;
}

export function validateConsultForm(value: unknown): ConsultValidationResult {
  if (!isRecord(value)) return { ok: false, error: "Invalid request body" };

  const name = boundedString(value.name, 200);
  const email = boundedString(value.email, 320)?.toLowerCase() ?? null;
  const service = boundedString(value.service, 40);
  const message = boundedString(value.message, 10_000);
  const businessName = value.businessName === undefined || value.businessName === ""
    ? ""
    : boundedString(value.businessName, 200);
  const phone = value.phone === undefined || value.phone === ""
    ? ""
    : boundedString(value.phone, 60);

  if (!name || !email || !service || !message) {
    return { ok: false, error: "Please provide a name, valid email, service, and message." };
  }
  if (!emailPattern.test(email)) {
    return { ok: false, error: "Please provide a valid email address." };
  }
  if (!allowedServices.has(service)) {
    return { ok: false, error: "Please select a valid service." };
  }
  if (businessName === null || phone === null) {
    return { ok: false, error: "One or more optional fields are too long or invalid." };
  }

  return {
    ok: true,
    data: {
      name,
      email,
      service,
      message,
      ...(businessName ? { businessName } : {}),
      ...(phone ? { phone } : {}),
    },
  };
}

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

export function safeEmailSubject(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim().slice(0, 200);
}

export function isValidEmailAddress(value: string): boolean {
  return emailPattern.test(value);
}

export function isAllowedConsultService(value: string): boolean {
  return allowedServices.has(value);
}

export const MAX_CONSULT_BODY_BYTES = 16_384;
