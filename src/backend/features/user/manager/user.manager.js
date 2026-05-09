import { HttpError } from "@/backend/utils/httpError";
import { ensureDatabaseReady } from "@/database/bootstrap";
import * as userRepo from "@/backend/features/user/repo/user.repo";
import { toUserEntity } from "@/backend/features/user/model/user.model";

export async function listUsers() {
  await ensureDatabaseReady();
  const rows = await userRepo.findAllUsers();
  return rows.map(toUserEntity);
}

export async function getUserById(id) {
  await ensureDatabaseReady();

  const row = await userRepo.findUserById(id);
  if (!row) {
    throw new HttpError(404, "User not found");
  }

  return toUserEntity(row);
}

export async function createUser(data) {
  await ensureDatabaseReady();

  const existing = await userRepo.findUserByEmail(data.email);
  if (existing) {
    throw new HttpError(409, "Email already exists");
  }

  const row = await userRepo.createUser(data);
  return toUserEntity(row);
}

export async function updateUser(id, data) {
  await ensureDatabaseReady();

  if (data.email) {
    const existing = await userRepo.findUserByEmail(data.email);
    if (existing && existing.id !== id) {
      throw new HttpError(409, "Email already exists");
    }
  }

  const row = await userRepo.updateUser(id, data);
  if (!row) {
    throw new HttpError(404, "User not found");
  }

  return toUserEntity(row);
}

export async function removeUser(id) {
  await ensureDatabaseReady();

  const deleted = await userRepo.deleteUser(id);
  if (!deleted) {
    throw new HttpError(404, "User not found");
  }
}
