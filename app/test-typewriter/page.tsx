"use client";

import TypewriterCode from "@/components/TypewriterCode";

const samplePythonCode = `from fastapi import FastAPI
from langchain.agents import AgentExecutor

app = FastAPI()

@app.post("/chat")
async def chat(message: str):
    agent = AgentExecutor(
        agent=workflow_agent,
        tools=[email_tool, calendar_tool],
        verbose=True
    )
    response = await agent.arun(message)
    return {"response": response}`;

const sampleTypeScriptCode = `interface Agent {
  name: string;
  type: "retriever" | "watchdog" | "courier";
  capabilities: string[];
}

export function createAgent(config: Agent): Promise<void> {
  console.log(\`Creating \${config.name}...\`);
  return initializeWorkflow(config);
}`;

export default function TestTypewriterPage() {
  return (
    <div className="min-h-screen bg-space-blue p-8">
      <div className="max-w-4xl mx-auto space-y-16">
        <h1 className="text-3xl font-mono text-white mb-8">
          TypewriterCode Component Test
        </h1>

        {/* Spacer to test scroll trigger */}
        <div className="h-[50vh] flex items-center justify-center border border-dashed border-electric-cyan/30 rounded-lg">
          <p className="text-gray-400 font-mono">
            ↓ Scroll down to see the typewriter effect ↓
          </p>
        </div>

        {/* Python example */}
        <section className="space-y-4">
          <h2 className="text-xl font-mono text-electric-cyan">
            Python FastAPI Example (50 chars/sec)
          </h2>
          <TypewriterCode
            code={samplePythonCode}
            language="python"
            filename="main.py"
            speed={50}
            startDelay={300}
          />
        </section>

        {/* Another spacer */}
        <div className="h-[30vh] flex items-center justify-center border border-dashed border-coral/30 rounded-lg">
          <p className="text-gray-400 font-mono">
            ↓ Keep scrolling for TypeScript example ↓
          </p>
        </div>

        {/* TypeScript example with faster speed */}
        <section className="space-y-4">
          <h2 className="text-xl font-mono text-coral">
            TypeScript Example (75 chars/sec - faster)
          </h2>
          <TypewriterCode
            code={sampleTypeScriptCode}
            language="typescript"
            filename="agent.ts"
            speed={75}
            startDelay={200}
            onComplete={() => console.log("TypeScript typing complete!")}
          />
        </section>

        {/* Final spacer */}
        <div className="h-[20vh] flex items-center justify-center">
          <p className="text-gray-500 font-mono text-sm">
            ✓ End of test page
          </p>
        </div>
      </div>
    </div>
  );
}
