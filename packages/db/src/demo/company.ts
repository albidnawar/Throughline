/**
 * The demo company. Everything here is fictional: the company, the people and
 * (in later phases) the interviews. Never put real interview data in this repo.
 *
 * Every phase adds to this same story, so a visitor can follow one decision
 * from interviews to insight, assumption, spec, experiment and review.
 */

export type Phase = 0 | 1 | 2 | 3 | 4 | 5;

export type StoryStep = {
  /** Which object in the evidence loop this step produces. */
  kind: "source" | "insight" | "assumption" | "decision" | "spec" | "experiment" | "review";
  title: string;
  detail: string;
  /** The phase that makes this step explorable in the app. */
  phase: Exclude<Phase, 0 | 5>;
  date: string; // ISO date
};

export type DemoCompany = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  facts: { label: string; value: string }[];
  pm: { name: string; role: string };
  centralQuestion: string;
  story: StoryStep[];
};

export const demoCompany: DemoCompany = {
  slug: "demo",
  name: "Saffron Crate",
  tagline: "Weeknight meal kits for busy households",
  description:
    "Saffron Crate is a fictional meal-kit delivery startup. Subscribers choose three to five recipes a week and get the ingredients delivered, portioned and ready to cook. Growth has stalled because too many subscribers pause after their second month.",
  facts: [
    { label: "Team", value: "38 people" },
    { label: "Stage", value: "Series A" },
    { label: "Weekly subscribers", value: "21,400" },
    { label: "Pause rate by month 2", value: "31%" },
  ],
  pm: { name: "Maya Okafor", role: "Senior PM, Retention" },
  centralQuestion: "Should Saffron Crate launch Quick Kits, a tier of recipes that take 15 minutes or less?",
  story: [
    {
      kind: "source",
      title: "Seven interviews with subscribers who paused",
      detail: "Maya talks to seven people who paused in their second month and asks what a typical weeknight looks like.",
      phase: 2,
      date: "2026-09-08",
    },
    {
      kind: "insight",
      title: "People pause because of prep time, not price",
      detail: "Five of the seven participants describe recipes that ran past 40 minutes on a work night. Only one mentions price.",
      phase: 2,
      date: "2026-09-15",
    },
    {
      kind: "assumption",
      title: "Busy subscribers would stay if dinner took under 15 minutes",
      detail: "Desirability assumption, confidence 3 of 5. Check by 2026-12-01, once the experiment has run.",
      phase: 1,
      date: "2026-09-18",
    },
    {
      kind: "decision",
      title: "Pilot Quick Kits in one region",
      detail: "Options considered: cut prep time on every recipe, offer a discount at the pause screen, or pilot a separate quick tier. Chose the pilot: cheapest to reverse.",
      phase: 1,
      date: "2026-09-22",
    },
    {
      kind: "spec",
      title: "Quick Kits PRD",
      detail: "The first draft promises a \"seamless\" checkout and a success metric with no target. The linter flags both, and one claim that has no evidence behind it.",
      phase: 3,
      date: "2026-10-01",
    },
    {
      kind: "experiment",
      title: "Quick Kits offer on the pause screen",
      detail: "The first run shows a sample ratio mismatch (52/48 on a planned 50/50 split), so the result can't be trusted. The rerun is clean.",
      phase: 4,
      date: "2026-11-10",
    },
    {
      kind: "review",
      title: "The assumption partly held",
      detail: "Pauses fell 9% for two-person households and barely moved for families. Maya re-rates her confidence and logs a new assumption about family recipes.",
      phase: 1,
      date: "2026-12-01",
    },
  ],
};
