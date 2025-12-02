
import Loader from "./components/Loader";
import "../styles/globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata = {
    title: "Ajay's Popcorn Portfolio",
    description: "Professional portfolio website by Ajay",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className="bg-yellow-100 dark:bg-gray-900 text-black dark:text-white transition-colors duration-300">
                <Loader>
                    <Navbar />
                    <main className="pt-24 min-h-screen">{children}</main>
                    <Footer />
                </Loader>
            </body>
        </html>
    );
}


