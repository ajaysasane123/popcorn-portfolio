"use client";


import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Loader({ children }) {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 1500);
        return () => clearTimeout(timer);
    }, []);

    if (!loading) return children;

    return (
        <motion.div
            className="fixed inset-0 flex items-center justify-center bg-black z-[999]"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 1 }}
        >
            <motion.span
                className="text-yellow-400 text-5xl"
                animate={{ y: [0, -20, 0] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
            >
                🍿
            </motion.span>
        </motion.div>
    );
}
