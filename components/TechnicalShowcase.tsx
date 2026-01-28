"use client";

import CaseStudy from "./CaseStudy";
import TypewriterCode from "./TypewriterCode";
import DecodeText from "./DecodeText";
import AnimateOnScroll from "./AnimateOnScroll";

// Case Study 1: Zimbra Email Integration
const zimbraArchitectureDiagram = `flowchart TB
    subgraph Client["Email Client"]
        U[User]
    end

    subgraph Zimbra["Zimbra Server"]
        MTA[Postfix MTA]
        CF[Content Filter]
    end

    subgraph Agent["AI Policy Agent"]
        API[FastAPI Server]
        LG[LangGraph Workflow]
        DB[(Policy DB)]
    end

    U -->|Send Email| MTA
    MTA -->|Forward| CF
    CF -->|Intercept| API
    API -->|Process| LG
    LG <-->|Query| DB
    LG -->|Decision| API
    API -->|Allow/Block| CF
    CF -->|Deliver| MTA`;

const zimbraCode = `from fastapi import FastAPI
from langgraph.graph import StateGraph

app = FastAPI()

class PolicyState(TypedDict):
    sender: str
    recipient: str
    subject: str
    decision: str | None

def check_sender_policy(state: PolicyState):
    """Verify sender against domain policies."""
    sender = state["sender"]
    # Query policy database
    policy = db.get_sender_policy(sender)
    if policy.blocked:
        return {"decision": "REJECT"}
    return state

def analyze_content(state: PolicyState):
    """AI-powered content analysis."""
    # LLM analyzes email for compliance
    analysis = llm.analyze(state["subject"])
    if analysis.risk_score > 0.8:
        return {"decision": "QUARANTINE"}
    return {"decision": "ACCEPT"}

# Build LangGraph workflow
workflow = StateGraph(PolicyState)
workflow.add_node("check_sender", check_sender_policy)
workflow.add_node("analyze", analyze_content)
workflow.add_edge("check_sender", "analyze")

@app.post("/filter")
async def filter_email(email: EmailRequest):
    result = await workflow.invoke(email.dict())
    return {"action": result["decision"]}`;

// Case Study 2: Workflow Automation
const workflowArchitectureDiagram = `flowchart LR
    subgraph Trigger["Triggers"]
        WH[Webhook]
        SC[Schedule]
        EV[Event]
    end

    subgraph Orchestrator["LangGraph Orchestrator"]
        R[Router Agent]
        P[Planner Agent]
        E[Executor Agent]
    end

    subgraph Actions["Actions"]
        API1[CRM API]
        API2[Email API]
        API3[Database]
        API4[Slack API]
    end

    Trigger --> R
    R --> P
    P --> E
    E --> Actions`;

const workflowCode = `from langgraph.graph import StateGraph, END
from typing import Literal

class WorkflowState(TypedDict):
    task: str
    plan: list[str]
    results: list[dict]
    status: Literal["planning", "executing", "complete"]

async def router_agent(state: WorkflowState):
    """Route incoming tasks to appropriate workflow."""
    task = state["task"]
    intent = await llm.classify_intent(task)
    return {"intent": intent, "status": "planning"}

async def planner_agent(state: WorkflowState):
    """Create execution plan for the task."""
    plan = await llm.create_plan(state["task"])
    return {"plan": plan, "status": "executing"}

async def executor_agent(state: WorkflowState):
    """Execute each step in the plan."""
    results = []
    for step in state["plan"]:
        result = await tools.execute(step)
        results.append(result)
    return {"results": results, "status": "complete"}

# Build multi-agent workflow
graph = StateGraph(WorkflowState)
graph.add_node("router", router_agent)
graph.add_node("planner", planner_agent)
graph.add_node("executor", executor_agent)

graph.add_edge("router", "planner")
graph.add_edge("planner", "executor")
graph.add_edge("executor", END)`;

