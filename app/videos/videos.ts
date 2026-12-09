export type Video = {
  id: string;
  title: string;
  description: string;
  category: string;
  channel: string;
  featured?: boolean;
  isSample: boolean;
};

// Temporary examples from public YouTube channels, used only as placeholders.
// Replace these entries with your own videos and set isSample to false.
export const videos: Video[] = [
  {
    id: "aircAruvnKk",
    title: "But what is a neural network? | Deep learning chapter 1",
    description:
      "A visual introduction to neural networks and the ideas behind deep learning.",
    category: "AI and machine learning",
    channel: "3Blue1Brown",
    featured: true,
    isSample: true,
  },
  {
    id: "inWWhr5tnEA",
    title: "What Is Cyber Security | How It Works? | Cyber Security In 7 Minutes",
    description:
      "A short overview of what cybersecurity is, how it works, and why it matters.",
    category: "Cybersecurity",
    channel: "Simplilearn",
    isSample: true,
  },
  {
    id: "-uleG_Vecis",
    title: "100+ Computer Science Concepts Explained",
    description:
      "A fast tour of the computer science concepts that underpin modern software development.",
    category: "Software development",
    channel: "Fireship",
    isSample: true,
  },
  {
    id: "__mSgDEOyv8",
    title: "Next.js 13 - The Basics",
    description:
      "An introduction to the basics of Next.js 13, including routing and core concepts.",
    category: "Web development",
    channel: "Beyond Fireship",
    isSample: true,
  },
];
