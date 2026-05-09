import { query } from "@/database/pgClient";

const SHIPMENT_SELECT = `
  SELECT id, title, origin, destination, pickup_date, size,
         package_width_cm, package_length_cm, package_height_cm,
         notes, created_at, updated_at
  FROM shipments
`;

export async function findShipments(filters = {}) {
  const where = [];
  const params = [];

  if (filters.origin) {
    params.push(filters.origin);
    where.push(`origin = $${params.length}`);
  }

  if (filters.destination) {
    params.push(filters.destination);
    where.push(`destination = $${params.length}`);
  }

  if (filters.size && filters.size !== "ALL") {
    params.push(filters.size);
    where.push(`size = $${params.length}`);
  }

  if (filters.query) {
    params.push(`%${filters.query}%`);
    where.push(`(title ILIKE $${params.length} OR notes ILIKE $${params.length})`);
  }

  const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const result = await query(
    `${SHIPMENT_SELECT}
     ${whereSql}
     ORDER BY id DESC`,
    params
  );

  return result.rows;
}

export async function findShipmentById(id) {
  const result = await query(
    `${SHIPMENT_SELECT}
     WHERE id = $1`,
    [id]
  );

  return result.rows[0] || null;
}

export async function createShipment(data) {
  const result = await query(
    `INSERT INTO shipments (
       title, origin, destination, pickup_date, size,
       package_width_cm, package_length_cm, package_height_cm, notes
     )
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
     RETURNING id, title, origin, destination, pickup_date, size,
               package_width_cm, package_length_cm, package_height_cm,
               notes, created_at, updated_at`,
    [
      data.title,
      data.origin,
      data.destination,
      data.pickupDate,
      data.size,
      data.packageWidthCm,
      data.packageLengthCm,
      data.packageHeightCm,
      data.notes,
    ]
  );

  return result.rows[0];
}
