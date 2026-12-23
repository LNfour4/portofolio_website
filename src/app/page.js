import PortfolioPage from "../components/PortfolioPage";
import { getProjects, getCertificates } from "../lib/content";

export const revalidate = 60;

export default async function Page() {
  const [projects, certificates] = await Promise.all([getProjects(), getCertificates()]);
  return <PortfolioPage projects={projects} certificates={certificates} />;
}
