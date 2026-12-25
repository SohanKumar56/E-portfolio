import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "programming-languages",
    title: "Programming Languages",
    description:
      "Core languages for scripting, statistical computing, systems, and SQL querying.",
    skills: ["Python", "SQL", "Java", "R", "C"],
  },
  {
    id: "data-analysis-viz",
    title: "Data Analysis & Visualization",
    description:
      "Libraries and workflows for cleaning, exploring, and visualizing structured data.",
    skills: [
      "Pandas",
      "NumPy",
      "Plotly",
      "Data Preprocessing",
      "Exploratory Data Analysis (EDA)",
    ],
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    description:
      "End-to-end supervised learning workflows from feature design to evaluation.",
    skills: [
      "Scikit-learn",
      "Feature Engineering",
      "Model Training",
      "Model Evaluation",
    ],
  },
  {
    id: "frameworks-libraries",
    title: "Frameworks & Libraries",
    description:
      "Frameworks for building APIs, interactive ML apps, and computer vision pipelines.",
    skills: ["Flask", "Streamlit", "OpenCV"],
  },
  {
    id: "databases",
    title: "Databases",
    description:
      "Relational and document databases for persistent application and analytics storage.",
    skills: ["PostgreSQL", "SQLite", "MongoDB"],
  },
  {
    id: "developer-tools",
    title: "Developer Tools",
    description:
      "Version control, notebooks, and environments used for daily development.",
    skills: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Google Colab"],
  },
];
