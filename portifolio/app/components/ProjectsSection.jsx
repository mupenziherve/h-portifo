"use client";
import React, { useState, useMemo, useRef } from "react";
import ProjectCard from "./ProjectCard";
import ProjectTag from "./ProjectTag";
import { motion, useInView } from "framer-motion";

const PROJECTS = [
  {
    id: 1,
    title: "Kompassionate Care",
    description:
      "A comprehensive senior care platform focusing on trust and professional support.",
    image: "/projects/kompassionate.png",
    tags: ["All", "Web"],
    previewUrl: "https://www.kompassionate.care/",
  },
  {
    id: 2,
    title: "SecureVault Dashboard",
    description:
      "A secure dashboard interface for sensitive data management and administration.",
    image: "/projects/securevault.png",
    tags: ["All", "Web"],
    previewUrl: "https://securevault-dashboard-ten.vercel.app/",
  },
];

const TAGS = ["All", "Web", "Mobile"];

const ProjectsSection = () => {
  const [activeTag, setActiveTag] = useState("All");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => project.tags.includes(activeTag));
  }, [activeTag]);

  const cardVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <section id="projects" className="py-16 px-4 md:px-8">
      <h2 className="text-center text-3xl md:text-4xl font-bold text-white mb-10">
        My Projects
      </h2>

      <div className="flex justify-center flex-wrap gap-3 mb-12">
        {TAGS.map((tag) => (
          <ProjectTag
            key={tag}
            name={tag}
            isSelected={activeTag === tag}
            onClick={setActiveTag}
          />
        ))}
      </div>

      <ul ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project, index) => (
          <motion.li
            key={project.id}
            variants={cardVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{
              duration: 0.4,
              delay: index * 0.1,
              ease: "easeOut",
            }}
          >
            <ProjectCard
              title={project.title}
              description={project.description}
              imgUrl={project.image}
              previewUrl={project.previewUrl}
            />
          </motion.li>
        ))}
      </ul>
    </section>
  );
};

export default ProjectsSection;
