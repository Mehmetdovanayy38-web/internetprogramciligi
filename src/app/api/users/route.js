import {
  listUsersController,
  createUserController,
} from "@/backend/features/user/controller/user.controller";

// Route layer delegates all business decisions to feature controller.
export async function GET() {
  return listUsersController();
}

export async function POST(request) {
  return createUserController(request);
}

