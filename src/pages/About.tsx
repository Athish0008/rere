import Section from "../components/ui/Section";
import ResumeDownload from "../components/ui/ResumeDownload";
import { motion } from "framer-motion";
import { Code, Palette, Globe, Cpu, Database, Layout, Smartphone, Workflow } from "lucide-react";

const About = () => {
    const skills = [
        { name: "React / Next.js", icon: <Code className="w-5 h-5 text-blue-400" /> },
        { name: "TypeScript", icon: <Database className="w-5 h-5 text-sky-500" /> },
        { name: "UI/UX Design", icon: <Palette className="w-5 h-5 text-pink-500" /> },
        { name: "Three.js / R3F", icon: <Globe className="w-5 h-5 text-emerald-400" /> },
        { name: "Tailwind CSS", icon: <Layout className="w-5 h-5 text-teal-400" /> },
        { name: "Node.js / Go", icon: <Cpu className="w-5 h-5 text-green-500" /> },
        { name: "Mobile (React Native)", icon: <Smartphone className="w-5 h-5 text-indigo-400" /> },
        { name: "System Design", icon: <Workflow className="w-5 h-5 text-orange-400" /> },
    ];

    const timeline = [
        {
            year: "2023 - Present",
            role: "Senior Frontend Architect",
            company: "Tech Giant / FAANG Corp",
            desc: "Leading the transition to micro-frontends and optimizing core web vitals for a product used by millions."
        },
        {
            year: "2021 - 2023",
            role: "Full Stack Engineer",
            company: "Inovative Startup",
            desc: "Built a stealth-mode fintech platform from the ground up, scaling to 100k+ users in 12 months."
        },
        {
            year: "2019 - 2021",
            role: "Frontend Developer",
            company: "Digital Agency",
            desc: "Created award-winning interactive experiences for global brands like Nike, Stripe, and Airbnb."
        }
    ];

    return (
        <div className="space-y-20 pb-20">
            {/* Intro Narrative */}
            <Section>
                <div className="max-w-4xl">
                    <h2 className="text-primary font-bold tracking-widest text-sm mb-4 uppercase">My Story</h2>
                    <h1 className="text-5xl md:text-7xl font-display font-bold mb-10 tracking-tight">Solving Problems through <span className="text-primary italic">Creative Code</span>.</h1>
                    <div className="space-y-8 text-xl text-muted-foreground leading-relaxed">
                        <p>
                            I'm Alex, a creative technologist focused on crafting seamless digital experiences that sit at the intersection of high-end design and robust engineering.
                        </p>
                        <p>
                            With over 6 years of experience in the industry, I've had the privilege of working with top-tier tech companies and innovative startups. I believe that engineering isn't just about making things work—it's about making them feel intuitive, fast, and magical.
                        </p>

                        <div className="pt-6">
                            <ResumeDownload />
                        </div>
                    </div>
                </div>
            </Section>

            {/* Skills Grid */}
            <Section className="bg-secondary/10">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-primary font-bold tracking-widest text-sm uppercase">Expertise</h2>
                    <h3 className="text-4xl font-bold font-display">Technical Skillset</h3>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="p-6 bg-card rounded-xl border border-white/5 flex flex-col items-center text-center space-y-4 hover:border-primary/50 transition-colors"
                        >
                            <div className="p-3 bg-secondary rounded-lg">
                                {skill.icon}
                            </div>
                            <span className="font-medium text-foreground">{skill.name}</span>
                        </motion.div>
                    ))}
                </div>
            </Section>

            {/* Timeline */}
            <Section>
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-20 space-y-4">
                        <h2 className="text-primary font-bold tracking-widest text-sm uppercase">Journey</h2>
                        <h3 className="text-4xl font-bold font-display">Work Experience</h3>
                    </div>

                    <div className="relative border-l-2 border-primary/20 ml-4 md:ml-0 space-y-12">
                        {timeline.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                className="relative pl-12"
                            >
                                <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-primary shadow-[0_0_15px_rgba(139,92,246,0.5)]" />
                                <div className="space-y-2">
                                    <span className="text-primary font-mono text-sm font-bold uppercase">{item.year}</span>
                                    <h4 className="text-2xl font-bold font-display">{item.role}</h4>
                                    <p className="text-lg font-medium text-foreground/80">{item.company}</p>
                                    <p className="text-muted-foreground leading-relaxed max-w-2xl">{item.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </Section>
        </div>
    );
};

export default About;
