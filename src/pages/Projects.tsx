import Section from "../components/ui/Section";
import Button from "../components/ui/Button";
import { motion } from "framer-motion";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";

const Projects = () => {
    const featuredProjects = [
        {
            title: "Lumino Dashboard",
            tech: ["React", "Three.js", "GSAP", "Tailwind"],
            desc: "A futuristic data visualization dashboard with interactive 3D elements and smooth data-driven animations.",
            gradient: "from-purple-500/20 to-blue-500/20",
            image: "/images/lumino.png"
        },
        {
            title: "Stripe-Edge Portal",
            tech: ["Next.js", "TypeScript", "Node.js", "Stripe"],
            desc: "An enterprise-grade billing portal focused on ultra-fast load times and seamless user onboarding flow.",
            gradient: "from-blue-500/20 to-emerald-500/20",
            image: "/images/stripe.png"
        },
        {
            title: "Aether Engine",
            tech: ["Rust", "Wasm", "WebGL", "Vite"],
            desc: "A high-performance physics engine for the web, capable of simulating millions of particles in real-time.",
            gradient: "from-indigo-500/20 to-purple-500/20",
            image: "/images/aether.png"
        }
    ];

    return (
        <div className="pb-20">
            <Section>
                <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
                    <div className="space-y-4">
                        <h2 className="text-primary font-bold tracking-widest text-sm uppercase">Showcase</h2>
                        <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight">Selected Work</h1>
                    </div>
                    <Button variant="outline" size="lg" to="/projects/all">
                        View All Projects <ArrowUpRight className="ml-2 w-5 h-5" />
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {featuredProjects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            whileHover={{ y: -10 }}
                            className={`group relative bg-card rounded-3xl border border-white/5 overflow-hidden flex flex-col gpu`}
                        >
                            {/* Background Glow */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                            {/* Project Image */}
                            <div className="aspect-video relative overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    loading="lazy"
                                    width={600}
                                    height={338}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                            </div>

                            <div className="p-8 space-y-6 relative z-10">
                                <div className="flex flex-wrap gap-2">
                                    {project.tech.map((t) => (
                                        <span key={t} className="text-[10px] uppercase tracking-widest font-bold px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full">
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                <div className="space-y-2">
                                    <h3 className="text-2xl font-bold font-display">{project.title}</h3>
                                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                                        {project.desc}
                                    </p>
                                </div>

                                <div className="flex gap-4 pt-4">
                                    <Button variant="outline" size="sm" className="rounded-full">
                                        <Github className="w-4 h-4 mr-2" /> Repo
                                    </Button>
                                    <Button size="sm" className="rounded-full">
                                        <ExternalLink className="w-4 h-4 mr-2" /> Live Demo
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </Section>
        </div>
    );
};

export default Projects;
