<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: light)" srcset="./assets/cortex-hero-mobile-light.svg" />
  <source media="(max-width: 600px)" srcset="./assets/cortex-hero-mobile.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/cortex-hero-light.svg" />
  <img src="./assets/cortex-hero.svg" width="100%" alt="Ujjwal Jain. Backend, databases and applied AI. A custom UJ processor connects services, MiniDB storage, Fuze retrieval and Warrant verification. BITS Pilani CS 2028. Open to SDE internships." />
</picture>

<p>
  <a href="https://www.ujjwaljain16.me/"><picture><source media="(prefers-color-scheme: light)" srcset="./assets/cortex-portfolio-light.svg" /><img src="./assets/cortex-portfolio.svg" width="160" alt="Explore my portfolio" /></picture></a>
  <a href="https://www.ujjwaljain16.me/resume.pdf"><picture><source media="(prefers-color-scheme: light)" srcset="./assets/cortex-resume-light.svg" /><img src="./assets/cortex-resume.svg" width="160" alt="Read my résumé" /></picture></a>
  <a href="https://www.linkedin.com/in/ujjwal-jain-306b60323/"><picture><source media="(prefers-color-scheme: light)" srcset="./assets/cortex-linkedin-light.svg" /><img src="./assets/cortex-linkedin.svg" width="160" alt="Connect on LinkedIn" /></picture></a>
  <a href="mailto:jainujjwal1609@gmail.com"><picture><source media="(prefers-color-scheme: light)" srcset="./assets/cortex-email-light.svg" /><img src="./assets/cortex-email.svg" width="160" alt="Email Ujjwal" /></picture></a>
</p>

I'm a CS undergraduate at **BITS Pilani**, working across backend engineering, databases and applied AI. I build end to end, investigate the bottlenecks, and write down what changed and what still needs work.

Currently exploring **distributed systems in Go**, **storage engines**, and **retrieval quality**. Looking for **SDE internships** across backend, full-stack and applied AI.

<br />

<h3><picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: light)" srcset="./assets/cortex-section-proof-mobile-light.svg" />
  <source media="(max-width: 600px)" srcset="./assets/cortex-section-proof-mobile.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/cortex-section-proof-light.svg" />
  <img src="./assets/cortex-section-proof.svg" width="100%" alt="01 / Proof of work. Measured engineering." />
</picture></h3>

<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: light)" srcset="./assets/cortex-proof-mobile-light.svg" />
  <source media="(max-width: 600px)" srcset="./assets/cortex-proof-mobile.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/cortex-proof-light.svg" />
  <img src="./assets/cortex-proof.svg" width="100%" alt="18 merged upstream pull requests across five repositories. CampusSlot: 98.8% fewer database pages read at 200,000 bookings. Fuze: 45% lower median semantic-search latency. Context and evidence below." />
</picture>

