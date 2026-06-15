const projects = [
  {
    id: "data-catalog",
    title: "Data Catalog Platform",
    scope:
      "Sole frontend engineer. No designer initially — worked directly with the CEO to define requirements. When a designer joined, collaborated to implement the design system.",
    summary:
      "A platform that maps all data sources in an organization with interactive graph visualization for search, exploration, and lineage tracing.",
    owned: [
      "Full frontend from scratch — requirements to production, no designer or mockups at the start",
      "Led migration from a paid graph library to Cytoscape.js, eliminating $20K/year in licensing",
      "Designed and iterated the GraphQL schema using the Neo4j GraphQL library as requirements evolved",
      "Set team engineering standards: component library, Storybook, form validation, theming, testing, and PR process",
      "Mentored interns through code reviews, paired sessions, and their first production contributions",
    ],
    decisions: [
      "Neo4j over SQL — graph traversals are orders of magnitude faster for data lineage queries",
      "Cytoscape.js over ReGraph — same functionality, no $20K/year licensing cost, active community",
      "React Context over Redux — less boilerplate on a product that might pivot; easy to replace",
    ],
    stack: ["React", "TypeScript", "GraphQL", "Apollo", "Neo4j", "Cytoscape.js", "Node.js", "Material-UI"],
    storiesCount: 17,
  },
  {
    id: "dpr",
    title: "Data Product Registry",
    scope:
      "Full-stack ownership across API, frontend, auth, CI/CD, and cloud infrastructure. 44 releases shipped. Published as open source.",
    summary:
      "A multi-tenant SaaS application for managing the Data Product Lifecycle across enterprise data teams, with secure authentication, role-based access control, and automated user onboarding.",
    owned: [
      "Full-stack SaaS — 50+ reusable components across 20+ routes",
      "Designed multi-tenant auth: Auth0 OIDC → email invitations via AWS SES → JWT sessions → RBAC via GraphQL directives",
      "Atomic transactions across Auth0 and Neo4j with try-catch rollback to prevent orphaned records",
      "Shared component library used in 70% of new feature development",
      "User interviews and discovery calls that shaped the product roadmap and ideal customer profile",
      "Architecture and roadmap decisions directly with the CEO and CTO",
    ],
    decisions: [
      "Remix over Next.js — server-side session management keeps auth logic server-side, simpler route protection",
      "Multi-tenant org isolation — discovery calls revealed enterprise customers need admin-controlled access, not just individual accounts",
      "Auth built extensible from the start — designed for future Active Directory integration for bulk onboarding",
    ],
    stack: ["React", "Remix", "TypeScript", "GraphQL", "Apollo", "Neo4j", "Auth0", "AWS SES", "Tailwind CSS"],
    storiesCount: 19,
  },
  {
    id: "cicd",
    title: "CI/CD & Cloud Infrastructure",
    scope:
      "Built the pipeline from scratch. Went from manual deployments to shipping daily across three cloud providers.",
    summary:
      "Containerization and deployment infrastructure for the Polyseam platform — Docker, GitHub Actions, Helm charts, and multi-cloud Kubernetes deployments.",
    owned: [
      "Dockerfiles for containerizing frontend and backend services",
      "GitHub Actions: build image → push to GitHub Container Registry → release Helm chart version, on every merge",
      "Helm charts with per-environment values files for test and production",
      "Multi-cloud deployment across AWS, Azure, and GCP",
      "Found and fixed critical bugs in the internal CLI tool during cross-cloud testing",
    ],
    decisions: [
      "GitHub Actions over Jenkins/CircleCI — native container registry, zero extra tooling, already on GitHub",
      "Separate Helm values files per environment — declarative, auditable, reviewable in PRs",
    ],
    stack: ["Docker", "Kubernetes", "Helm", "GitHub Actions", "AWS", "Azure", "GCP"],
    storiesCount: 9,
  },
  {
    id: "inspection",
    title: "Inspection Application",
    scope:
      "Full-stack developer on a live production application used daily by a municipal public works team.",
    summary:
      "A production application for field inspections with interactive mapping, multi-step forms, and full-stack architecture deployed on Microsoft Server.",
    owned: [
      "React frontend with complex state management via hooks and Context API for multi-step inspection workflows",
      "SQL database backend with GIS map service layer for spatial data",
      "REST API endpoints with full CRUD operations",
      "Interactive map interface for location-based inspection data capture",
    ],
    decisions: [],
    stack: ["React", "SQL", "GIS", "REST APIs", "Microsoft Server"],
    storiesCount: 0,
  },
  {
    id: "integrations",
    title: "Enterprise Integration Services",
    scope:
      "Sole developer on integrations connecting the municipal ERP with multiple operational systems across departments.",
    summary:
      "Integration services connecting the ERP with CRM, Parking Enforcement, and other systems — automating data flows that were previously reconciled manually.",
    owned: [
      "API-based extraction and transformation pipelines between ERP and downstream systems",
      "Authentication handling, error management, and retry logic with exponential backoff",
      "Idempotent write operations to prevent duplicate records on retry",
    ],
    decisions: [],
    stack: ["REST APIs", "SQL", "Microsoft Server", "Power Automate"],
    storiesCount: 0,
  },
];

