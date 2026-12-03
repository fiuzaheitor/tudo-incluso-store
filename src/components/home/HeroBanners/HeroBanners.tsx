import { tryApi } from "@/services/api";
import type { Banner } from "@/types/api";
import { BannerCarousel } from "../BannerCarousel/BannerCarousel";
import { HeroFallback } from "../HeroFallback/HeroFallback";

export async function HeroBanners() {
  const banners = await tryApi<Banner[]>("/api/banners");
  return banners?.length ? <BannerCarousel banners={banners} /> : <HeroFallback />;
}
