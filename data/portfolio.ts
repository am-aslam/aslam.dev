import type { LucideIcon } from "lucide-react";

export type Owner = {
  name: string;
  role: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
};

export type Experience = {
  role: string;
  company: string;
  period: string;
};

export type Project = {
  title: string;
  summary: string;
  index: string;
  tags: string[];
};

export type SocialLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const owner: Owner = {
  name: "Muhammed Aslam",
  role: "AI/ML Engineer | Generative AI | LLM Systems",
  location: "India",
  email: "aslamsadiquev@gmail.com",
  github: "https://github.com/am-aslam",
  linkedin: "https://linkedin.com/in/aslam-sadique"
};

export const experience: Experience[] = [
  {
    role: "R&D Team Lead & AI Engineer",
    company: "Galamin.ai",
    period: "2025-Present"
  },
  {
    role: "AI/ML Engineer",
    company: "Techolas Technologies",
    period: "AI Systems"
  },
  {
    role: "Business Analyst Intern",
    company: "Regalo Pack",
    period: "Analytics"
  }
];

export const skills = [
  "Python",
  "PyTorch",
  "TensorFlow",
  "LangChain",
  "LangGraph",
  "RAG",
  "Docker",
  "FastAPI",
  "MLflow",
  "AWS",
  "Azure",
  "FAISS",
  "PostgreSQL",
  "OpenTelemetry"
];

export const projects: Project[] = [
  {
    title: "Agentic Multi-Step AI System",
    summary:
      "Planner-worker orchestration with tool routing, stateful memory, and guarded execution for complex AI workflows.",
    index: "01",
    tags: ["Agents", "LangGraph", "Tools"]
  },
  {
    title: "Production RAG Pipeline",
    summary:
      "Retrieval architecture with document ingestion, embeddings, vector search, observability, and evaluation loops.",
    index: "02",
    tags: ["RAG", "FAISS", "LLMs"]
  },
  {
    title: "Real-time LLM API Deployment",
    summary:
      "FastAPI-backed LLM serving layer with Dockerized runtime, telemetry, rate controls, and cloud deployment readiness.",
    index: "03",
    tags: ["FastAPI", "Docker", "API"]
  },
  {
    title: "Predictive Supply Chain Analytics",
    summary:
      "Forecasting and decision intelligence system for demand patterns, operational risks, and inventory movement.",
    index: "04",
    tags: ["Forecasting", "ML", "Analytics"]
  }
];
