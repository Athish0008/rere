import { useRef, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "../../utils/cn";

interface SectionProps {
    children: ReactNode;
    className?: string;
    id?: string;
    delay?: number;
}

const Section: React.FC<SectionProps> = ({ children, className, id, delay = 0 }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section
            id={id}
            ref={ref}
            className={cn("w-full py-20 px-6 md:px-12 lg:px-24 gpu", className)}
        >
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.8, delay: delay, ease: [0.22, 1, 0.36, 1] }}
            >
                {children}
            </motion.div>
        </section>
    );
};

export default Section;
