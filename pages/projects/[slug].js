import ProjectDetail from '../../components/ProjectDetail';
import projects from '../../data/projects';

export default function ProjectPage({ project }) {
  return <ProjectDetail project={project} kind="proje" />;
}

export async function getStaticPaths() {
  return { paths: projects.map((p) => ({ params: { slug: p.slug } })), fallback: false };
}

export async function getStaticProps({ params }) {
  const project = projects.find((p) => p.slug === params.slug);
  return { props: { project } };
}
