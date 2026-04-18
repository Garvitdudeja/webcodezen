export interface NavChild {
  label: string;
  href: string;
  children?: NavChild[];
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about-us" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Custom Software Development", href: "/custom-software-development" },
      { label: "Mobile App Development", href: "/mobile-app-development" },
      { label: "Digital Marketing", href: "/digital-marketing" },
      { label: "AI Development", href: "/ai-development" },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact-us" },
];