<sub>[Merged PRs ↗](https://github.com/pulls?q=is%3Apr+is%3Amerged+author%3AUjjwaljain16+-user%3AUjjwaljain16) · [Database investigation ↗](https://www.ujjwaljain16.me/investigations) · [Search measurements ↗](https://www.ujjwaljain16.me/projects/fuze)</sub>

<details>
<summary><b>What those numbers actually measure</b></summary>

- **18 upstream PRs:** merged contributions to five repositories I don't own. Checked against GitHub on 13 December 2026; this is a snapshot, not a live counter.
- **CampusSlot:** an overlap query at **200,000 bookings** went from **2,469 to 30 database pages read** after changing the query shape and using its GiST index. This measures pages read, not a 98.8% reduction in end-to-end latency.
- **Fuze:** measured median semantic-search latency fell from **3,026 to 1,661 ms** after reducing roughly ten database round trips to one. The record still identifies around **900 ms of unexplained time**; this is a measured comparison, not an uptime or production SLA claim.

[Read the investigations and their methods →](https://www.ujjwaljain16.me/investigations)

</details>

<br />

<h3><picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: light)" srcset="./assets/cortex-section-upstream-mobile-light.svg" />
  <source media="(max-width: 600px)" srcset="./assets/cortex-section-upstream-mobile.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/cortex-section-upstream-light.svg" />
  <img src="./assets/cortex-section-upstream.svg" width="100%" alt="02 / Open source. Work that landed upstream." />
</picture></h3>

Bug fixes, regression tests and maintainer review. **18 merged PRs · 5 repositories.**

<table width="100%">
  <thead><tr><th align="left">Repository</th><th>Merged</th><th align="left">A few things I worked on</th></tr></thead>
  <tbody>
    <tr><td><a href="https://github.com/apache/superset"><img src="./assets/org-apache.png" width="26" height="26" alt="Apache organization logo" /> <b>Apache Superset</b></a></td><td align="center"><b>11</b></td><td><a href="https://github.com/apache/superset/pull/43985">RLS-aware caching</a>, <a href="https://github.com/apache/superset/pull/46446">dataset versioning</a>, <a href="https://github.com/apache/superset/pull/46163">user-deletion policy</a></td></tr>
    <tr><td><a href="https://github.com/kubernetes-sigs/gateway-api"><img src="./assets/org-kubernetes-sigs.png" width="26" height="26" alt="Kubernetes SIGs organization logo" /> <b>Kubernetes Gateway API</b></a></td><td align="center"><b>2</b></td><td><a href="https://github.com/kubernetes-sigs/gateway-api/pull/5401">Nil-group panic</a> and <a href="https://github.com/kubernetes-sigs/gateway-api/pull/5398">conformance output</a></td></tr>
    <tr><td><a href="https://github.com/metacoglabs/hypergraph"><img src="./assets/org-metacoglabs.png" width="26" height="26" alt="Metacog Labs organization logo" /> <b>Metacog Hypergraph</b></a></td><td align="center"><b>2</b></td><td><a href="https://github.com/metacoglabs/hypergraph/pull/92">Recovery checkpoints</a> and <a href="https://github.com/metacoglabs/hypergraph/pull/106">durable retries</a></td></tr>
    <tr><td><a href="https://github.com/vitest-dev/vitest"><img src="./assets/org-vitest-dev.png" width="26" height="26" alt="Vitest organization logo" /> <b>Vitest</b></a></td><td align="center"><b>2</b></td><td><a href="https://github.com/vitest-dev/vitest/pull/9213">Nested test selection</a> and <a href="https://github.com/vitest-dev/vitest/pull/9214">typecheck diagnostics</a></td></tr>
    <tr><td><a href="https://github.com/appwrite/appwrite"><img src="./assets/org-appwrite.png" width="26" height="26" alt="Appwrite organization logo" /> <b>Appwrite</b></a></td><td align="center"><b>1</b></td><td><a href="https://github.com/appwrite/appwrite/pull/10925">MFA recovery-code validation</a></td></tr>
  </tbody>
</table>

<sub>[Browse all merged contributions →](https://github.com/pulls?q=is%3Apr+is%3Amerged+author%3AUjjwaljain16+-user%3AUjjwaljain16)</sub>

<br />

<h3><picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: light)" srcset="./assets/cortex-section-stack-mobile-light.svg" />
  <source media="(max-width: 600px)" srcset="./assets/cortex-section-stack-mobile.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/cortex-section-stack-light.svg" />
  <img src="./assets/cortex-section-stack.svg" width="100%" alt="03 / The toolbox. Tools I build with." />
</picture></h3>

<p><sub><b>LANGUAGES</b></sub></p>
<picture><source media="(prefers-color-scheme: light)" srcset="./assets/stack-languages-light.svg" /><img src="./assets/stack-languages.svg" height="40" alt="Python, TypeScript, JavaScript, Java, Go" /></picture>

<p><sub><b>BACKEND &amp; WEB</b></sub></p>
<picture><source media="(prefers-color-scheme: light)" srcset="./assets/stack-backend-light.svg" /><img src="./assets/stack-backend.svg" height="40" alt="FastAPI, Flask, Node.js, Express, Next.js, React, Tailwind, Spring" /></picture>

<p><sub><b>DATABASES</b></sub></p>
<picture><source media="(prefers-color-scheme: light)" srcset="./assets/stack-databases-light.svg" /><img src="./assets/stack-databases.svg" height="40" alt="PostgreSQL, MySQL, SQLite, MongoDB, Redis, Supabase" /></picture>

<p><sub><b>AI &amp; RETRIEVAL</b></sub></p>
<p>
  <img src="./assets/stack-ai-langchain.svg" height="26" alt="LangChain" />
  <img src="./assets/stack-ai-langgraph.svg" height="26" alt="LangGraph" />
  <img src="./assets/stack-ai-mcp.svg" height="26" alt="MCP" />
  <img src="./assets/stack-ai-pgvector.svg" height="26" alt="pgvector" />
  <img src="./assets/stack-ai-embeddings.svg" height="26" alt="Embeddings" />
  <img src="./assets/stack-ai-llm.svg" height="26" alt="LLM APIs" />
</p>

<p><sub><b>DEVOPS &amp; CLOUD</b></sub></p>
<picture><source media="(prefers-color-scheme: light)" srcset="./assets/stack-devops-light.svg" /><img src="./assets/stack-devops.svg" height="40" alt="Docker, Kubernetes, Terraform, AWS, GitHub Actions, Linux, Git" /></picture>

<p><sub><b>TESTING &amp; OBSERVABILITY</b></sub></p>
<picture><source media="(prefers-color-scheme: light)" srcset="./assets/stack-testing-light.svg" /><img src="./assets/stack-testing.svg" height="40" alt="Vitest, Jest, Postman, Prometheus, Grafana" /></picture>

<br />

<h3><picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: light)" srcset="./assets/cortex-section-writing-mobile-light.svg" />
  <source media="(max-width: 600px)" srcset="./assets/cortex-section-writing-mobile.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/cortex-section-writing-light.svg" />
  <img src="./assets/cortex-section-writing.svg" width="100%" alt="04 / Field notes. Writing from the build." />
