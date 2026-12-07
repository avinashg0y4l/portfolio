"use client";

import { motion, useReducedMotion } from "motion/react";
import { FaStar } from "react-icons/fa";
import { experiencesData } from "../lib/experienceData";

export default function ExperienceTimeline() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="experience" aria-labelledby="experience-title" className="w-full scroll-mt-20 px-6 py-10 sm:px-[12%]">
      <header className="mx-auto mb-10 max-w-2xl text-center">
        <p className="mb-2 font-Ovo text-lg">My Journey</p>
        <h2 id="experience-title" className="font-Ovo text-4xl sm:text-5xl">Experiences</h2>
        <p className="mt-4 font-Ovo text-gray-600 dark:text-white/80">
          From engineering internships and STEM instruction to supporting the ECE laboratory at IIIT Hyderabad.
        </p>
      </header>

      <ol className="relative isolate mx-auto max-w-4xl before:absolute before:bottom-12 before:left-5 before:top-4 before:-z-10 before:w-px before:bg-gray-300 dark:before:bg-white/25">
        {experiencesData.map((experience) => {
          const Icon = experience.icon || FaStar;

          return (
            <li key={experience.id} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 pb-7 last:pb-0 sm:gap-6">
              <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-full border border-gray-300 bg-lightHover text-gray-700 dark:border-white/30 dark:bg-darkHover dark:text-white">
                <Icon className="h-4 w-4" />
              </span>
              <motion.article
                initial={reduceMotion ? false : { y: 10 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: reduceMotion ? 0 : 0.35, ease: "easeOut" }}
                className="min-w-0 rounded-xl border border-gray-300 px-4 py-4 transition-colors hover:bg-lightHover dark:border-white/25 dark:hover:bg-darkHover sm:px-6 sm:py-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-Ovo text-lg text-gray-800 dark:text-white sm:text-xl">
                    {experience.title}
                  </h3>
                  <p className="font-Ovo text-sm text-gray-600 dark:text-white/75">
                    {experience.date}
                  </p>
                </div>
                <p className="mt-1 font-Ovo text-sm text-gray-600 dark:text-white/80">
                  {experience.company_name}
                  {experience.location && <> · {experience.location}</>}
                </p>
                {experience.image && (
                  <img src={experience.image} alt={experience.company_name || experience.title}
                    loading="lazy" className="mt-4 max-h-64 w-full rounded-lg object-cover" />
                )}
                {experience.points?.length > 0 && (
                  <ul className="mt-3 list-disc space-y-1 pl-4 text-sm leading-6 text-gray-600 dark:text-white/80">
                    {experience.points.map((point) => (
                      <li key={point} className="font-Ovo">{point}</li>
                    ))}
                  </ul>
                )}
              </motion.article>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
