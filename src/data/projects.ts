import { getCollection, type CollectionEntry } from "astro:content";

export type PortfolioProject =
  CollectionEntry<"projects"> | CollectionEntry<"lab">;

export async function getPortfolio() {
  const [projects, lab] = await Promise.all([
    getCollection("projects"),
    getCollection("lab"),
  ]);
  const entries = [...projects, ...lab].sort(
    (a, b) => a.data.order - b.data.order,
  );
  return {
    entries,
    featured: entries
      .filter(({ data }) => data.level === "featured")
      .sort(
        (a, b) =>
          (a.data.featuredOrder ?? a.data.order) -
          (b.data.featuredOrder ?? b.data.order),
      ),
    timeline: entries.filter(({ data }) => data.level === "project"),
    lab: entries.filter(({ data }) => data.level === "lab"),
  };
}
