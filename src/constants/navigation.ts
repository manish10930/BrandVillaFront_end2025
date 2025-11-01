export type NavItem = {
  label: string;
  href: string;
  children?: Array<{ label: string; href: string }>
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Shop",
    href: "/shop",
    children: [
      { label: "Men", href: "/shop/men" },
      { label: "Women", href: "/shop/women" },
      { label: "Accessories", href: "/shop/accessories" },
    ],
  },
  { label: "New Arrivals", href: "/new" },
  { label: "Sale", href: "/sale" },
  { label: "Contact", href: "/contact" },
]


