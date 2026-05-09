import ShipmentDetailPage from "@/frontend/pages/ShipmentDetailPage";

export default async function Page({ params }) {
  const { id } = await params;
  return <ShipmentDetailPage shipmentId={id} />;
}
