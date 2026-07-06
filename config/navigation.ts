import type { NavigationItem } from "@/types/navigation";

export const learnNavigation: NavigationItem[] = [
  {
    title: "Master Classes",
    href: "/learn/master-classes",
    description: "Technology training areas currently confirmed by OIC Hub.",
  },
  {
    title: "Kids Programmes",
    href: "/learn/kids",
    description: "Programmes for children and students who just completed JSS3.",
  },
];

export const mainNavigation: NavigationItem[] = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "Learn",
    href: "/learn",
    children: learnNavigation,
  },
  {
    title: "Business",
    href: "/business",
  },
  {
    title: "About",
    href: "/about",
  },
  {
    title: "Careers",
    href: "/careers",
  },
  {
    title: "Contact",
    href: "/contact",
  },
];
