import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import SmoothScroll from "./SmoothScroll";
import { useEffect } from "react";

const Layout = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return (
        <SmoothScroll>
            <Navbar />
            <main className="min-h-screen pt-24 pb-12">
                <Outlet />
            </main>
            <footer className="py-8 text-center text-sm text-muted-foreground border-t border-white/5">
                <p>© {new Date().getFullYear()} Alex Dev. Built with React & Tailwind.</p>
            </footer>
        </SmoothScroll>
    );
};

export default Layout;
