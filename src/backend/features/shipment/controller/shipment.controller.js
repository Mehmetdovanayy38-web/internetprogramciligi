import { HttpError } from "@/backend/utils/httpError";
import { errorResponse, successResponse } from "@/backend/utils/apiResponse";
import { parseCreateShipmentDto, parseShipmentFilters } from "@/backend/features/shipment/dto/shipment.dto";
import {
  createShipmentService,
  getShipmentByIdService,
  listShipmentMatchesService,
  listShipmentsService,
} from "@/backend/features/shipment/service/shipment.service";

function toId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) {
    throw new HttpError(400, "Invalid shipment id");
  }
  return id;
}

function handleControllerError(error) {
  if (error instanceof HttpError) {
    return errorResponse(error.message, error.status);
  }

  console.error(error);
  return errorResponse("Internal Server Error", 500);
}

export async function listShipmentsController(request) {
  try {
    const filters = parseShipmentFilters(new URL(request.url).searchParams);
    const shipments = await listShipmentsService(filters);
    return successResponse(shipments, "Shipments fetched", 200);
  } catch (error) {
    return handleControllerError(error);
  }
}

export async function getShipmentByIdController(idParam) {
  try {
    const shipment = await getShipmentByIdService(toId(idParam));
    return successResponse(shipment, "Shipment fetched", 200);
  } catch (error) {
    return handleControllerError(error);
  }
}

export async function createShipmentController(request) {
  try {
    const dto = await parseCreateShipmentDto(request);
    const shipment = await createShipmentService(dto);
    return successResponse(shipment, "Shipment created", 201);
  } catch (error) {
    return handleControllerError(error);
  }
}

export async function listShipmentMatchesController(idParam) {
  try {
    const matches = await listShipmentMatchesService(toId(idParam));
    return successResponse(matches, "Shipment matches fetched", 200);
  } catch (error) {
    return handleControllerError(error);
  }
}
