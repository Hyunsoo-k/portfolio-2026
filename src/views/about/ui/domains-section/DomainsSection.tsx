/* eslint-disable @next/next/no-img-element */

import workflowImg from "../../assets/workflow.jpg";

import styles from "./DomainsSection.module.scss";

const DOMAINS  = [
  {
    category: "Client",
    skills: [
      "websites",
      "responsive",
      "CSR(vanilaJs, react)",
      "SSR(nextJs)",
      "AJAX communication",
    ]
  },
  {
    category: "Server",
    skills: [
      "building well pipeline",
      "nodeJs runtime",
      "api server(expressJs, springBoot)",
      "deploy product",
      "data processing, analysis",
    ]
  },
  {
    category: "Design",
    skills: [
      "ui/ux strategy",
      "design system",
      "layout design",
      "accessibility",
    ],
  },
  {
    category: "DevOps",
    skills: [
      "build pipeline",
      "CI/CD",
      "deployment",
      "environment configuration",
    ],
  },
];

export const DomainsSection = () => {
  return (
    <section className={styles.domains_section}>
      <h2 className={styles.title}>Domains.</h2>
      <div className={styles.content}>
        {/* <figure className={styles.figure}>
          <img src={workflowImg.src} alt="" className={styles.img} />
          <figcaption className={styles.caption}>Jan.11.2018</figcaption>
        </figure> */}
        <ul className={styles.domain_grid}>
          {DOMAINS .map((domain) => (
            <li key={domain.category} className={styles.domain_item}>
              <div className={styles.domain}>
                <h3 className={styles.category}>{domain.category}</h3>
                <ul className={styles.skill_list}>
                  {domain.skills.map((skill) => (
                    <li key={skill} className={styles.skill_item}>
                      <span className={styles.skill}>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};