export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "Vite + HeroUI",
  description: "Make beautiful websites regardless of your design experience.",
  navItems: [
    {
      label: "Orders",
      href: "/",
    },
    {
      label: "Customers",
      href: "/customers",
    },
    {
      label: "Products",
      href: "/products",
    }
  ]
};
