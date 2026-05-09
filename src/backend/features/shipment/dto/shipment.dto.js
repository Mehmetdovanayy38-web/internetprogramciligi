import { HttpError } from "@/backend/utils/httpError";

const VALID_SIZES = ["S", "M", "L"];

function normalizeText(value) {
  return String(value || "").trim();
}

function toPositiveNumber(value, fieldName) {
  const numberValue = Number(value);
  if (Number.isNaN(numberValue) || numberValue <= 0) {
    throw new HttpError(400, `${fieldName} must be greater than zero`);
  }
  return numberValue;
}

function calculateSize(width, length, height) {
  const volume = width * length * height;
  if (volume <= 5000) return "S";
  if (volume <= 30000) return "M";
  return "L";
}

export async function parseCreateShipmentDto(request) {
  const payload = await request.json();

  const packageWidthCm = toPositiveNumber(payload.packageWidthCm, "packageWidthCm");
  const packageLengthCm = toPositiveNumber(payload.packageLengthCm, "packageLengthCm");
  const packageHeightCm = toPositiveNumber(payload.packageHeightCm, "packageHeightCm");

  const dto = {
    title: normalizeText(payload.title),
    origin: normalizeText(payload.origin),
    destination: normalizeText(payload.destination),
    pickupDate: normalizeText(payload.pickupDate),
    packageWidthCm,
    packageLengthCm,
    packageHeightCm,
    size: calculateSize(packageWidthCm, packageLengthCm, packageHeightCm),
    notes: normalizeText(payload.notes) || null,
  };

  if (!dto.title) throw new HttpError(400, "title is required");
  if (!dto.origin) throw new HttpError(400, "origin is required");
  if (!dto.destination) throw new HttpError(400, "destination is required");
  if (!dto.pickupDate) throw new HttpError(400, "pickupDate is required");
  if (!VALID_SIZES.includes(dto.size)) throw new HttpError(400, "size must be S, M or L");

  return dto;
}

export function parseShipmentFilters(searchParams) {
  return {
    origin: normalizeText(searchParams.get("origin")),
    destination: normalizeText(searchParams.get("destination")),
    size: normalizeText(searchParams.get("size")).toUpperCase(),
    query: normalizeText(searchParams.get("query")),
  };
}

export function toShipmentResponseDto(entity) {
  return {
    id: entity.id,
    title: entity.title,
    origin: entity.origin,
    destination: entity.destination,
    pickupDate: entity.pickupDate,
    packageWidthCm: entity.packageWidthCm,
    packageLengthCm: entity.packageLengthCm,
    packageHeightCm: entity.packageHeightCm,
    dimensionsLabel: `${entity.packageWidthCm} x ${entity.packageLengthCm} x ${entity.packageHeightCm} cm`,
    size: entity.size,
    notes: entity.notes,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  };
}

export function toShipmentMatchResponseDto(match) {
  return {
    id: match.id,
    title: match.title,
    origin: match.origin,
    destination: match.destination,
    pickupDate: match.pickupDate,
    packageWidthCm: match.packageWidthCm,
    packageLengthCm: match.packageLengthCm,
    packageHeightCm: match.packageHeightCm,
    dimensionsLabel: `${match.packageWidthCm} x ${match.packageLengthCm} x ${match.packageHeightCm} cm`,
    size: match.size,
    notes: match.notes,
    matchScore: match.matchScore,
    matchReason: match.matchReason,
  };
}
