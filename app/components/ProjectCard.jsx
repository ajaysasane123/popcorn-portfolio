"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function ProjectCard({ project }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white rounded-lg shadow p-4"
    >
      <img src={project.image} className="h-48 w-full object-cover rounded" />
      <h3 className="mt-2 font-bold">{project.title}</h3>
      <p className="text-sm text-gray-600">{project.description}</p>

      <Link
        href={`/projects/${project.id}`}
        className="inline-block mt-2 text-yellow-600"
      >
        View Details
      </Link>
    </motion.div>
  );
}
