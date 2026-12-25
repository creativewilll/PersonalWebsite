import { AllProjects } from './AllProjects';

/** Bookmarked /projects/:slug URLs show the vault announcement and stay out of the index. */
export function ProjectDetailsPage() {
  return <AllProjects indexable={false} />;
}
