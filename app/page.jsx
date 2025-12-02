"use client";

import { motion } from "framer-motion";
import PopcornAnimation from "./components/PopcornAnimation";

export default function Home() {
    return (
        <section className="flex flex-col items-center justify-center text-center mt-20">
            <motion.h1
                className="text-5xl font-bold text-yellow-500"
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
            >
                🍿 Welcome to Ajay's Popcorn Portfolio
            </motion.h1>

            <PopcornAnimation />

            <p className="mt-5 text-gray-700 text-lg max-w-xl">
                Explore my work and experience with real-world professional projects.
            </p>
        </section>
    );
}
