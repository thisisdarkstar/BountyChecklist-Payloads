import fs from 'node:fs';
import path from 'node:path';

const filePath = path.resolve('external-sources.json');
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

if (!Array.isArray(data.sources)) {
  throw new Error('external-sources.json is missing a sources array');
}

const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';
const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'BountyChecklist-Payloads-Metadata-Refresher',
  'X-GitHub-Api-Version': '2022-11-28'
};
if (token) headers.Authorization = `Bearer ${token}`;

let updatedCount = 0;
let failedCount = 0;

for (const source of data.sources) {
  if (!source.repo) continue;
  try {
    const response = await fetch(`https://api.github.com/repos/${source.repo}`, { headers });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} ${response.statusText}`);
    }
    const repo = await response.json();
    const branch = repo.default_branch || source.branch;

    if (branch && branch !== source.branch) {
      const oldRawBase = source.rawBase;
      const newRawBase = `https://raw.githubusercontent.com/${source.repo}/${branch}/`;
      source.branch = branch;
      source.rawBase = newRawBase;
      if (Array.isArray(source.links) && oldRawBase) {
        for (const link of source.links) {
          if (typeof link.raw === 'string' && link.raw.startsWith(oldRawBase)) {
            link.raw = newRawBase + link.raw.slice(oldRawBase.length);
          }
        }
      }
    }

    if (typeof repo.stargazers_count === 'number') source.stars = repo.stargazers_count;
    if (typeof repo.updated_at === 'string') source.updated = repo.updated_at.slice(0, 10);
    if (typeof repo.html_url === 'string') source.url = repo.html_url;

    updatedCount++;
    console.log(`updated ${source.repo} (${source.stars} stars, ${source.updated})`);
  } catch (error) {
    failedCount++;
    console.warn(`warn ${source.repo}: ${error.message}`);
  }
}

if (data.sources.length && failedCount === data.sources.length) {
  throw new Error('Failed to refresh every external source; leaving file untouched');
}

data.lastChecked = new Date().toISOString().slice(0, 10);
fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n');
console.log(`Done: ${updatedCount} updated, ${failedCount} failed, lastChecked=${data.lastChecked}`);
