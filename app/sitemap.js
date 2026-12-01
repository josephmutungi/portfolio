import { projects } from "./projects/projectsData";

export default function sitemap() {
  const staticPages = [
    {
      url: "https://www.jmmlabs.tech",
      lastModified: new Date(),
    },
    {
      url: "https://www.jmmlabs.tech/about",
      lastModified: new Date(),
    },
    {
      url: "https://www.jmmlabs.tech/projects",
      lastModified: new Date(),
    },
    {
      url: "https://www.jmmlabs.tech/contact",
      lastModified: new Date(),
    },
    {
      url: "https://www.jmmlabs.tech/services",
      lastModified: new Date(),
    },
    {
      url: "https://www.jmmlabs.tech/pricing",
      lastModified: new Date(),
    },
    {
      url: "https://www.jmmlabs.tech/terms",
      lastModified: new Date(),
    },
  ];

  const projectPages = projects.map((project) => ({
    url: `https://www.jmmlabs.tech/projects/${project.id}`,
    lastModified: new Date(),
  }));

  return [...staticPages, ...projectPages];
}
