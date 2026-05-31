import Section from "../components/ui/Section";
import Button from "../components/ui/Button";
import TextReveal from "../components/ui/TextReveal";
import { motion } from "framer-motion";
import { MoveRight, Trophy, Star, Award, Zap } from "lucide-react";

const Home = () => {
    const achievements = [
        {
            icon: <Trophy className="w-6 h-6 text-primary" />,
            title: "FAANG Level Excellence",
            desc: "Delivered high-performance solutions for top-tier tech ecosystems."
        },
        {
            icon: <Star className="w-6 h-6 text-yellow-500" />,
            title: "Award-Winning UI/UX",
            desc: "Recognized for creative technologist contributions in global design forums."
        },
        {
            icon: <Award className="w-6 h-6 text-blue-500" />,
            title: "Open Source Contributor",
            desc: "Active maintenance of high-impact libraries with 10k+ stars."
        },
        {
            icon: <Zap className="w-6 h-6 text-orange-500" />,
            title: "Performance Optimization",
            desc: "Reduced load times by 60% for enterprise-scale React applications."
        }
    ];

    return (
        <>
            {/* Hero Section */}
            <section className="h-screen w-full flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 blur-[100px] rounded-full -z-10" />

                <div className="space-y-6 z-10 flex flex-col items-center">
                    <TextReveal
                        text="HELLO, I'M ATHISH"
                        className="text-xl md:text-2xl font-medium tracking-wide text-primary"
                        delay={0.2}
                    />
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tighter leading-none">
                        <TextReveal text="CRAFTING" delay={0.5} />
                        <TextReveal
                            text="DIGITAL EXPERIENCES"
                            delay={0.8}
                            className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/90"
                        />
                    </h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2, duration: 0.8 }}
                        className="max-w-xl mx-auto text-lg text-muted-foreground"
                    >
                        A Senior Frontend Engineer & Designer building high-performance, aesthetically pleasing web applications tailored for the future.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.5, duration: 0.8 }}
                        className="flex flex-col md:flex-row items-center justify-center gap-4 pt-4"
                    >
                        <Button size="lg" to="/projects">
                            View Projects <MoveRight className="ml-2 h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="lg" to="/contact">
                            Contact Me
                        </Button>
                    </motion.div>
                </div>
            </section>

            {/* Brief Intro */}
            <Section className="bg-secondary/20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-primary font-bold tracking-widest text-sm mb-4 uppercase">Background</h2>
                            <h3 className="text-4xl md:text-5xl font-bold font-display leading-tight">Engineered for Excellence</h3>
                        </div>
                        <p className="text-xl text-muted-foreground leading-relaxed">
                            I combine technical depth with creative design to build products that not only work perfectly but feel magical. My focus is on performance, accessibility, and micro-interactions.
                        </p>
                        <div className="flex gap-4">
                            <Button variant="link" to="/about" className="p-0 text-lg">
                                More About Me <MoveRight className="ml-2 w-5 h-5" />
                            </Button>
                        </div>
                    </div>
                    <div className="relative group">
                        <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full group-hover:bg-primary/30 transition-colors" />
                        <div className="relative aspect-square md:aspect-video bg-card rounded-2xl border border-white/5 overflow-hidden shadow-2xl">
                            <img
                                src="/images/architect.png"
                                alt="System Architecture"
                                loading="lazy"
                                width={800}
                                height={450}
                                className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                            <div className="absolute bottom-8 left-8 space-y-2">
                                <p className="text-2xl font-bold font-display tracking-tight text-white">System Architect</p>
                                <p className="text-muted-foreground text-sm max-w-[250px]">Specializing in scalable React architectures and interactive 3D web experiences.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </Section>

            {/* Achievements Section */}
            <Section id="achievements">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-primary font-bold tracking-widest text-sm uppercase">Milestones</h2>
                    <h3 className="text-4xl md:text-5xl font-bold font-display">Key Achievements</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {achievements.map((item, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ y: -10, transition: { duration: 0.3 } }}
                            className="relative bg-zinc-900/40 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-white/10 hover:border-primary/40 transition-all group gpu overflow-hidden shadow-2xl"
                        >
                            {/* Inner Highlight/Glow */}
                            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent pointer-events-none" />
                            <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/10 blur-[60px] rounded-full group-hover:bg-primary/20 transition-all duration-500" />

                            <div className="relative z-10">
                                <div className="mb-6 p-4 bg-white/5 border border-white/5 rounded-2xl inline-block group-hover:scale-110 group-hover:bg-primary/10 group-hover:border-primary/20 transition-all duration-500 shadow-xl">
                                    {item.icon}
                                </div>
                                <h4 className="text-xl font-bold mb-3 font-display tracking-tight text-white/90 group-hover:text-primary transition-colors">{item.title}</h4>
                                <p className="text-sm text-muted-foreground leading-relaxed font-medium">{item.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </Section>

            {/* Stats Section */}
            <Section className="border-y border-white/5 py-12">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {[
                        { label: "Projects Completed", value: "50+" },
                        { label: "Years Experience", value: "6+" },
                        { label: "GitHub Stars", value: "12k" },
                        { label: "Happy Clients", value: "100%" },
                    ].map((stat, i) => (
                        <div key={i} className="text-center space-y-2">
                            <motion.p
                                initial={{ opacity: 0, scale: 0.5 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, type: "spring" }}
                                className="text-4xl md:text-5xl font-bold font-display text-primary"
                            >
                                {stat.value}
                            </motion.p>
                            <p className="text-sm text-muted-foreground uppercase tracking-widest font-medium">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </Section>

            {/* Featured Projects Preview */}
            <Section>
                <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
                    <div>
                        <h2 className="text-primary font-bold tracking-widest text-sm mb-4 uppercase">Portfolio</h2>
                        <h3 className="text-4xl md:text-5xl font-bold font-display leading-tight">Selected Work</h3>
                    </div>
                    <Button variant="outline" to="/projects">
                        View All Work <MoveRight className="ml-2 h-4 w-4" />
                    </Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <motion.div
                        whileHover={{ y: -10 }}
                        className="group relative aspect-video rounded-3xl overflow-hidden border border-white/5 bg-card gpu"
                    >
                        <img src="/images/lumino.png" alt="Lumino" loading="lazy" width={600} height={338} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                        <div className="absolute bottom-6 left-6">
                            <h4 className="text-xl font-bold font-display mb-1">Lumino</h4>
                            <p className="text-muted-foreground text-xs uppercase tracking-widest font-bold">Data Viz</p>
                        </div>
                    </motion.div>
                    <motion.div
                        whileHover={{ y: -10 }}
                        className="group relative aspect-video rounded-3xl overflow-hidden border border-white/5 bg-card gpu"
                    >
                        <img src="/images/stripe.png" alt="Stripe Edge" loading="lazy" width={600} height={338} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                        <div className="absolute bottom-6 left-6">
                            <h4 className="text-xl font-bold font-display mb-1">Stripe Edge</h4>
                            <p className="text-muted-foreground text-xs uppercase tracking-widest font-bold">Fintech</p>
                        </div>
                    </motion.div>
                    <motion.div
                        whileHover={{ y: -10 }}
                        className="group relative aspect-video rounded-3xl overflow-hidden border border-white/5 bg-card gpu"
                    >
                        <img src="/images/aether.png" alt="Aether Engine" loading="lazy" width={600} height={338} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                        <div className="absolute bottom-6 left-6">
                            <h4 className="text-xl font-bold font-display mb-1">Aether</h4>
                            <p className="text-muted-foreground text-xs uppercase tracking-widest font-bold">Physics</p>
                        </div>
                    </motion.div>
                </div>
            </Section>

            {/* Final CTA */}
            <Section className="bg-primary/10 mb-20">
                <div className="text-center space-y-8 max-w-3xl mx-auto">
                    <h2 className="text-4xl md:text-6xl font-bold font-display tracking-tight">Ready to start a <span className="text-primary">project?</span></h2>
                    <p className="text-xl text-muted-foreground">
                        I'm currently available for freelance work and full-time opportunities. Let's build something extraordinary together.
                    </p>
                    <Button size="lg" to="/contact" className="h-16 px-10 text-lg">
                        Let's Talk <MoveRight className="ml-3 h-5 w-5" />
                    </Button>
                </div>
            </Section>
        </>
    );
};

export default Home;
