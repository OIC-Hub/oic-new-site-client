import type { MasterClassProgramme, SiwesDiscountOffer } from "@/types/site";

export const masterClasses: MasterClassProgramme[] = [
  {
    slug: "frontend-web-development",
    title: "Frontend Web Development",
    summary:
      "A confirmed OIC Hub Master Class for learners focusing on user-facing web interfaces and frontend development skills.",
  },
  {
    slug: "backend-development",
    title: "Backend Development",
    summary:
      "A confirmed OIC Hub Master Class for learners focusing on backend development and server-side application work.",
  },
  {
    slug: "fullstack-development",
    title: "Fullstack Development",
    summary:
      "A confirmed OIC Hub Master Class for learners who want a broader route across frontend and backend development.",
  },
  {
    slug: "ai-ml-engineering",
    title: "AI / ML Engineering",
    summary:
      "A confirmed OIC Hub Master Class for learners focusing on AI / ML engineering and applied machine learning pathways.",
  },
  {
    slug: "data-science",
    title: "Data Science",
    summary:
      "A confirmed OIC Hub Master Class for learners focusing on data science and data-driven problem solving.",
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    summary:
      "A confirmed OIC Hub Master Class for learners focusing on UI/UX design and digital product experience thinking.",
  },
];

export const siwesDiscountOffer: SiwesDiscountOffer = {
  title: "20% discount for SIWES / IT students",
  description:
    "This confirmed offer should be read with IT meaning Industrial Training where needed.",
};
