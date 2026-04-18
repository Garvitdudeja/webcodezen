import LogoSlider from "@/components/LogoSlider";
import type { LogoBrand } from "@/components/LogoSlider";

const BASE_DARK = "/assets/images/logo/Affiliate logo/client/dark";
const BASE_LIGHT = "/assets/images/logo/Affiliate logo/client/light";

const brands: LogoBrand[] = [
  { dark: `${BASE_DARK}/bits.svg`, light: `${BASE_LIGHT}/bits.svg` },
  { dark: `${BASE_DARK}/browning.svg`, light: `${BASE_LIGHT}/browning.svg` },
  { dark: `${BASE_DARK}/cm.svg`, light: `${BASE_LIGHT}/cm.svg` },
  { dark: `${BASE_DARK}/defence.svg`, light: `${BASE_LIGHT}/defence.svg` },
  { dark: `${BASE_DARK}/divine.svg`, light: `${BASE_LIGHT}/divine.svg` },
  { dark: `${BASE_DARK}/dynadome.svg`, light: `${BASE_LIGHT}/dynadome.svg` },
  { dark: `${BASE_DARK}/element119.svg`, light: `${BASE_LIGHT}/element119.svg` },
  { dark: `${BASE_DARK}/evolve.svg`, light: `${BASE_LIGHT}/evolve.svg` },
  { dark: `${BASE_DARK}/fence.svg`, light: `${BASE_LIGHT}/fence.svg` },
  { dark: `${BASE_DARK}/influence.svg`, light: `${BASE_LIGHT}/influence.svg` },
  { dark: `${BASE_DARK}/logan.svg`, light: `${BASE_LIGHT}/logan.svg` },
  { dark: `${BASE_DARK}/menal.svg`, light: `${BASE_LIGHT}/menal.svg` },
  { dark: `${BASE_DARK}/neptune.svg`, light: `${BASE_LIGHT}/neptune.svg` },
  { dark: `${BASE_DARK}/patmunger.svg`, light: `${BASE_LIGHT}/patmunger.svg` },
  { dark: `${BASE_DARK}/rx.svg`, light: `${BASE_LIGHT}/rx.svg` },
  { dark: `${BASE_DARK}/seal.svg`, light: `${BASE_LIGHT}/seal.svg` },
  { dark: `${BASE_DARK}/show.svg`, light: `${BASE_LIGHT}/show.svg` },
  { dark: `${BASE_DARK}/sigil.svg`, light: `${BASE_LIGHT}/sigil.svg` },
  { dark: `${BASE_DARK}/somers.svg`, light: `${BASE_LIGHT}/somers.svg` },
  { dark: `${BASE_DARK}/towntransit.svg`, light: `${BASE_LIGHT}/towntransit.svg` },
  { dark: `${BASE_DARK}/Uconn.svg`, light: `${BASE_LIGHT}/unconn.svg` },
  { dark: `${BASE_DARK}/unicomm.svg`, light: `${BASE_LIGHT}/unicomm.svg` },
  { dark: `${BASE_DARK}/voice.svg`, light: `${BASE_LIGHT}/voice.svg` },
];

export default function HomeClientSection() {
  return (
    <LogoSlider
      heading={<>A Global Team Building for <span>AI-First</span> Enterprises</>}
      brands={brands}
    />
  );
}
