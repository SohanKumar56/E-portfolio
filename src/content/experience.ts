import type { Experience } from "@/types";

/**
 * Central experience log.
 * Add internships, research roles, or teaching/volunteer positions here.
 */
export const experiences: Experience[] = [
  {
    id: "cloud-counselage-ml-intern",
    role: "Machine Learning Engineer Intern",
    organization: "Cloud Counselage Pvt. Ltd.",
    period: "2026",
    type: "Internship",
    summary:
      "Developed and deployed an end-to-end AI Career Recommendation System using machine learning.",
    highlights: [
      "Built an end-to-end AI Career Recommendation System using data preprocessing, feature engineering, and machine learning.",
      "Compared multiple ML models, selected CatBoost through cross-validation, and deployed the solution using Streamlit.",
    ],
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "CatBoost",
      "XGBoost",
      "LightGBM",
      "Streamlit",
      "Git",
    ],
  },
];