export default function TechnicalShowcase() {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Section Header */}
      <AnimateOnScroll variant="fadeUp" className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-mono font-bold text-electric-cyan mb-4">
          <DecodeText text="Technical Showcase" triggerOnView delay={100} />
        </h2>
        <p className="text-gray-300 font-sans max-w-2xl mx-auto">
          See how we&apos;ve deployed AI agents in real-world scenarios.
          Each case study demonstrates our FastAPI + LangGraph architecture in action.
        </p>
      </AnimateOnScroll>

      {/* Case Studies */}
      <div className="space-y-20">
        {/* Case Study 1: Zimbra Email Integration */}
        <CaseStudy
          title="Intelligent Email Policy Agent"
          subtitle="Zimbra + FastAPI + LangGraph Integration"
          problem={
            <div className="space-y-4">
              <p>
                A mid-size enterprise running Zimbra mail server needed intelligent
                email filtering that went beyond simple spam detection. They required:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-400">
                <li>Domain-specific policy enforcement for different departments</li>
                <li>AI-powered content analysis for compliance requirements</li>
                <li>Real-time decision making with sub-100ms latency</li>
                <li>Audit trail for all filtering decisions</li>
              </ul>
              <p>
                Traditional rule-based filters couldn&apos;t adapt to new threats or
                understand context, leading to false positives and security gaps.
              </p>
            </div>
          }
          architecture={{
            description: (
              <p>
                We integrated a FastAPI-based policy server with Zimbra&apos;s Postfix MTA
                using the content_filter mechanism. The LangGraph workflow orchestrates
                multi-step policy evaluation with state persistence.
              </p>
            ),
            diagram: zimbraArchitectureDiagram,
            diagramId: "zimbra-arch",
          }}
          solution={{
            description: (
              <div className="space-y-4">
                <p>
                  Our solution uses LangGraph to create a stateful workflow that
                  processes each email through multiple policy checks. The graph-based
                  architecture allows for complex conditional logic and easy extension.
                </p>
                <p className="text-electric-cyan/80 text-sm font-mono">
                  Watch the code type itself as you scroll:
                </p>
              </div>
            ),
            codeBlocks: [
              {
                code: zimbraCode,
                language: "python",
                filename: "policy_agent.py",
              },
            ],
          }}
        />

        {/* Case Study 2: Workflow Automation */}
        <CaseStudy
          title="Multi-Agent Workflow Orchestrator"
          subtitle="Autonomous Task Execution System"
          problem={
            <div className="space-y-4">
              <p>
                A SaaS company needed to automate complex customer onboarding workflows
                that involved multiple systems and required intelligent decision-making:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-400">
                <li>Coordinate actions across CRM, email, and internal databases</li>
                <li>Handle exceptions and edge cases intelligently</li>
                <li>Adapt workflows based on customer responses</li>
                <li>Provide visibility into workflow progress</li>
              </ul>
              <p>
                Traditional workflow tools lacked the flexibility to handle
                unstructured inputs and make context-aware decisions.
              </p>
            </div>
          }
          architecture={{
            description: (
              <p>
                We built a multi-agent system where specialized agents handle routing,
                planning, and execution. LangGraph manages state transitions and
                enables complex branching logic based on real-time conditions.
              </p>
            ),
            diagram: workflowArchitectureDiagram,
            diagramId: "workflow-arch",
          }}
          solution={{
            description: (
              <div className="space-y-4">
                <p>
                  The orchestrator uses a three-agent pipeline: Router classifies
                  incoming tasks, Planner creates an execution strategy, and Executor
                  carries out each step with error handling and retry logic.
                </p>
                <p className="text-electric-cyan/80 text-sm font-mono">
                  Watch the implementation materialize:
                </p>
              </div>
            ),
            codeBlocks: [
              {
                code: workflowCode,
                language: "python",
                filename: "workflow_orchestrator.py",
              },
            ],
          }}
        />
      </div>

      {/* Bottom CTA */}
      <AnimateOnScroll variant="fadeUp" delay={0.2} className="text-center mt-20">
        <p className="text-gray-400 font-sans mb-6">
          Interested in building something similar for your organization?
        </p>
        <a
          href="#contact"
          className="inline-block px-8 py-4 bg-electric-cyan/10 border border-electric-cyan text-electric-cyan font-mono font-semibold rounded-lg hover:bg-electric-cyan/20 transition-all duration-200"
        >
          Let&apos;s Discuss Your Project
        </a>
      </AnimateOnScroll>
    </div>
  );
}
