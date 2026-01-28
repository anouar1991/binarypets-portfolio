"use client";

import GlassCard from "./GlassCard";
import DecodeText from "./DecodeText";
import AnimateOnScroll, { StaggerContainer, StaggerItem } from "./AnimateOnScroll";

/**
 * Agent type definitions for the "Meet the Pack" section.
 * Each agent has a distinct personality and capability set.
 */
interface AgentType {
  id: string;
  name: string;
  icon: React.ReactNode;
  tagline: string;
  description: string;
  capabilities: string[];
  accentColor: "cyan" | "coral" | "white";
}

const agentTypes: AgentType[] = [
  {
    id: "retrievers",
    name: "Retrievers",
    icon: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        className="w-12 h-12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Magnifying glass with data fetch arrow */}
        <circle cx="20" cy="20" r="12" />
        <line x1="29" y1="29" x2="40" y2="40" />
        <path d="M20 14 v12 M14 20 h12" />
      </svg>
    ),
    tagline: "Data hunters with perfect recall",
    description:
      "RAG-powered agents that fetch, parse, and synthesize information from your knowledge bases. They never forget and always find what you need.",
    capabilities: [
      "Knowledge base integration",
      "Document summarization",
      "Semantic search",
      "Citation tracking",
    ],
    accentColor: "cyan",
  },
  {
    id: "watchdogs",
    name: "Watchdogs",
    icon: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        className="w-12 h-12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Eye with alert indicator */}
        <ellipse cx="24" cy="24" rx="16" ry="10" />
        <circle cx="24" cy="24" r="5" />
        <circle cx="24" cy="24" r="2" fill="currentColor" />
        <circle cx="38" cy="10" r="4" fill="currentColor" className="text-coral" />
      </svg>
    ),
    tagline: "Vigilant guardians that never sleep",
    description:
      "Monitoring agents that watch your systems 24/7. They detect anomalies, flag issues, and alert you before problems become crises.",
    capabilities: [
      "Real-time monitoring",
      "Anomaly detection",
      "Automated alerts",
      "Trend analysis",
    ],
    accentColor: "coral",
  },
  {
    id: "couriers",
    name: "Couriers",
    icon: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        className="w-12 h-12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Envelope with motion lines */}
        <rect x="6" y="12" width="36" height="24" rx="2" />
        <polyline points="6,14 24,26 42,14" />
        <line x1="0" y1="20" x2="4" y2="20" />
        <line x1="0" y1="24" x2="6" y2="24" />
        <line x1="0" y1="28" x2="4" y2="28" />
      </svg>
    ),
    tagline: "Swift messengers across systems",
    description:
      "Integration agents that move data between your tools seamlessly. They handle API orchestration, email processing, and workflow automation.",
    capabilities: [
      "API orchestration",
      "Email processing",
      "Webhook handling",
      "Data transformation",
    ],
    accentColor: "cyan",
  },
  {
    id: "architects",
    name: "Architects",
    icon: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        className="w-12 h-12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Blueprint/grid pattern with nodes */}
        <rect x="8" y="8" width="32" height="32" rx="2" />
        <line x1="8" y1="20" x2="40" y2="20" />
        <line x1="8" y1="32" x2="40" y2="32" />
        <line x1="20" y1="8" x2="20" y2="40" />
        <line x1="32" y1="8" x2="32" y2="40" />
        <circle cx="20" cy="20" r="3" fill="currentColor" />
        <circle cx="32" cy="32" r="3" fill="currentColor" />
      </svg>
    ),
    tagline: "Strategic planners that think ahead",
    description:
      "Multi-step reasoning agents that break down complex tasks into actionable plans. They coordinate other agents and optimize workflows.",
    capabilities: [
      "Task decomposition",
      "Multi-agent coordination",
      "Workflow optimization",
      "Decision trees",
    ],
    accentColor: "white",
  },
];

/**
 * AgentCards section component displaying the four BinaryPets agent types.
 * Uses GlassCard for 3D tilt effects, DecodeText for header animations,
 * and AnimateOnScroll for viewport-triggered animations.
 */
export default function AgentCards() {
  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Section Header with Decode Effect */}
      <AnimateOnScroll className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-mono font-bold text-electric-cyan mb-4">
          <DecodeText text="Meet the Pack" triggerOnView delay={200} />
        </h2>
        <p className="text-gray-300 font-sans text-lg max-w-2xl mx-auto">
          Our agents come in four species, each specialized for different tasks.
          Choose your companion wisely.
        </p>
      </AnimateOnScroll>

      {/* Agent Cards Grid with Staggered Animation */}
      <StaggerContainer
        staggerDelay={0.15}
        initialDelay={0.3}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
      >
        {agentTypes.map((agent) => (
          <StaggerItem key={agent.id}>
            <GlassCard className="p-6 h-full">
              <div className="flex flex-col h-full">
                {/* Icon and Name */}
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className={`${
                      agent.accentColor === "cyan"
                        ? "text-electric-cyan"
                        : agent.accentColor === "coral"
                          ? "text-coral"
                          : "text-white"
                    }`}
                  >
                    {agent.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-mono font-bold text-white">
                      <DecodeText
                        text={agent.name}
                        triggerOnView
                        delay={300}
                        characterDuration={40}
                        staggerDelay={25}
                      />
                    </h3>
                    <p
                      className={`text-sm font-sans italic ${
                        agent.accentColor === "cyan"
                          ? "text-electric-cyan/80"
                          : agent.accentColor === "coral"
                            ? "text-coral/80"
                            : "text-gray-400"
                      }`}
                    >
                      {agent.tagline}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-300 font-sans text-sm leading-relaxed mb-4 flex-grow">
                  {agent.description}
                </p>

                {/* Capabilities List */}
                <div className="mt-auto">
                  <div className="text-xs font-mono text-gray-500 mb-2 uppercase tracking-wider">
                    Capabilities
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {agent.capabilities.map((capability, index) => (
                      <li
                        key={index}
                        className={`text-xs font-mono px-2 py-1 rounded border ${
                          agent.accentColor === "cyan"
                            ? "border-electric-cyan/30 text-electric-cyan/80 bg-electric-cyan/5"
                            : agent.accentColor === "coral"
                              ? "border-coral/30 text-coral/80 bg-coral/5"
                              : "border-white/20 text-gray-400 bg-white/5"
                        }`}
                      >
                        {capability}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </GlassCard>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </div>
  );
}
