import LogoSlider from "@/components/LogoSlider";
import type { LogoBrand } from "@/components/LogoSlider";

const BASE_DARK = "/assets/images/logo/Affiliate logo/dark";
const BASE_LIGHT = "/assets/images/logo/Affiliate logo/light";

const brands: LogoBrand[] = [
  // { dark: `${BASE_DARK}/Apolo.svg`, light: `${BASE_LIGHT}/Apolo.svg` },
  // { dark: `${BASE_DARK}/Atria.svg`, light: `${BASE_LIGHT}/atria.svg` },
  { dark: `${BASE_DARK}/CM.svg`, light: `${BASE_LIGHT}/cm.svg` },
  // { dark: `${BASE_DARK}/Elevenlab.svg`, light: `${BASE_LIGHT}/ElevenLabs.svg` },
  { dark: `${BASE_DARK}/aircall.svg`, light: `${BASE_LIGHT}/aircall.svg` },
  // { dark: `${BASE_DARK}/amazon.svg`, light: `${BASE_LIGHT}/amazon.svg` },
  // { dark: `${BASE_DARK}/connectTeam.svg`, light: `${BASE_LIGHT}/connectTeam.svg` },
  // { dark: `${BASE_DARK}/gsa.svg`, light: `${BASE_LIGHT}/gsa.svg` },
  { dark: `${BASE_DARK}/hiver.svg`, light: `${BASE_LIGHT}/hiver.svg` },
  { dark: `${BASE_DARK}/kixie.svg`, light: `${BASE_LIGHT}/kixie.svg` },
  // { dark: `${BASE_DARK}/manychat.svg`, light: `${BASE_LIGHT}/manychat.svg` },
  // { dark: `${BASE_DARK}/monday.svg`, light: `${BASE_LIGHT}/monday.svg` },
  // { dark: `${BASE_DARK}/n8n.svg`, light: `${BASE_LIGHT}/n8n.svg` },
  // { dark: `${BASE_DARK}/pipedrive.svg`, light: `${BASE_LIGHT}/pipedrive.svg` },
  // { dark: `${BASE_DARK}/quiltboot.svg`, light: `${BASE_LIGHT}/quilboot.svg` },
  { dark: `${BASE_DARK}/sbe.svg`, light: `${BASE_LIGHT}/sbe.svg` },
  { dark: `${BASE_DARK}/housing.svg`, light: `${BASE_LIGHT}/housing.svg` },
  { dark: `${BASE_DARK}/fuel.svg`, light: `${BASE_LIGHT}/fuel.svg` },
  { dark: `${BASE_DARK}/fuelcast.svg`, light: `${BASE_LIGHT}/fuelcast.svg` },
  { dark: `${BASE_DARK}/partner.svg`, light: `${BASE_LIGHT}/partner.svg` },
  { dark: `${BASE_DARK}/ctyp.svg`, light: `${BASE_LIGHT}/ctyp.svg` },
  { dark: `${BASE_DARK}/crm.svg`, light: `${BASE_LIGHT}/crm.svg` },
  { dark: `${BASE_DARK}/upwork.svg`, light: `${BASE_LIGHT}/upwork.svg` },
  // { dark: `${BASE_DARK}/spotify.svg`, light: `${BASE_LIGHT}/spotify.svg` },
  // { dark: `${BASE_DARK}/tenable.svg`, light: `${BASE_LIGHT}/tenable.svg` },
  // { dark: `${BASE_DARK}/trainual.svg`, light: `${BASE_LIGHT}/trainual.svg` },
  // { dark: `${BASE_DARK}/ultra.svg`, light: `${BASE_LIGHT}/Ultra.svg` },
  // { dark: `${BASE_DARK}/zoho.svg`, light: `${BASE_LIGHT}/zoho.svg` },
];

export default function ClientSection() {
  return (
    <LogoSlider
      heading={<>Tools &amp; Platforms We Build With</>}
      brands={brands}
    />
  );
}
