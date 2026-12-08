import type { NewsletterIssue, Photo } from "@/data/newsletters";

const dir = "/newsletter/2026-12";

export const photos = {
  stairs: {
    src: `${dir}/annapurna-stairs.jpg`,
    alt: "The Longhorn Silicon group on the EER stairs, holding up the Hook 'em sign",
    width: 1600,
    height: 2133,
    caption:
      "The group on the EER stairs, the evening of the Annapurna Labs dinner.",
  },
  appleReview: {
    src: `${dir}/apple-design-review.jpg`,
    alt: "Longhorn Silicon members and Apple engineers standing together in a classroom after the design review",
    width: 1300,
    height: 743,
    caption:
      "Longhorn Silicon at the Apple preliminary design review, November 18.",
  },
  architectureReview: {
    src: `${dir}/architecture-review.jpg`,
    alt: "Three members of the architecture team presenting at the front of a classroom",
    width: 1400,
    height: 1050,
    caption: "The architecture team presenting at the design review.",
  },
  nvidia: {
    src: `${dir}/nvidia-raman.jpg`,
    alt: "Siddhartha Raman standing in front of a whiteboard covered in attention and quantization notes",
    width: 1300,
    height: 743,
    caption: "Siddhartha Raman of NVIDIA on hardware-software co-design.",
  },
  intel: {
    src: `${dir}/intel-jayabharathi.jpg`,
    alt: "Dr. Rathish Jayabharathi speaking beside a projected slide",
    width: 1200,
    height: 571,
    caption: "Dr. Rathish Jayabharathi of Intel on test and DFX.",
  },
  arm: {
    src: `${dir}/arm-harris.jpg`,
    alt: "Eric Harris speaking at the front of a classroom",
    width: 1200,
    height: 571,
    caption: "Eric Harris of Arm on verification.",
  },
  synopsys: {
    src: `${dir}/synopsys-panel.jpg`,
    alt: "A full lecture hall watching the Synopsys engineer panel",
    width: 1100,
    height: 825,
    caption: "The Synopsys engineer panel, December 1.",
  },
  inference: {
    src: `${dir}/inference-team.jpg`,
    alt: "The inference team standing at the front of a classroom beside a projected slide",
    width: 1400,
    height: 1050,
    caption: "The inference team.",
  },
} satisfies Record<string, Photo>;

export const issue: NewsletterIssue = {
  slug: "2026-12",
  number: 2,
  month: "Fall 2026",
  title: "Fall in review",
  summary:
    "The performance model now matches the Coral RTL within 3%, engineers from Apple reviewed the design on November 18, and Reef has a tapeout date: May 19, 2027. Each team reports on October and November and on what comes before the first netlist in January.",
  cover: photos.appleReview,
  pdf: `${dir}/longhorn-silicon-newsletter-2026-fall.pdf`,
  photos: [
    photos.appleReview,
    photos.architectureReview,
    photos.nvidia,
    photos.intel,
    photos.arm,
    photos.synopsys,
    photos.inference,
  ],
};
