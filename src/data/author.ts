import type { Author } from "@/types/affiliate";

/**
 * Site-wide author used across every article for E-E-A-T consistency.
 * Deliberately modest: no unverifiable personal stats, and the bio states
 * the site's actual method (fare research first, first-hand notes where
 * they exist, always labeled as such).
 */
export const siteAuthor: Author = {
  name: "Sean",
  role: "Founder & Editor",
  credentials:
    "Independent travel researcher · fare tracking, route pricing & cost breakdowns · no comped trips, no paid placements",
  bio: "Sean runs Anchor & Trail solo. The site is built on fare tracking and official rate pages rather than press trips: guides combine desk research — fare histories, deck plans, route timetables, operator price lists — with clearly labeled first-hand notes where they exist, and every guide says which is which. The goal is simple: show what a cabin, a bunk, or a bus seat actually costs, and what you really get for it.",
  initials: "S",
};
