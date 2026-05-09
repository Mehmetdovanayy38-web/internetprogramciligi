import {
  createShipmentController,
  listShipmentsController,
} from "@/backend/features/shipment/controller/shipment.controller";

export async function GET(request) {
  return listShipmentsController(request);
}

export async function POST(request) {
  return createShipmentController(request);
}
