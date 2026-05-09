import { HttpError } from "@/backend/utils/httpError";
import { errorResponse, successResponse } from "@/backend/utils/apiResponse";
import {
  parseCreateUserDto,
  parseUpdateUserDto,
} from "@/backend/features/user/dto/user.dto";
import {
  listUsersService,
  getUserByIdService,
  createUserService,
  updateUserService,
  removeUserService,
} from "@/backend/features/user/service/user.service";

function toId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) {
    throw new HttpError(400, "Invalid user id");
  }
  return id;
}

function handleControllerError(error) {
  if (error instanceof HttpError) {
    return errorResponse(error.message, error.status);
  }

  if (error && error.code === "23505") {
    return errorResponse("Email already exists", 409);
  }

  console.error(error);
  return errorResponse("Internal Server Error", 500);
}

export async function listUsersController() {
  try {
    const users = await listUsersService();
    return successResponse(users, "Users fetched", 200);
  } catch (error) {
    return handleControllerError(error);
  }
}

export async function createUserController(request) {
  try {
    const dto = await parseCreateUserDto(request);
    const user = await createUserService(dto);
    return successResponse(user, "User created", 201);
  } catch (error) {
    return handleControllerError(error);
  }
}

export async function getUserByIdController(idParam) {
  try {
    const id = toId(idParam);
    const user = await getUserByIdService(id);
    return successResponse(user, "User fetched", 200);
  } catch (error) {
    return handleControllerError(error);
  }
}

export async function updateUserController(request, idParam) {
  try {
    const id = toId(idParam);
    const dto = await parseUpdateUserDto(request);
    const user = await updateUserService(id, dto);
    return successResponse(user, "User updated", 200);
  } catch (error) {
    return handleControllerError(error);
  }
}

export async function deleteUserController(idParam) {
  try {
    const id = toId(idParam);
    await removeUserService(id);
    return successResponse(null, "User deleted", 200);
  } catch (error) {
    return handleControllerError(error);
  }
}

