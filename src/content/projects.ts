import type { Project } from "@/types";

/**
 * Central project catalog.
 * To add a new project, append an entry here—UI components update automatically.
 * Keep `githubUrl` and `liveDemoUrl` undefined until verified public links exist.
 */
export const projects: Project[] = [
  {
    id: "carbon-aware-llm-routing",
    slug: "carbon-aware-llm-routing",
    title: "Carbon-Aware Intelligent LLM Routing System",
    subtitle: "Prompt complexity classification and energy-aware model routing",
    description:
      "An intelligent routing pipeline that classifies incoming prompt complexity with a MiniLM-based three-class classifier and dispatches each request to an appropriately sized local LLM via Ollama while tracking energy and carbon metrics with CodeCarbon.",
    highlights: [
      "MiniLM-based three-class prompt complexity classifier",
      "Trained and evaluated on a dataset of 28,465 prompts",
      "Reported classification accuracy of 93.20%",
      "Interactive Streamlit interface with CodeCarbon emissions tracking",
    ],
    technologies: [
      "Python",
      "Machine Learning",
      "Ollama",
      "Streamlit",
      "CodeCarbon",
    ],
    category: "AI / LLM Systems",
    image: "/images/projects/carbon-llm-routing.jpg",
    imageAlt:
      "Abstract diagram of a prompt routed through three complexity tiers for carbon-aware LLM inference",
    githubUrl: "https://github.com/SohanKumar56/Carbon-Aware-Intelligent-LLM-Routing-System.git",
    liveDemoUrl: undefined,
    featured: true,
    metrics: [
      { label: "Dataset", value: "28,465" },
      { label: "Accuracy", value: "93.20%" },
      { label: "Classifier", value: "MiniLM" },
    ],
  },
  {
    id: "wheat-disease-classification",
    slug: "wheat-disease-classification",
    title: "Wheat Disease Classification",
    subtitle: "Deep learning image classification with Streamlit web interface",
    description:
      "A computer vision application leveraging a ResNet50 model to classify wheat leaf images across five categories including healthy wheat, delivered through a clean Streamlit interface for accessible inference.",
    highlights: [
      "ResNet50-based transfer learning architecture",
      "Five-class classification including healthy wheat",
      "Interactive Streamlit application for image upload and prediction",
    ],
    technologies: ["Python", "ResNet50", "Computer Vision", "Streamlit"],
    category: "Computer Vision",
    image: "/images/projects/wheat-disease-classification.jpg",
    imageAlt:
      "Minimalist dark-mode computer vision scanner visual over stylized wheat stalks",
    githubUrl: "https://github.com/SohanKumar56/Wheat_Disease_Classification.git",
    liveDemoUrl: undefined,
    featured: true,
    metrics: [
      { label: "Backbone", value: "ResNet50" },
      { label: "Classes", value: "5 classes" },
      { label: "Interface", value: "Streamlit" },
    ],
  },
  {
    id: "vision-code-navigation",
    slug: "vision-code-navigation",
    title: "Vision Code Navigation",
    subtitle: "UI-to-code traceability from mobile screenshots · 2026",
    description:
      "Developed a system to extract UI text from mobile screenshots and map selected elements to corresponding source files for faster code navigation. Built using Python, Flask, OpenCV, OCR, and LLM-based processing to improve UI-to-code traceability across frontend repositories.",
    highlights: [
      "Extracts UI text from mobile screenshots using OpenCV and Tesseract OCR",
      "Maps selected UI elements to corresponding source files for faster navigation",
      "Combines Flask and LLM-based processing via Groq API for repository traceability",
    ],
    technologies: [
      "Python",
      "Flask",
      "OpenCV",
      "Tesseract OCR",
      "Groq API",
      "NumPy",
    ],
    category: "AI / Dev Tools",
    image: "/images/projects/vision-code-navigation.svg",
    imageAlt:
      "Minimalist dark-mode diagram mapping an OCR-scanned mobile UI element to its matching source code file",
    githubUrl: "https://github.com/SohanKumar56/vision-code-navigation.git",
    liveDemoUrl: undefined,
    featured: true,
    metrics: [
      { label: "Year", value: "2026" },
      { label: "OCR", value: "Tesseract" },
      { label: "LLM API", value: "Groq" },
    ],
  },
  {
    id: "fitsense",
    slug: "fitsense",
    title: "FitSense – Full Stack Fitness Analytics Platform",
    subtitle: "AI-powered health metrics & workout analytics · 2025",
    description:
      "Developed an AI-powered fitness analytics platform to predict body fat percentage, calories burned, and daily water intake based on user health metrics. Generates personalized progressive overload recommendations for workouts and visualizes results through interactive dashboards.",
    highlights: [
      "Predicts body fat percentage, calories burned, and daily water intake from health metrics",
      "Generates personalized progressive overload workout recommendations",
      "Visualizes trends and predictions through interactive React dashboards backed by Flask and SQLite",
    ],
    technologies: ["React", "Python", "Scikit-learn", "Flask", "SQLite"],
    category: "Full Stack / AI",
    image: "/images/projects/fitsense.svg",
    imageAlt:
      "Minimalist dark-mode fitness analytics dashboard visual with progress rings and progressive overload charts",
    githubUrl: "https://github.com/SohanKumar56/FitSense.git",
    liveDemoUrl: undefined,
    featured: true,
    metrics: [
      { label: "Year", value: "2025" },
      { label: "Stack", value: "React + Flask" },
      { label: "Database", value: "SQLite" },
    ],
  },
];
