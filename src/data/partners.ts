import aspire from "@/assets/partners/aspire.png";
import komal from "@/assets/partners/english-with-komal.jpeg";
import spe from "@/assets/partners/spe.jpeg";
import axiolink from "@/assets/partners/axiolink.jpeg";
import xseed from "@/assets/partners/xseed.jpeg";
import founders from "@/assets/partners/founders-space.jpeg";

export type Partner = {
  name: string;
  logo: string;
  type: string;
  description: string;
};

export const partners: Partner[] = [
  {
    name: "Aspire Institute",
    logo: aspire,
    type: "Education Partner",
    description:
      "Global leadership institute empowering first-generation talent through world-class learning experiences.",
  },
  {
    name: "English with Komal",
    logo: komal,
    type: "Language Partner",
    description:
      "Communication and English fluency training that prepares learners for global workplaces and interviews.",
  },
  {
    name: "Social Passion Empowerment",
    logo: spe,
    type: "Community Partner",
    description:
      "A youth empowerment movement shining light on minds across communities through skills, mentorship, and opportunity.",
  },
  {
    name: "Axiolink Systems",
    logo: axiolink,
    type: "Technology Partner",
    description:
      "Technology and systems integrator providing infrastructure and engineering pathways for Leap Skills graduates.",
  },
  {
    name: "XSEED",
    logo: xseed,
    type: "Curriculum Partner",
    description:
      "Innovative curriculum design partner helping shape practical, outcome-driven learning experiences.",
  },
  {
    name: "The Founders Space",
    logo: founders,
    type: "Startup Partner",
    description:
      "A launchpad for founders connecting our top builders with startups, accelerators, and venture opportunities.",
  },
];
