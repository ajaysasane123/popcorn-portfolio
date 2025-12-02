"use client";

import { useParams } from "next/navigation";
import { projects } from "../data";
import { motion } from "framer-motion";

export default function ProjectDetails() {
    const { id } = useParams();
    const project = projects.find((p) => p.id === id);

    if (!project) {
        return <p className="text-center mt-20">Project Not Found</p>;
    }

    return (
        <section className="p-10 max-w-4xl mx-auto">
            <motion.img
                src={project.image}
                alt={project.title}
                className="w-full h-80 object-cover rounded-xl mb-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
            />

            <motion.h1
                className="text-4xl font-bold text-yellow-600"
                initial={{ y: -30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
            >
                {project.title}
            </motion.h1>

            <p className="mt-4 text-lg">{project.details}</p>

            <div className="mt-6 flex flex-wrap gap-3">
                {project.tech.map((tech, index) => (
                    <span
                        key={index}
                        className="bg-yellow-200 px-4 py-1 rounded-full text-sm"
                    >
                        {tech}
                    </span>
                ))}
            </div>
        </section>
    );
}
