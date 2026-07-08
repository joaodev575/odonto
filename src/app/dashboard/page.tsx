import CalendarioPage from "@/components/calendario";
import Footer from "@/components/Footer";
import NavBar from "@/components/NavBar";

export default function DashboardPage() {
  return (
      <div className="bg-white text-black min-h-screen">
        <NavBar />
        <main className="flex flex-col items-center justify-center p-24">
          <CalendarioPage />
        </main>
         <Footer />
    </div>
  );
}