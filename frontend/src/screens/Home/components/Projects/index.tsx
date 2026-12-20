import { projects, type Project } from '../../../../data/portfolio';
import { localize, t } from '../../../../i18n';
import ProjectCard from './components/ProjectCard';
import SectionHeader from '../../../../components/SectionHeader';

function Projects() {
  return (
    <section id="projects" className="scroll-mt-8 pt-12 pb-24">
      <SectionHeader path="~/projects" title={t("Things I've helped to build")} />
      <div className="grid items-start gap-x-8 gap-y-10 md:grid-cols-3">
        {localize<Project[]>(projects).map((project, index) => (
          <ProjectCard key={index} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