</picture></h3>

<p><a href="https://medium.com/@jainujjwal1609/why-postgresql-ignored-my-gist-index-until-i-rewrote-the-overlap-query-feb971225225"><picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: light)" srcset="./assets/cortex-writing-postgres-mobile-light.svg" />
  <source media="(max-width: 600px)" srcset="./assets/cortex-writing-postgres-mobile.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/cortex-writing-postgres-light.svg" />
  <img src="./assets/cortex-writing-postgres.svg" width="100%" alt="Read: Why PostgreSQL Ignored My GiST Index Until I Rewrote the Overlap Query. Databases, October 2026." />
</picture></a></p>

<sub>200,000 bookings, a full scan, and the query shape that made the index useful.</sub>

<p><a href="https://medium.com/@jainujjwal1609/your-tabs-are-none-of-my-servers-business-building-vaulttabs-and-the-engineering-tradeoffs-behind-417565293e15"><picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: light)" srcset="./assets/cortex-writing-privacy-mobile-light.svg" />
  <source media="(max-width: 600px)" srcset="./assets/cortex-writing-privacy-mobile.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/cortex-writing-privacy-light.svg" />
  <img src="./assets/cortex-writing-privacy.svg" width="100%" alt="Read: Your Tabs Are None of My Server's Business. Security, February 2026." />
</picture></a></p>

<sub>Client-side encryption, browser-extension constraints, and the tradeoffs behind tab sync.</sub>

<p><a href="https://medium.com/@jainujjwal1609/the-idea-fit-in-20-lines-making-it-correct-took-over-200-982e44dff61b"><picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: light)" srcset="./assets/cortex-writing-correctness-mobile-light.svg" />
  <source media="(max-width: 600px)" srcset="./assets/cortex-writing-correctness-mobile.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/cortex-writing-correctness-light.svg" />
  <img src="./assets/cortex-writing-correctness.svg" width="100%" alt="Read: The Idea Fit in 20 Lines. Making It Correct Took Over 200. Engineering, February 2026." />
</picture></a></p>

<sub>What happens when a small algorithm meets the rest of the system.</sub>

<sub>[All writing on Medium →](https://medium.com/@jainujjwal1609) · [Engineering decisions →](https://www.ujjwaljain16.me/decisions)</sub>

<br />

<a href="mailto:jainujjwal1609@gmail.com">
  <picture>
    <source media="(max-width: 600px) and (prefers-color-scheme: light)" srcset="./assets/cortex-footer-mobile-light.svg" />
    <source media="(max-width: 600px)" srcset="./assets/cortex-footer-mobile.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/cortex-footer-light.svg" />
    <img src="./assets/cortex-footer.svg" width="100%" alt="Open to SDE internships. Let's build something that holds up. Email jainujjwal1609@gmail.com." />
  </picture>
</a>
