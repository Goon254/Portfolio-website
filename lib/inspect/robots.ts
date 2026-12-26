/** Reads robots.txt rules. Longest matching rule wins; ties go to Allow. */
type Rule = { allow: boolean; path: string };

export type Robots = { allows(path: string, agent: string): boolean; sitemaps: string[] };

export function parseRobots(text: string): Robots {
  const groups: { agents: string[]; rules: Rule[] }[] = [];
  const sitemaps: string[] = [];
  let readingAgents = false;
  for (const raw of text.slice(0, 500_000).split(/\r?\n/)) {
    const line = raw.split("#")[0].trim();
    const colon = line.indexOf(":");
    if (colon < 1) continue;
    const key = line.slice(0, colon).trim().toLowerCase();
    const value = line.slice(colon + 1).trim();
    if (key === "sitemap") sitemaps.push(value);
    else if (key === "user-agent") {
      if (!readingAgents) groups.push({ agents: [], rules: [] });
      groups.at(-1)!.agents.push(value.toLowerCase());
      readingAgents = true;
    } else if (key === "allow" || key === "disallow") {
      readingAgents = false;
      if (value) groups.at(-1)?.rules.push({ allow: key === "allow", path: value.slice(0, 500) });
    }
  }
  return {
    sitemaps,
    allows(path, agent) {
      const own = groups.filter((g) => g.agents.includes(agent.toLowerCase()));
      const rules = (own.length ? own : groups.filter((g) => g.agents.includes("*"))).flatMap((g) => g.rules);
      let best: Rule | undefined;
      for (const rule of rules) {
        if (!matches(rule.path, path)) continue;
        if (!best || rule.path.length > best.path.length || (rule.path.length === best.path.length && rule.allow)) best = rule;
      }
      return best?.allow ?? true;
    },
  };
}

/** Matches * and a final $ without regular expressions, so odd rules can't slow it down. */
function matches(rule: string, path: string): boolean {
  const toEnd = rule.endsWith("$");
  const parts = (toEnd ? rule.slice(0, -1) : rule).split("*");
  if (!path.startsWith(parts[0])) return false;
  let at = parts[0].length;
  for (let i = 1; i < parts.length; i++) {
    if (toEnd && i === parts.length - 1) return path.length - parts[i].length >= at && path.endsWith(parts[i]);
    const found = path.indexOf(parts[i], at);
    if (found < 0) return false;
    at = found + parts[i].length;
  }
  return !toEnd || at === path.length;
}
