import { motion } from "framer-motion";
import { cn } from "../../utils/cn";

interface TextRevealProps {
    text: string;
    className?: string;
    delay?: number;
}

const TextReveal = ({ text, className, delay = 0 }: TextRevealProps) => {
    const words = text.split(" ");

    const container = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.05, delayChildren: 0.04 * i + delay },
        }),
    };

    const child = {
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
            },
        },
        hidden: {
            opacity: 0,
            y: 20,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
            },
        },
    };

    return (
        <motion.div
            style={{ overflow: "hidden", display: "flex", flexWrap: "wrap", gap: "0.25em" }}
            variants={container as any}
            initial="hidden"
            animate="visible"
            className="gpu"
        >
            {words.map((word, index) => (
                <span key={index} className={cn("inline-block whitespace-nowrap", className)}>
                    {word.split("").map((char, charIndex) => (
                        <motion.span variants={child as any} key={charIndex} className="inline-block">
                            {char}
                        </motion.span>
                    ))}
                </span>
            ))}
        </motion.div>
    );
};

export default TextReveal;
