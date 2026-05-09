import {
  getUserByIdController,
  updateUserController,
  deleteUserController,
} from "@/backend/features/user/controller/user.controller";

export async function GET(_request, { params }) {
  const { id } = await params;
  return getUserByIdController(id);
}

export async function PUT(request, { params }) {
  const { id } = await params;
  return updateUserController(request, id);
}

export async function DELETE(_request, { params }) {
  const { id } = await params;
  return deleteUserController(id);
}
