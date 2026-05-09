import * as userManager from "@/backend/features/user/manager/user.manager";
import { toUserResponseDto } from "@/backend/features/user/dto/user.dto";

// Service layer keeps controller thin and applies output shaping.
export async function listUsersService() {
  const users = await userManager.listUsers();
  return users.map(toUserResponseDto);
}

export async function getUserByIdService(id) {
  const user = await userManager.getUserById(id);
  return toUserResponseDto(user);
}

export async function createUserService(data) {
  const user = await userManager.createUser(data);
  return toUserResponseDto(user);
}

export async function updateUserService(id, data) {
  const user = await userManager.updateUser(id, data);
  return toUserResponseDto(user);
}

export async function removeUserService(id) {
  await userManager.removeUser(id);
  return null;
}

