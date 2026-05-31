import Section from "../components/ui/Section";
import Button from "../components/ui/Button";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Twitter, MessageSquare, Send } from "lucide-react";

const Contact = () => {
    return (
        <div className="pb-20">
            <Section>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
                    {/* Left Column: Intro */}
                    <div className="space-y-12">
                        <div className="space-y-6">
                            <h2 className="text-primary font-bold tracking-widest text-sm uppercase">Get in Touch</h2>
                            <h1 className="text-5xl md:text-6xl font-display font-bold leading-tight">Let's build the <span className="text-primary">next big thing</span> together.</h1>
                            <p className="text-xl text-muted-foreground leading-relaxed">
                                Currently open for new opportunities. Whether you have a specific project in mind or just want to chat about engineering, I'm all ears!
                            </p>
                        </div>

                        <div className="space-y-6">
                            <h3 className="text-lg font-bold font-display uppercase tracking-widest text-foreground/80">Follow Me</h3>
                            <div className="flex flex-wrap gap-4">
                                {[
                                    { name: "GitHub", icon: <Github className="w-5 h-5" />, href: "#" },
                                    { name: "LinkedIn", icon: <Linkedin className="w-5 h-5" />, href: "#" },
                                    { name: "Twitter", icon: <Twitter className="w-5 h-5" />, href: "#" },
                                    { name: "Email", icon: <Mail className="w-5 h-5" />, href: "mailto:hello@alex.dev" },
                                ].map((social) => (
                                    <motion.a
                                        key={social.name}
                                        href={social.href}
                                        whileHover={{ y: -5, scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                        className="p-4 bg-card border border-white/5 rounded-2xl hover:border-primary/50 transition-all text-muted-foreground hover:text-primary shadow-lg"
                                    >
                                        {social.icon}
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Form */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="bg-card/50 backdrop-blur-md p-10 rounded-3xl border border-white/5 shadow-2xl relative"
                    >
                        <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold font-mono text-muted-foreground uppercase ml-1">Name</label>
                                    <input
                                        type="text"
                                        placeholder="Alex Mercer"
                                        className="w-full bg-background/50 border border-white/5 rounded-xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-colors"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold font-mono text-muted-foreground uppercase ml-1">Email</label>
                                    <input
                                        type="email"
                                        placeholder="alex@faang.com"
                                        className="w-full bg-background/50 border border-white/5 rounded-xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-colors"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold font-mono text-muted-foreground uppercase ml-1">Message</label>
                                <textarea
                                    rows={5}
                                    placeholder="Tell me about your amazing project..."
                                    className="w-full bg-background/50 border border-white/5 rounded-xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-colors resize-none"
                                />
                            </div>
                            <Button className="w-full h-14 text-lg font-bold group">
                                Send Message <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </Button>
                        </form>
                    </motion.div>
                </div>
            </Section>

            {/* Subtle Footer Quote */}
            <div className="max-w-xl mx-auto text-center px-6 mt-20">
                <MessageSquare className="w-10 h-10 text-primary/30 mx-auto mb-6" />
                <p className="text-2xl font-display font-medium text-muted-foreground leading-relaxed italic">
                    "The best way to predict the future is to create it."
                </p>
            </div>
        </div>
    );
};

export default Contact;
