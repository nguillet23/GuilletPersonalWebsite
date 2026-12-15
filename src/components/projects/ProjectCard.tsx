import type { Project } from "../../types/project";
import { Tag } from "../ui/Tag";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { ProjectImage } from "./ProjectImage";
import styles from "./ProjectCard.module.css";

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const revealRef = useScrollReveal<HTMLDivElement>();

  return (
    <div
      ref={revealRef}
      className={`${styles.card} reveal`}
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        // Keys pressed on the GitHub link or View Details button bubble up here; let those
        // elements handle their own keys instead of also opening the modal.
        if (e.target !== e.currentTarget) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault(); // stop Space from scrolling the page
          onSelect(project);
        }
      }}
    >
      <ProjectImage project={project} className={styles.image} />
      <div className={styles.body}>
        <div className={styles.num}>{project.num}</div>
        <h3>{project.title}</h3>
        <p>{project.shortDesc}</p>
        <div className={styles.tags}>
          {project.tags.map((tag) => (
            <Tag key={tag} label={tag} />
          ))}
        </div>
        {(project.dashboard || project.github) && (
          <div className={styles.buttons}>
            {project.dashboard && (
              <a
                href={project.dashboard}
                target="_blank"
                rel="noreferrer"
                className={`${styles.linkBtn} ${styles.dashboard}`}
                onClick={(e) => e.stopPropagation()}
              >
                Dashboard ↗
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className={`${styles.linkBtn} ${styles.github}`}
                onClick={(e) => e.stopPropagation()}
              >
                GitHub ↗
              </a>
            )}
          </div>
        )}
        <div className={styles.actions}>
          <button
            className={styles.viewDetails}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(project);
            }}
          >
            View Details →
          </button>
        </div>
      </div>
    </div>
  );
}
