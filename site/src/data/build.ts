// Which commit this build came from, and when it was built.
// Cloudflare Pages provides the commit; local builds ask git.

import { execSync } from "node:child_process";

const repo = "https://github.com/hantswilliams/hants-about-projects";

function commitSha(): string | undefined {
  if (process.env.CF_PAGES_COMMIT_SHA) return process.env.CF_PAGES_COMMIT_SHA;
  try {
    return execSync("git rev-parse HEAD", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
  } catch {
    return undefined;
  }
}

const sha = commitSha();
const builtAt = new Date();

export const build = {
  commit: sha && { short: sha.slice(0, 7), href: `${repo}/commit/${sha}` },
  iso: builtAt.toISOString(),
  label: new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(builtAt),
};
