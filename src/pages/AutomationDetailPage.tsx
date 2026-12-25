import { AllProjects } from './AllProjects';

/** Bookmarked /automations/:slug URLs show the vault announcement and stay out of the index. */
export function AutomationDetailPage() {
  return <AllProjects indexable={false} />;
}
