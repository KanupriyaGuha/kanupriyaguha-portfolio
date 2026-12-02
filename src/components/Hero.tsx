import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import resumeAsset from "@/assets/Kanupriya-Guha-Resume.pdf.asset.json";
import headshotAsset from "@/assets/kanupriya-guha-headshot.png.asset.json";

export function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center pt-32 pb-20 px-6 lg:px-10">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 md:grid-cols-[minmax(0,1fr)_minmax(14rem,0.38fr)]">
        <div className="min-w-0">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-normal leading-[1.05]"
          >
            Kanupriya Guha
            <span className="text-gradient mt-4 block text-3xl sm:text-4xl md:text-5xl">
              Business &amp; Data Analyst
            </span>
          </motion.h1>

          <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-8 max-w-3xl text-xl md:text-2xl font-semibold leading-relaxed text-foreground"
        >
          Turning data into clearer business decisions.
          </motion.p>

          <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.32 }}
          className="mt-4 max-w-3xl text-base md:text-lg text-muted-foreground leading-relaxed"
        >
          Business and data analyst with 3+ years of experience using SQL, Power BI, Tableau, and Python to improve reporting, understand performance, and support operational decisions.
          <span className="text-sm md:text-base text-muted-foreground/70 mt-4 block">
            SQL · Power BI · Tableau · Excel · Python · Business Intelligence · Product &amp; Operations Analytics
          </span>
          </motion.p>

          <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-8 flex flex-wrap gap-4"
        >
          <a
            href="#projects"
            className="gradient-button inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white"
          >
            View Projects <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href={resumeAsset.url}
            download="Kanupriya-Guha-Resume.pdf"
            className="glass glass-hover inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium"
          >
            <Download className="h-4 w-4" /> Download Resume
          </a>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mx-auto w-full max-w-[19rem] md:max-w-none"
        >
          <div className="glass overflow-hidden rounded-2xl p-2">
            <img
              src={headshotAsset.url}
              alt="Professional portrait of Kanupriya Guha"
              className="block aspect-[3/4] w-full rounded-xl object-cover object-[center_30%]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
