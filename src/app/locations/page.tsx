import db from "@/lib/db";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LocationsClient from "./LocationsClient";
import "../landing.css";

export const metadata = {
  title: "Gym Locations | AB Fitness All-India Franchise",
  description: "Find an AB Fitness gym near you. Search 25+ premium locations across India's major cities.",
};

export default async function LocationsPage() {
  const locations = await db.gymLocation.findMany({
    where: { active: true },
    orderBy: [{ city: "asc" }, { rating: "desc" }],
  });
  return (
    <>
      <Navbar />
      <main className="main-content" style={{ paddingTop: "80px" }}>
        <LocationsClient locations={locations} />
      </main>
      <Footer />
    </>
  );
}
