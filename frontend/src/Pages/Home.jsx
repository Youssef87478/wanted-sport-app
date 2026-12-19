import React from "react";
import Hero from "../components/Layout/Hero";
import GenderCollectionSection from "../components/Product/GenderCollectionSection";
import NewArrivals, { ProductCarousel } from "../components/Product/NewArrivals";
import FeaturedCollection from "../components/Product/FeaturedCollection";
import FeaturesSection from "../components/Product/FeaturesSection";
import AssistantPromo from "../components/Agent/AssistantPromo";
import useSeo from "../hooks/useSeo";
import { organizationJsonLd, websiteJsonLd } from "../utils/seo";

const Home = () => {
  const origin = window.location.origin;
  useSeo({ path: "/", jsonLd: [organizationJsonLd(origin), websiteJsonLd(origin)] });

  return (
    <div>
      <Hero />
      <GenderCollectionSection />
      <NewArrivals />
      <ProductCarousel eyebrow="WANTED SPORT" title="Meilleures ventes" endpoint="/products/best-sellers?limit=10" viewAllTo="/collections/all?sortBy=popularity" />
      <AssistantPromo />
      <ProductCarousel eyebrow="Promos" title="En promotion" endpoint="/products?collection=sale&limit=10" viewAllTo="/collections/sale" />
      <FeaturedCollection />
      <ProductCarousel eyebrow="Godasat" title="Godasat" endpoint="/products?category=Godasat&limit=10" viewAllTo="/collections/all?category=Godasat" />
      <FeaturesSection />
    </div>
  );
};

export default Home;
