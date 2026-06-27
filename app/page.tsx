import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";
import LandingPage from "@/components/LandingPage";

export default function Home() {
  return (
    <Providers>
      <Navbar />
      <LandingPage />
    </Providers>
  );
}
