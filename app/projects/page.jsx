"use client";

import { projects } from "./data";
import ProjectCard from "../components/ProjectCard";
import { motion } from "framer-motion";

export default function ProjectsPage() {
  return (
    <section className="p-10">
      <motion.h2
        className="text-4xl font-bold text-center text-yellow-600 mb-10"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        🚀 My Projects
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
