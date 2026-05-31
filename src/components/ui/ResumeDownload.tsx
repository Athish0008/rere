import { motion, AnimatePresence } from "framer-motion";
import { FileText, File as FileIcon, ChevronRight } from "lucide-react";
import { useState } from "react";

const ResumeDownload = () => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className="relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <motion.div
                className="group relative flex items-center bg-zinc-900/50 backdrop-blur-xl border border-white/10 rounded-full cursor-pointer h-14 gpu"
                animate={{
                    width: isHovered ? "320px" : "200px",
                    borderColor: isHovered ? "rgba(139, 92, 246, 0.4)" : "rgba(255, 255, 255, 0.1)",
                }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
            >
                {/* Background Glow */}
                <motion.div
                    className="absolute inset-0 bg-primary/5 rounded-full blur-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    animate={{
                        opacity: isHovered ? 1 : 0
                    }}
                />

                {/* Initial Label */}
                <div className="flex items-center justify-center w-[200px] shrink-0 z-10">
                    <motion.div
                        className="flex items-center gap-3"
                        animate={{
                            x: isHovered ? -10 : 0,
                            opacity: isHovered ? 0.6 : 1
                        }}
                    >
                        <span className="text-sm font-display font-bold uppercase tracking-[0.2em] text-white">Resume</span>
                        {!isHovered && (
                            <motion.div
                                initial={{ opacity: 0, x: -5 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ repeat: Infinity, duration: 1.5, repeatType: "reverse" }}
                            >
                                <ChevronRight className="w-4 h-4 text-primary" />
                            </motion.div>
                        )}
                    </motion.div>
                </div>

                {/* Options Panel */}
                <AnimatePresence>
                    {isHovered && (
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="absolute right-2 flex items-center gap-2 z-20"
                        >
                            <a
                                href="/resume12.pdf"
                                download="Alex_Resume.pdf"
                                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-primary/20 border border-white/5 hover:border-primary/50 transition-all group/btn"
                            >
                                <FileText className="w-4 h-4 text-primary group-hover/btn:scale-110 transition-transform" />
                                <span className="text-[10px] font-mono font-bold text-white uppercase tracking-widest">PDF</span>
                            </a>
                            <a
                                href="/Copy of Resume Template.docx"
                                download="Alex_Resume.docx"
                                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-primary/20 border border-white/5 hover:border-primary/50 transition-all group/btn"
                            >
                                <FileIcon className="w-4 h-4 text-primary group-hover/btn:scale-110 transition-transform" />
                                <span className="text-[10px] font-mono font-bold text-white uppercase tracking-widest">Docx</span>
                            </a>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
};

export default ResumeDownload;