const techStack: Record<string, string[]> = {
  Frontend: ["React", "Remix", "Next.js", "TypeScript", "Tailwind CSS", "SASS", "Material-UI", "HTML5"],
  Backend: ["Node.js", "Express", "GraphQL", "Apollo Server", "REST APIs", ".NET Core"],
  Databases: ["Neo4j (Graph)", "MongoDB", "SQL Server", "PostgreSQL"],
  Cloud: ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "Helm", "Terraform"],
  "CI/CD": ["GitHub Actions", "Container Registries"],
  Auth: ["JWT", "OAuth2/OIDC", "Auth0", "RBAC", "Session Management"],
  Testing: ["Jest", "React Testing Library", "TDD/BDD"],
  Visualization: ["Cytoscape.js", "Power BI", "Canvas APIs"],
};

const workPrinciples = [
  {
    title: "Full ownership, not just tickets",
    body: "I've taken two products from zero to production — architecture decisions, team standards, and customer conversations included. At Polyseam I was the frontend lead, backend contributor, infra builder, and sometimes the one doing the user interview.",
  },
  {
    title: "Ship to learn",
    body: "At a pre-revenue startup, the goal is getting the product in front of users fast enough to learn something real. I make pragmatic choices that move fast — and keep them easy to revisit once real feedback exists.",
  },
  {
    title: "Decisions I can explain",
    body: "I can tell you why I chose Neo4j over Postgres, Remix over Next.js, or Context over Redux — not because I followed a trend, but because each was the right tradeoff for the specific constraints at the time.",
  },
  {
    title: "Multiply the team",
    body: "I've mentored 10+ engineers, set PR standards, testing patterns, and component libraries that reduced bugs and accelerated feature development. I'm not just productive — I make the people around me more productive.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-zinc-900">
      {/* Nav */}
      <header className="sticky top-0 z-10 bg-white/90 backdrop-blur-sm border-b border-zinc-100">
        <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between">
          <span className="font-medium text-sm tracking-tight">Harshil Patel</span>
          <nav className="flex gap-6 text-sm text-zinc-500">
            <a href="#projects" className="hover:text-zinc-900 transition-colors">Projects</a>
            <a href="#work" className="hover:text-zinc-900 transition-colors">How I Work</a>
            <a href="#contact" className="hover:text-zinc-900 transition-colors">Contact</a>
          </nav>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6">
        {/* Hero */}
        <section className="pt-20 pb-16">
          <p className="text-xs font-mono text-zinc-400 uppercase tracking-widest mb-4">
            Full-Stack Product Engineer · Toronto, ON
          </p>
          <h1 className="text-4xl font-bold tracking-tight mb-6">Harshil Patel</h1>
          <p className="text-lg text-zinc-600 leading-relaxed max-w-2xl mb-8">
            I take products from idea to production and stay with them through real-world deployment.
            At Polyseam I built two data platforms from zero, led a $20K/year library migration,
            designed a multi-tenant auth system, and shipped 44 open-source releases across AWS, GCP,
            and Azure. I work across the full stack — including the user research, architecture
            decisions, and engineering standards most developers don&apos;t touch.
          </p>
          <div className="flex gap-3 flex-wrap">
            {[
              { label: "LinkedIn", href: "https://linkedin.com/in/techhp" },
              { label: "GitHub", href: "https://github.com/harshil4076" },
              { label: "Email", href: "mailto:harshil4076@gmail.com" },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="text-sm px-4 py-1.5 border border-zinc-200 rounded-full hover:border-zinc-400 hover:text-zinc-900 transition-colors text-zinc-500"
              >
                {label}
              </a>
            ))}
          </div>
        </section>

        <hr className="border-zinc-100" />

        {/* Projects */}
        <section id="projects" className="py-16">
          <h2 className="text-xs font-mono text-zinc-400 uppercase tracking-widest mb-12">Projects</h2>
          <div>
            {projects.map((project, i) => (
              <article key={project.id}>
                <div className="flex items-baseline justify-between gap-4 mb-2">
                  <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
                  <span className="text-xs font-mono text-zinc-300 shrink-0">0{i + 1}</span>
                </div>
                <p className="text-xs text-zinc-400 italic mb-4 leading-relaxed">{project.scope}</p>
                <p className="text-sm text-zinc-600 leading-relaxed mb-6">{project.summary}</p>

                <div className="space-y-5">
                  <div>
                    <p className="text-xs font-mono text-zinc-400 uppercase tracking-widest mb-2.5">
                      What I owned
                    </p>
                    <ul className="space-y-1.5">
                      {project.owned.map((item, j) => (
                        <li key={j} className="flex gap-3 text-sm text-zinc-600">
                          <span className="text-zinc-300 shrink-0 mt-0.5">—</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {project.decisions.length > 0 && (
                    <div>
                      <p className="text-xs font-mono text-zinc-400 uppercase tracking-widest mb-2.5">
                        Key decisions
                      </p>
                      <ul className="space-y-1.5">
                        {project.decisions.map((item, j) => (
                          <li key={j} className="flex gap-3 text-sm text-zinc-600">
                            <span className="text-zinc-300 shrink-0 mt-0.5">—</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5 mt-5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2.5 py-0.5 bg-zinc-50 border border-zinc-200 rounded text-zinc-500 font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.storiesCount > 0 && (
                  <p className="mt-4 text-xs text-zinc-400 font-mono">
                    {project.storiesCount} documented stories ·{" "}
                    <a
                      href="https://github.com/harshil4076/Portfolio"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2 hover:text-zinc-600 transition-colors"
                    >
                      view in repo
                    </a>
                  </p>
                )}

                {i < projects.length - 1 && <hr className="border-zinc-100 my-12" />}
              </article>
            ))}
          </div>
        </section>

        <hr className="border-zinc-100" />

        {/* Technical Stack */}
        <section className="py-16">
          <h2 className="text-xs font-mono text-zinc-400 uppercase tracking-widest mb-8">
            Technical Stack
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-6">
            {Object.entries(techStack).map(([category, items]) => (
              <div key={category}>
                <p className="text-xs font-mono text-zinc-400 mb-1.5">{category}</p>
                <p className="text-sm text-zinc-600 leading-relaxed">{items.join(" · ")}</p>
              </div>
            ))}
          </div>
        </section>

        <hr className="border-zinc-100" />

        {/* How I Work */}
        <section id="work" className="py-16">
          <h2 className="text-xs font-mono text-zinc-400 uppercase tracking-widest mb-8">
            How I Work
          </h2>
          <div className="space-y-8">
            {workPrinciples.map((principle) => (
              <div key={principle.title}>
                <h3 className="text-sm font-semibold mb-1.5">{principle.title}</h3>
                <p className="text-sm text-zinc-600 leading-relaxed">{principle.body}</p>
              </div>
            ))}
          </div>
        </section>

        <hr className="border-zinc-100" />

        {/* Contact */}
        <section id="contact" className="py-16">
          <h2 className="text-xs font-mono text-zinc-400 uppercase tracking-widest mb-6">Contact</h2>
          <div className="space-y-2 text-sm text-zinc-600">
            <p>
              <a
                href="mailto:harshil4076@gmail.com"
                className="hover:text-zinc-900 transition-colors underline underline-offset-2 decoration-zinc-300"
              >
                harshil4076@gmail.com
              </a>
            </p>
            <p>
              <a
                href="https://linkedin.com/in/techhp"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-zinc-900 transition-colors underline underline-offset-2 decoration-zinc-300"
              >
                linkedin.com/in/techhp
              </a>
            </p>
            <p>
              <a
                href="https://github.com/harshil4076"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-zinc-900 transition-colors underline underline-offset-2 decoration-zinc-300"
              >
                github.com/harshil4076
              </a>
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-100">
        <div className="max-w-3xl mx-auto px-6 py-8">
          <p className="text-xs font-mono text-zinc-400">Harshil Patel · Toronto, ON</p>
        </div>
      </footer>
    </div>
  );
}
