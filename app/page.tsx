import HeroSection from "@/components/landing/Hero";
import JoinEvents from "@/components/landing/JoinEvent";
import PastEvents from "@/components/landing/PastEvents";
import PopularEvents from "@/components/landing/Popular";
import ReadyToCta from "@/components/landing/ReadyToCta";
import UpcomingEvents from "@/components/landing/Upcoming";
import WhyLympix from "@/components/landing/WhyLympix";
import Layout from "@/components/Layout";
import Image from "next/image";

export default function Home() {
  return (
    <Layout>  
        <HeroSection />
        <UpcomingEvents />
        <PopularEvents />
        <WhyLympix />
        <JoinEvents />
        <PastEvents />
        <ReadyToCta />
    </Layout>
  );
}
