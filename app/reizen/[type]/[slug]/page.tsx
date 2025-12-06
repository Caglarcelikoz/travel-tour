import { notFound } from "next/navigation";
import { getTripBySlug } from "@/lib/data/trips";
import TripDetail from "@/components/trips/TripDetail";

interface TripDetailPageProps {
  params: {
    type: string;
    slug: string;
  };
}

export default function TripDetailPage({ params }: TripDetailPageProps) {
  const trip = getTripBySlug(params.slug);

  if (!trip || trip.type !== params.type) {
    notFound();
  }

  return <TripDetail trip={trip} />;
}
