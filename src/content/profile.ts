import type { Profile } from "@/types";

export const profile: Profile = {
  name: "Sohan Kumar",
  initials: "SK.",
  headline: "Computer Engineer | AI/ML Enthusiast",
  tagline:
    "Building intelligent systems and exploring the intersection of AI, data and technology.",
  heroIntro:
    "I work with data and build practical solutions around it. I'm naturally curious and believe understanding the data is just as important as choosing the right algorithm. I like exploring patterns, asking questions, and understanding a problem before jumping into a solution.",
  heroHighlights: [
    {
      id: "degree",
      icon: "graduation",
      title: "B.Tech CSE",
      subtitle: "Vidyalankar Institute of Technology",
    },
    {
      id: "cgpa",
      icon: "star",
      title: "9.83 CGPA",
      subtitle: "Mumbai University",
    },
    {
      id: "nptel",
      icon: "trophy",
      title: "Top 5%",
      subtitle: "NPTEL R Programming",
    },
  ],
  avatar: "/images/profile/sohan-kumar.jpg",
  avatarAlt: "Portrait of Sohan Kumar working at his laptop",
  // Drop your PDF at public/resume/Sohan_Kumar_Resume.pdf — the View Resume button activates automatically.
  resumeUrl: "/resume/SohanKumar_LatestResume221226.pdf",
  availability: {
    openToWork: true,
    label: "Open to internship opportunities",
  },
  about: {
    paragraphs: [
      "I enjoy working with data, understanding problems, and building solutions that make practical sense. I believe good engineering starts with asking the right questions and understanding the data before deciding which tools or algorithms to use.",
      // "My work spans machine learning, data analysis, and software development. I've built projects ranging from an intelligent LLM routing system designed to reduce unnecessary computational overhead to a deep learning application for wheat disease classification.",
      "I primarily work with Python, SQL, and machine learning tools. I enjoy experimenting with different approaches, understanding how things work under the hood, and turning ideas into working applications.",
      "I value simplicity, thoughtful problem-solving, and building systems that are useful, understandable, and reliable.",
    ],
    interests: [
      "Machine Learning",
      "Data Analytics",
      "Data Engineering",
      "Artificial Intelligence",
      "Intelligent Applications",
      "Problem Solving",
    ],
  },
  // Replace with your deployed production URL (e.g., https://sohankumar.vercel.app)
  siteUrl: "https://example.com",
  social: {
    // Leave undefined until you add your real links; UI gracefully shows a pending state with no broken links.
    github: "https://github.com/SohanKumar56",
    linkedin: "https://www.linkedin.com/in/sohan-kumar-b457622a7/",
    leetcode: "https://leetcode.com/u/Sohan_tough/",
    email: "sohan.kumar.cse56@gmail.com",
    location: "Mumbai, India",
  },
};
