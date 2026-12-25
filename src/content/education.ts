import type { Education } from "@/types";

export const educationList: Education[] = [
  {
    id: "vit-btech-ce-aiml",
    degree: "B.Tech in Computer Engineering",
    specialization: "Artificial Intelligence and Machine Learning",
    institution: "Vidyalankar Institute of Technology",
    university: "Mumbai University",
    period: "2023 – Present",
    score: "CGPA: 9.83",
    // highlights: [
    //   "Focused coursework across Data Structures, Data Warehouse and Mining, and AI/ML foundations.",
    //   "Active project work spanning LLM routing, computer vision, UI-to-code navigation, and full-stack fitness analytics.",
    // ],
  },
  {
    id: "poddar-brio-hsc",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Poddar Brio International School",
    period: "2022",
    score: "91.4%",
  },
  {
    id: "holy-writ-ssc",
    degree: "Secondary School Certificate (SSC)",
    institution: "Holy Writ High School & Jr. College",
    period: "2020",
    score: "90.8%",
  },
];
