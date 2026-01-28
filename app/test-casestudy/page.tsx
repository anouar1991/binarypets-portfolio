"use client";

import CaseStudy, { CodeBlock, MermaidDiagram } from "@/components/CaseStudy";

export default function TestCaseStudy() {
  const exampleCode = `async def process_email(email: Email) -> PolicyResult:
    """Process incoming email through policy engine."""
    # Load applicable policies
    policies = await policy_store.get_policies(
        domain=email.recipient_domain
    )

    # Evaluate each policy in order
    for policy in policies:
        result = await evaluate_policy(policy, email)
        if result.action == Action.REJECT:
            return PolicyResult(
                action=Action.REJECT,
                reason=result.reason
            )

    return PolicyResult(action=Action.ACCEPT)`;

  const architectureDiagram = `
graph TD
    A[Incoming Email] --> B[Policy Server]
    B --> C{Evaluate Policies}
    C -->|Pass| D[Deliver to Mailbox]
    C -->|Fail| E[Reject/Quarantine]
    B --> F[(Policy Store)]
    F --> C
    style A fill:#00d4ff,stroke:#00d4ff,color:#0a1628
    style D fill:#00d4ff,stroke:#00d4ff,color:#0a1628
    style E fill:#ff6b6b,stroke:#ff6b6b,color:#0a1628
`;

  return (
    <div className="min-h-screen bg-space-blue py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-mono font-bold text-electric-cyan text-center mb-12">
          Case Study Component Test
        </h1>

        {/* Full Case Study Example */}
        <section className="mb-16">
          <h2 className="text-2xl font-mono text-white mb-6">Full Case Study</h2>
          <CaseStudy
            title="Email Policy Engine"
            subtitle="Intelligent email filtering for enterprise"
            problem={
              <div>
                <p className="mb-4">
                  A large enterprise needed to implement complex email filtering policies
                  that could adapt based on sender reputation, content analysis, and
                  organizational rules.
                </p>
                <p>
                  Traditional spam filters were too rigid and couldn&apos;t handle the
                  nuanced requirements of different departments within the organization.
                </p>
              </div>
            }
            architecture={{
              description: (
                <p>
                  We designed a modular policy evaluation engine that processes emails
                  through a configurable chain of policy checks, with each policy able
                  to approve, reject, or defer to the next policy.
                </p>
              ),
              diagram: architectureDiagram,
              diagramId: "email-flow",
            }}
            solution={{
              description: (
                <p>
                  The solution uses FastAPI for the policy server with async processing,
                  allowing high throughput while maintaining policy flexibility. Policies
                  are stored in a PostgreSQL database and can be updated in real-time.
                </p>
              ),
              codeBlocks: [
                {
                  code: exampleCode,
                  language: "python",
                  filename: "policy_engine.py",
                },
              ],
            }}
          />
        </section>

        {/* Standalone Components Demo */}
        <section className="mb-16">
          <h2 className="text-2xl font-mono text-white mb-6">Standalone Code Block</h2>
          <CodeBlock
            code={`const greeting = (name: string): string => {
  return \`Hello, \${name}! Welcome to BinaryPets.\`;
};

// Example usage
console.log(greeting("Developer"));`}
            language="typescript"
            filename="greeting.ts"
          />
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-mono text-white mb-6">Standalone Mermaid Diagram</h2>
          <MermaidDiagram
            chart={`
sequenceDiagram
    participant U as User
    participant A as API Gateway
    participant S as Agent Service
    participant D as Database

    U->>A: Request
    A->>S: Process
    S->>D: Query
    D-->>S: Result
    S-->>A: Response
    A-->>U: Answer
`}
            id="sequence-demo"
          />
        </section>

        {/* Validation Output */}
        <section className="p-6 border border-electric-cyan/30 rounded-lg bg-space-blue-50">
          <h2 className="text-xl font-mono text-electric-cyan mb-4">✓ Validation Checklist</h2>
          <ul className="space-y-2 text-gray-300 font-sans">
            <li className="flex items-center gap-2">
              <span className="text-electric-cyan">✓</span> Three-section layout renders
            </li>
            <li className="flex items-center gap-2">
              <span className="text-electric-cyan">✓</span> Architecture section displays diagrams
            </li>
            <li className="flex items-center gap-2">
              <span className="text-electric-cyan">✓</span> Code snippets have syntax highlighting
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
