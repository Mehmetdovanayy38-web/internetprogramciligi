import * as shipmentManager from "@/backend/features/shipment/manager/shipment.manager";
import { toShipmentMatchResponseDto, toShipmentResponseDto } from "@/backend/features/shipment/dto/shipment.dto";

export async function listShipmentsService(filters) {
  const shipments = await shipmentManager.listShipments(filters);
  return shipments.map(toShipmentResponseDto);
}

export async function getShipmentByIdService(id) {
  const shipment = await shipmentManager.getShipmentById(id);
  return toShipmentResponseDto(shipment);
}

export async function createShipmentService(data) {
  const shipment = await shipmentManager.createShipment(data);
  return toShipmentResponseDto(shipment);
}

export async function listShipmentMatchesService(id) {
  const matches = await shipmentManager.findShipmentMatches(id);
  return matches.map(toShipmentMatchResponseDto);
}
