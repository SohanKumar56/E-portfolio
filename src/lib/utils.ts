export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function isValidExternalUrl(url?: string): url is string {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function getMailtoHref(email?: string): string | undefined {
  if (!email || !email.includes("@")) return undefined;
  return `mailto:${email}`;
}

export function formatTechnologyFilterList(technologiesList: string[][]): string[] {
  const counts = new Map<string, number>();
  for (const techs of technologiesList) {
    for (const tech of techs) {
      counts.set(tech, (counts.get(tech) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([name]) => name);
}
