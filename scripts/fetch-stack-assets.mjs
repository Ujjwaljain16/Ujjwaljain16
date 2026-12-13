import { writeFile } from 'node:fs/promises';

const assets = new URL('../assets/', import.meta.url);
async function download(url, name) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(25000),
    headers: { 'User-Agent': 'Ujjwal-Profile-Preview' },
  });
  if (!response.ok) throw new Error(`${name}: HTTP ${response.status}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  const content = name.endsWith('.svg')
    ? bytes
        .toString('utf8')
        .split('\n')
        .map((line) => line.trimEnd())
        .join('\n')
        .trim() + '\n'
    : bytes;
  await writeFile(new URL(name, assets), content);
  console.log(`Saved ${name}`);
}
const groups = {
  languages: 'py,ts,js,java,go',
  backend: 'fastapi,flask,nodejs,express,nextjs,react,tailwind,spring',
  databases: 'postgres,mysql,sqlite,mongodb,redis,supabase',
  devops: 'docker,kubernetes,terraform,aws,githubactions,linux,git',
  testing: 'vitest,jest,postman,prometheus,grafana',
};
const badges = {
  langchain: 'LangChain',
  langgraph: 'LangGraph',
  mcp: 'MCP',
  pgvector: 'pgvector',
  embeddings: 'Embeddings',
  llm: 'LLM APIs',
};
const owners = ['apache', 'kubernetes-sigs', 'metacoglabs', 'vitest-dev', 'appwrite'];
const tasks = [];
for (const [name, icons] of Object.entries(groups))
  for (const theme of ['dark', 'light'])
    tasks.push(
      download(
        `https://skillicons.dev/icons?i=${icons}&theme=${theme}`,
        `stack-${name}${theme === 'light' ? '-light' : ''}.svg`,
      ),
    );
for (const [name, label] of Object.entries(badges))
  tasks.push(
    download(
      `https://img.shields.io/badge/${encodeURIComponent(label)}-101A24?style=for-the-badge`,
      `stack-ai-${name}.svg`,
    ),
  );
for (const owner of owners)
  tasks.push(
    (async () => {
      const response = await fetch(`https://api.github.com/users/${owner}`, {
        headers: { 'User-Agent': 'Ujjwal-Profile-Preview' },
        signal: AbortSignal.timeout(25000),
      });
      if (!response.ok) throw new Error(`${owner} avatar lookup: HTTP ${response.status}`);
      const user = await response.json();
      await download(`${user.avatar_url}&s=96`, `org-${owner}.png`);
    })(),
  );
const results = await Promise.allSettled(tasks);
const errors = results.filter((r) => r.status === 'rejected').map((r) => r.reason.message);
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
}
