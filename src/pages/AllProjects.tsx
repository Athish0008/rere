import Section from "../components/ui/Section";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const AllProjects = () => {
    const projects = [
        { title: "Quantum OS", tech: "React / Rust", type: "Experimental" },
        { title: "Neuro Design", tech: "GSAP / Canvas", type: "Creative" },
        { title: "Stripe Clone", tech: "Next.js / Stripe", type: "Frontend" },
        { title: "E-Commerce", tech: "Tailwind / Node", type: "Fullstack" },
        { title: "3D Portfolio", tech: "Three.js", type: "Creative" },
        { title: "Task Manager", tech: "React / Firebase", type: "Utility" },
        { title: "Social Connect", tech: "Socket.io", type: "Realtime" },
        { title: "Dev Tools", tech: "Vite Plugin", type: "Infrastructure" },
    ];

    return (
        <div className="pb-20">
            <Section>
                <div className="space-y-4 mb-20 text-center md:text-left">
                    <h2 className="text-primary font-bold tracking-widest text-sm uppercase">Archive</h2>
                    <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight">All Creations</h1>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ y: -5 }}
                            className="bg-card/50 border border-white/5 p-6 rounded-2xl flex flex-col justify-between group hover:border-primary/50 transition-all shadow-xl"
                        >
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-mono text-muted-foreground uppercase">{project.type}</span>
                                    <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Github className="w-4 h-4 text-muted-foreground hover:text-primary cursor-pointer" />
                                        <ExternalLink className="w-4 h-4 text-muted-foreground hover:text-primary cursor-pointer" />
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{project.title}</h3>
                                <p className="text-sm text-muted-foreground font-mono">{project.tech}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </Section>
        </div>
    );
};

export default AllProjects;
