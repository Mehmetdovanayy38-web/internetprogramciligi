import { ensureDatabaseReady } from "@/database/bootstrap";
import { HttpError } from "@/backend/utils/httpError";
import * as shipmentRepo from "@/backend/features/shipment/repo/shipment.repo";
import { toShipmentEntity } from "@/backend/features/shipment/model/shipment.model";

function buildMatchScore(target, candidate) {
  let score = 0;
  const reasons = [];

  if (target.origin === candidate.origin) {
    score += 35;
    reasons.push("origin");
  }

  if (target.destination === candidate.destination) {
    score += 35;
    reasons.push("destination");
  }

  if (target.size === candidate.size) {
    score += 10;
    reasons.push("volume");
  }

  const targetDate = new Date(target.pickupDate);
  const candidateDate = new Date(candidate.pickupDate);
  const dayDiff = Math.abs(targetDate.getTime() - candidateDate.getTime()) / (1000 * 60 * 60 * 24);

  if (dayDiff <= 1) {
    score += 20;
    reasons.push("date-close");
  } else if (dayDiff <= 3) {
    score += 10;
    reasons.push("date-near");
  }

  return { score, reasons };
}

export async function listShipments(filters) {
  await ensureDatabaseReady();
  const rows = await shipmentRepo.findShipments(filters);
  return rows.map(toShipmentEntity);
}

export async function getShipmentById(id) {
  await ensureDatabaseReady();
  const row = await shipmentRepo.findShipmentById(id);

  if (!row) {
    throw new HttpError(404, "Shipment not found");
  }

  return toShipmentEntity(row);
}

export async function createShipment(data) {
  await ensureDatabaseReady();
  const row = await shipmentRepo.createShipment(data);
  return toShipmentEntity(row);
}

export async function findShipmentMatches(id) {
  await ensureDatabaseReady();

  const target = await getShipmentById(id);
  const rows = await shipmentRepo.findShipments({});
  const allShipments = rows.map(toShipmentEntity);

  return allShipments
    .filter((candidate) => candidate.id !== target.id)
    .map((candidate) => {
      const { score, reasons } = buildMatchScore(target, candidate);
      return {
        ...candidate,
        matchScore: score,
        matchReason: reasons.join(", "),
      };
    })
    .filter((candidate) => candidate.matchScore >= 35)
    .sort((a, b) => b.matchScore - a.matchScore || b.id - a.id)
    .slice(0, 4);
}
