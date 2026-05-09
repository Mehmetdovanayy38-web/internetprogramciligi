import { listShipmentMatchesController } from "@/backend/features/shipment/controller/shipment.controller";

export async function GET(_request, { params }) {
  const { id } = await params;
  return listShipmentMatchesController(id);
}