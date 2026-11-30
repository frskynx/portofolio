import { PageMeta } from '../components/PageMeta';
import { ProjectIndex } from '../features/project-index/ProjectIndex';

export function HomePage() {
  return (
    <main>
      <PageMeta
        title="Fariski — Selected Web Projects"
        description="A spatial index of selected web applications and systems by Fariski, backend and full-stack web developer."
        path="/"
      />
      <ProjectIndex />
    </main>
  );
}
