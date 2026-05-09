export function toShipmentEntity(row) {
  if (!row) return null;

  return {
    id: row.id,
    title: row.title,
    origin: row.origin,
    destination: row.destination,
    pickupDate: row.pickup_date,
    packageWidthCm: Number(row.package_width_cm),
    packageLengthCm: Number(row.package_length_cm),
    packageHeightCm: Number(row.package_height_cm),
    size: row.size,
    notes: row.notes,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
