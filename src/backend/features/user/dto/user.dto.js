import { HttpError } from "@/backend/utils/httpError";

function normalizeText(value) {
  return String(value || "").trim();
}

export async function parseCreateUserDto(request) {
  const payload = await request.json();

  const fullName = normalizeText(payload.fullName);
  const email = normalizeText(payload.email).toLowerCase();
  const phone = normalizeText(payload.phone) || null;

  if (!fullName) {
    throw new HttpError(400, "fullName is required");
  }

  if (!email || !email.includes("@")) {
    throw new HttpError(400, "Valid email is required");
  }

  return { fullName, email, phone };
}

export async function parseUpdateUserDto(request) {
  const payload = await request.json();

  const dto = {
    fullName: payload.fullName === undefined ? undefined : normalizeText(payload.fullName),
    email: payload.email === undefined ? undefined : normalizeText(payload.email).toLowerCase(),
    phone: payload.phone === undefined ? undefined : normalizeText(payload.phone),
  };

  if (dto.fullName !== undefined && !dto.fullName) {
    throw new HttpError(400, "fullName cannot be empty");
  }

  if (dto.email !== undefined && (!dto.email || !dto.email.includes("@"))) {
    throw new HttpError(400, "Valid email is required");
  }

  if (dto.phone === "") {
    dto.phone = null;
  }

  if (dto.fullName === undefined && dto.email === undefined && dto.phone === undefined) {
    throw new HttpError(400, "At least one field must be provided");
  }

  return dto;
}

export function toUserResponseDto(userEntity) {
  return {
    id: userEntity.id,
    fullName: userEntity.fullName,
    email: userEntity.email,
    phone: userEntity.phone,
    createdAt: userEntity.createdAt,
    updatedAt: userEntity.updatedAt,
  };
}

