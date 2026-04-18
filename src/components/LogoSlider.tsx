"use client";
import Image from "next/image";
import { useEffect, useId, useRef } from "react";
import Swiper from "swiper";
import { Autoplay } from "swiper/modules";
import { useTheme } from "@/context/ThemeContext";

export interface LogoBrand {
  dark: string;
  light: string;
}

interface LogoSliderProps {
  heading?: React.ReactNode;
  brands: LogoBrand[];
}

export default function LogoSlider({ heading, brands }: LogoSliderProps) {
  const { theme } = useTheme();
  const swiperRef = useRef<Swiper | null>(null);
  const id = useId();
  const sliderId = `client-slider-${id.replace(/:/g, "")}`;

  const images = brands.map((b) =>
    theme === "dark" ? b.light : b.dark
  );

  useEffect(() => {
    swiperRef.current = new Swiper(`.${sliderId}`, {
      modules: [Autoplay],
      slidesPerView: 2,
      spaceBetween: 30,
      loop: true,
      speed: 3000,
      autoplay: { delay: 0, disableOnInteraction: false },
      breakpoints: {
        576: { slidesPerView: 3 },
        768: { slidesPerView: 4 },
        992: { slidesPerView: 5 },
        1200: { slidesPerView: 6 },
      },
    });
    return () => {
      swiperRef.current?.destroy();
    };
  }, [sliderId]);

  return (
    <section id="client" className="tj-client-section section-gap section-separator">
      <div className="container-fluid">
        <div className="row">
          <div className="col-12">
            {heading && (
              <div className="client-content">
                <h5 className="sec-title">{heading}</h5>
              </div>
            )}
            <div className={`swiper client-slider ${sliderId}`}>
              <div className="swiper-wrapper">
                {images.map((src, index) => (
                  <div key={index} className="swiper-slide client-item">
                    <div className="client-logo">
                      <Image width={150} height={150} className="affliateLogo" src={src} alt="Image" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
