"use client";

import { MainLayout } from "./components/layout/Main";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import { HeroSection } from "./components/sections/HeroSection";
import { DashboardCard } from "./components/sections/DashboardCard";
import { useResponsiveCarousel } from "./hooks/useResponsiveCarousel";
import styles from "./page.module.css";

export default function HomePage() {
  const { width, isMobile } = useResponsiveCarousel();
  const isMediumScreen = width < 900;  

  return (
    <MainLayout>
      <Header />

      <main className={`${styles.main} ${isMediumScreen ? styles.column : ""}`}>
        <HeroSection width={width} />
        <DashboardCard isMobile={isMobile} />
      </main>

      <Footer />
    </MainLayout>
  );
}
