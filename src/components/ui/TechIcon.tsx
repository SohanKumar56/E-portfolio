import {
  BarChart3,
  Braces,
  Cpu,
  Database,
  Filter,
  FlaskConical,
  GitBranch,
  Layers,
  Leaf,
  LineChart,
  SearchCode,
  SlidersHorizontal,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";

interface TechIconProps {
  name: string;
  className?: string;
}

export function TechIcon({ name, className = "h-4 w-4" }: TechIconProps) {
  switch (name.toLowerCase()) {
    case "python":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#3776AB"
            d="M11.9 2C7.4 2 7.7 3.9 7.7 3.9V6h4.4v.8H5.8S2 6.4 2 11c0 4.6 3.3 4.4 3.3 4.4h2v-2.1s-.1-3.3 3.2-3.3h4.3s3.1.1 3.1-3V4.4S18.3 2 11.9 2Zm-2 1.6a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
          />
          <path
            fill="#FFD43B"
            d="M12.1 22c4.5 0 4.2-1.9 4.2-1.9V18h-4.4v-.8h6.3s3.8.4 3.8-4.2c0-4.6-3.3-4.4-3.3-4.4h-2v2.1s.1 3.3-3.2 3.3H9.2s-3.1-.1-3.1 3v2.6S5.7 22 12.1 22Zm2-1.6a.8.8 0 1 1 0-1.6.8.8 0 0 1 0-1.6Z"
          />
        </svg>
      );

    case "java":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#EA580C"
            d="M11.2 2.5c1.1 1.6-1.8 2.8-1.8 4.9 0 1.3.9 2.2 1.4 2.9-.7-.9-.3-1.9.7-2.8 1.2-1.1 1.9-2.8-.3-5Zm3.1 1.4c.8 1.1-1.1 2-1.1 3.4 0 .9.6 1.5 1 2-.5-.6-.2-1.3.4-1.9.8-.8 1.3-2-.3-3.5Z"
          />
          <path
            fill="#2563EB"
            d="M6.5 12h10.2v1.6a4.8 4.8 0 0 1-4.8 4.8h-.6a4.8 4.8 0 0 1-4.8-4.8V12Zm10.2.8h1.5a1.8 1.8 0 1 1 0 3.6h-1.8"
            stroke="#2563EB"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            fill="none"
            stroke="#1D4ED8"
            strokeWidth="1.6"
            strokeLinecap="round"
            d="M5 20.5h13"
          />
        </svg>
      );

    case "r":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <ellipse cx="11" cy="11.5" rx="8.5" ry="6.2" fill="#CBD5E1" />
          <ellipse cx="12.2" cy="11.8" rx="5.2" ry="3.7" fill="#F8FAFC" />
          <path
            fill="#276DC3"
            d="M10.2 8.2h5c1.9 0 3.2 1 3.2 2.6 0 1.2-.7 2-1.9 2.4l2.4 4h-2.8l-2-3.5h-1.5v3.5h-2.4v-9Zm2.4 1.9v1.8h2.3c.7 0 1.1-.3 1.1-.9s-.4-.9-1.1-.9h-2.3Z"
          />
        </svg>
      );

    case "c":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#2563EB" />
          <path
            fill="#fff"
            d="M15.4 14.3a4.3 4.3 0 1 1 0-4.6l-1.9 1.1a2.1 2.1 0 1 0 0 2.4l1.9 1.1Z"
          />
        </svg>
      );

    case "sql":
      return <Database className={`${className} text-sky-600`} aria-hidden="true" />;

    case "pandas":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="6" y="3" width="2.5" height="6" rx="0.6" fill="#150458" />
          <rect x="6" y="10.2" width="2.5" height="2.6" rx="0.6" fill="#FFD43B" />
          <rect x="6" y="14" width="2.5" height="7" rx="0.6" fill="#150458" />
          <rect x="10.7" y="6.5" width="2.5" height="11" rx="0.6" fill="#150458" />
          <rect x="15.5" y="3" width="2.5" height="7" rx="0.6" fill="#150458" />
          <rect x="15.5" y="11.2" width="2.5" height="2.6" rx="0.6" fill="#E70488" />
          <rect x="15.5" y="15" width="2.5" height="6" rx="0.6" fill="#150458" />
        </svg>
      );

    case "numpy":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <polygon points="12,2 21,7 12,12 3,7" fill="#4DABCF" />
          <polygon points="3,7 12,12 12,22 3,17" fill="#4D77CF" />
          <polygon points="21,7 12,12 12,22 21,17" fill="#013243" />
          <path
            d="M8.2 11.4v5.2l3.8 2.1m0-11.2v11.2m0-6.7l3.8-2.2"
            stroke="#fff"
            strokeWidth="1"
            strokeOpacity="0.65"
            fill="none"
          />
        </svg>
      );

    case "plotly":
      return <BarChart3 className={`${className} text-indigo-600`} aria-hidden="true" />;

    case "data preprocessing":
      return <Filter className={`${className} text-blue-600`} aria-hidden="true" />;

    case "exploratory data analysis (eda)":
      return <SearchCode className={`${className} text-cyan-600`} aria-hidden="true" />;

    case "scikit-learn":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="9.2" cy="12" r="6.2" fill="#F7931E" opacity="0.92" />
          <circle cx="15.2" cy="12" r="5.2" fill="#3499CD" opacity="0.9" />
          <circle cx="15.2" cy="12" r="2.1" fill="#fff" opacity="0.9" />
        </svg>
      );

    case "feature engineering":
      return <SlidersHorizontal className={`${className} text-blue-600`} aria-hidden="true" />;

    case "model training":
      return <Cpu className={`${className} text-indigo-600`} aria-hidden="true" />;

    case "model evaluation":
      return <Target className={`${className} text-emerald-600`} aria-hidden="true" />;

    case "catboost":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#FFCC00" />
          <path d="M6.5 16.5L9.5 8l2.5 4.2L14.5 8l3 8.5H6.5Z" fill="#18181B" />
        </svg>
      );

    case "xgboost":
      return <Zap className={`${className} text-emerald-600`} aria-hidden="true" />;

    case "lightgbm":
      return <Leaf className={`${className} text-cyan-600`} aria-hidden="true" />;

    case "flask":
      return <FlaskConical className={`${className} text-slate-800`} aria-hidden="true" />;

    case "streamlit":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#FF4B4B"
            d="M12 4.5l4.2 7.5 5.3-4.2-2.6 10.7H5.1L2.5 7.8l5.3 4.2L12 4.5Z"
          />
        </svg>
      );

    case "opencv":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="6.8" r="4" fill="#EF4444" />
          <circle cx="12" cy="6.8" r="1.7" fill="#fff" />
          <circle cx="7.1" cy="15.8" r="4" fill="#22C55E" />
          <circle cx="7.1" cy="15.8" r="1.7" fill="#fff" />
          <circle cx="16.9" cy="15.8" r="4" fill="#2563EB" />
          <circle cx="16.9" cy="15.8" r="1.7" fill="#fff" />
        </svg>
      );

    case "postgresql":
      return <Database className={`${className} text-[#336791]`} aria-hidden="true" />;

    case "sqlite":
      return <Database className={`${className} text-[#003B57]`} aria-hidden="true" />;

    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#10AA50"
            d="M12 2s5.2 4.8 5.2 10.4c0 3.7-2.2 6.6-4.5 8.1v1.5h-1.4v-1.5c-2.3-1.5-4.5-4.4-4.5-8.1C6.8 6.8 12 2 12 2Z"
          />
          <path fill="#116149" d="M12 2v18.5c2.3-1.5 4.5-4.4 4.5-8.1C16.5 6.8 12 2 12 2Z" opacity="0.28" />
        </svg>
      );

    case "git":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#F05032"
            d="M21.4 11.1L12.9 2.6a1.3 1.3 0 0 0-1.8 0L9.3 4.4l2.3 2.3a1.5 1.5 0 0 1 1.9 1.9l2.2 2.2a1.5 1.5 0 1 1-.9.9l-2-2v5.4a1.5 1.5 0 1 1-1.3 0V9.5a1.5 1.5 0 0 1-.8-2L8.4 5.3 2.6 11.1a1.3 1.3 0 0 0 0 1.8l8.5 8.5a1.3 1.3 0 0 0 1.8 0l8.5-8.5a1.3 1.3 0 0 0 0-1.8Z"
          />
        </svg>
      );

    case "github":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#18181B" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.5 9.5 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
        </svg>
      );

    case "vs code":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#007ACC"
            d="M17.5 2.5L9.2 10.1 4.8 6.8 3 7.9v8.2l1.8 1.1 4.4-3.3 8.3 7.6 3.5-1.7V4.2l-3.5-1.7Zm0 13.7-5.2-4.2 5.2-4.2v8.4Z"
          />
        </svg>
      );

    case "jupyter notebook":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="7" fill="none" stroke="#F37626" strokeWidth="2.4" />
          <circle cx="6.2" cy="5.6" r="1.7" fill="#757575" />
          <circle cx="18.2" cy="4.8" r="1.3" fill="#9E9E9E" />
          <circle cx="6.2" cy="18.8" r="1.5" fill="#9E9E9E" />
        </svg>
      );

    case "google colab":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="8.2" cy="12" r="4.8" fill="none" stroke="#F9AB00" strokeWidth="2.8" />
          <circle cx="15.8" cy="12" r="4.8" fill="none" stroke="#E8710A" strokeWidth="2.8" />
        </svg>
      );

    case "rest apis":
      return <Braces className={`${className} text-blue-600`} aria-hidden="true" />;

    case "gitbranch":
      return <GitBranch className={`${className} text-orange-600`} aria-hidden="true" />;

    case "linechart":
      return <LineChart className={`${className} text-blue-600`} aria-hidden="true" />;

    case "spark":
      return <Sparkles className={`${className} text-blue-600`} aria-hidden="true" />;

    default:
      return <Layers className={`${className} text-slate-600`} aria-hidden="true" />;
  }
}
