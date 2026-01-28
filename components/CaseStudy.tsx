"use client";

import { useState, useEffect, useRef, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Highlight, themes } from "prism-react-renderer";
import DecodeText from "./DecodeText";
import AnimateOnScroll from "./AnimateOnScroll";
import TypewriterCode from "./TypewriterCode";

// Mermaid is loaded dynamically to avoid SSR issues
let mermaidInstance: typeof import("mermaid").default | null = null;
let mermaidInitialized = false;

async function getMermaid() {
  if (!mermaidInstance) {
    const mermaid = (await import("mermaid")).default;
    mermaidInstance = mermaid;
  }
  if (!mermaidInitialized) {
    mermaidInstance.initialize({
      startOnLoad: false,
      theme: "dark",
      themeVariables: {
        primaryColor: "#00d4ff",
        primaryTextColor: "#ffffff",
        primaryBorderColor: "#00d4ff",
        lineColor: "#00d4ff",
        secondaryColor: "#0a1628",
        tertiaryColor: "#0d1e36",
        background: "#0a1628",
        mainBkg: "#0d1e36",
        nodeBorder: "#00d4ff",
        clusterBkg: "#0d1e36",
        titleColor: "#00d4ff",
        edgeLabelBackground: "#0a1628",
      },
    });
    mermaidInitialized = true;
  }
  return mermaidInstance;
}

interface CaseStudySectionProps {
  title: string;
  icon: ReactNode;
  children: ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  delay?: number;
}

function CaseStudySection({
  title,
  icon,
  children,
  isOpen,
  onToggle,
  delay = 0,
}: CaseStudySectionProps) {
  return (
    <AnimateOnScroll variant="fadeUp" delay={delay} className="w-full">
      <div className="border border-electric-cyan/20 rounded-lg overflow-hidden backdrop-blur-sm bg-space-blue-50/50">
        <button
          onClick={onToggle}
          className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-electric-cyan/5 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="text-electric-cyan">{icon}</span>
            <span className="font-mono text-lg text-white">{title}</span>
          </div>
          <motion.svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="text-electric-cyan"
          >
            <path
              d="M5 7.5L10 12.5L15 7.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
        </button>
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <div className="px-6 py-4 border-t border-electric-cyan/10">
                {children}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AnimateOnScroll>
  );
}

interface CodeBlockProps {
  code: string;
  language: string;
  filename?: string;
}

export function CodeBlock({ code, language, filename }: CodeBlockProps) {
  return (
    <div className="rounded-lg overflow-hidden border border-electric-cyan/20">
      {filename && (
        <div className="px-3 md:px-4 py-2 bg-space-blue-200 border-b border-electric-cyan/20 font-mono text-xs md:text-sm text-electric-cyan/70 truncate">
          {filename}
        </div>
      )}
      <Highlight theme={themes.nightOwl} code={code.trim()} language={language}>
        {({ className, style, tokens, getLineProps, getTokenProps }) => (
          <pre
            className={`${className} p-3 md:p-4 overflow-x-auto text-xs md:text-sm`}
            style={{ ...style, backgroundColor: "#0d1e36", margin: 0 }}
          >
            {tokens.map((line, i) => (
              <div key={i} {...getLineProps({ line })}>
                <span className="select-none text-gray-500 pr-4 w-8 inline-block text-right">
                  {i + 1}
                </span>
                {line.map((token, key) => (
                  <span key={key} {...getTokenProps({ token })} />
                ))}
              </div>
            ))}
          </pre>
        )}
      </Highlight>
    </div>
  );
}

interface MermaidDiagramProps {
  chart: string;
  id: string;
}

export function MermaidDiagram({ chart, id }: MermaidDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const renderIdRef = useRef(0);

  useEffect(() => {
    const renderChart = async () => {
      if (typeof window === "undefined") return;

      // Generate unique ID for each render to avoid conflicts
      renderIdRef.current += 1;
      const uniqueId = `mermaid-${id}-${renderIdRef.current}-${Date.now()}`;

      setIsLoading(true);
      try {
        const mermaid = await getMermaid();
        const result = await mermaid.render(uniqueId, chart);
        setSvg(result.svg);
        setError(null);
      } catch (err) {
        console.error("Mermaid rendering error:", err);
        setError("Failed to render diagram");
      } finally {
        setIsLoading(false);
      }
    };

    renderChart();
  }, [chart, id]);

  if (error) {
    return (
      <div className="p-4 border border-coral/30 rounded-lg bg-coral/10 text-coral font-mono text-sm">
        {error}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="flex justify-center p-4 bg-space-blue-200 rounded-lg overflow-x-auto min-h-[100px]"
    >
      {isLoading ? (
        <div className="flex items-center justify-center text-electric-cyan/50 font-mono text-sm">
          Loading diagram...
        </div>
      ) : (
        <div dangerouslySetInnerHTML={{ __html: svg }} />
      )}
    </div>
  );
}

// Icons for sections
const ProblemIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 8v4M12 16h.01" />
  </svg>
);

const ArchitectureIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
    <path d="M10 6.5h4M10 17.5h4M6.5 10v4M17.5 10v4" />
  </svg>
);

const SolutionIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
    <circle cx="12" cy="12" r="4" />
  </svg>
);

interface CaseStudyProps {
  title: string;
  subtitle?: string;
  problem: ReactNode;
  architecture: {
    description?: ReactNode;
    diagram?: string;
    diagramId?: string;
  };
  solution: {
    description?: ReactNode;
    codeBlocks?: Array<{
      code: string;
      language: string;
      filename?: string;
    }>;
  };
  /** Initial state for sections - all open, all closed, or specific */
  initialOpenSections?: ("problem" | "architecture" | "solution")[];
  /** Use typewriter effect for code blocks (default: true) */
  useTypewriter?: boolean;
}

export default function CaseStudy({
  title,
  subtitle,
  problem,
  architecture,
  solution,
  initialOpenSections = ["problem", "architecture", "solution"],
  useTypewriter = true,
}: CaseStudyProps) {
  const [openSections, setOpenSections] = useState<Set<string>>(
    new Set(initialOpenSections)
  );

  const toggleSection = (section: string) => {
    setOpenSections((prev) => {
      const next = new Set(prev);
      if (next.has(section)) {
        next.delete(section);
      } else {
        next.add(section);
      }
      return next;
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Title */}
      <AnimateOnScroll variant="fadeUp" className="text-center mb-8">
        <h3 className="text-2xl md:text-3xl font-mono font-bold text-white mb-2">
          <DecodeText text={title} triggerOnView delay={200} />
        </h3>
        {subtitle && (
          <p className="text-gray-400 font-sans">{subtitle}</p>
        )}
      </AnimateOnScroll>

      {/* Problem Section */}
      <CaseStudySection
        title="Problem"
        icon={<ProblemIcon />}
        isOpen={openSections.has("problem")}
        onToggle={() => toggleSection("problem")}
        delay={0.1}
      >
        <div className="text-gray-300 font-sans leading-relaxed">
          {problem}
        </div>
      </CaseStudySection>

      {/* Architecture Section */}
      <CaseStudySection
        title="Architecture"
        icon={<ArchitectureIcon />}
        isOpen={openSections.has("architecture")}
        onToggle={() => toggleSection("architecture")}
        delay={0.2}
      >
        <div className="space-y-4">
          {architecture.description && (
            <div className="text-gray-300 font-sans leading-relaxed">
              {architecture.description}
            </div>
          )}
          {architecture.diagram && architecture.diagramId && (
            <MermaidDiagram
              chart={architecture.diagram}
              id={architecture.diagramId}
            />
          )}
        </div>
      </CaseStudySection>

      {/* Solution Section */}
      <CaseStudySection
        title="Solution"
        icon={<SolutionIcon />}
        isOpen={openSections.has("solution")}
        onToggle={() => toggleSection("solution")}
        delay={0.3}
      >
        <div className="space-y-4">
          {solution.description && (
            <div className="text-gray-300 font-sans leading-relaxed mb-4">
              {solution.description}
            </div>
          )}
          {solution.codeBlocks?.map((block, index) =>
            useTypewriter ? (
              <TypewriterCode
                key={index}
                code={block.code}
                language={block.language}
                filename={block.filename}
                speed={60}
                startDelay={500}
              />
            ) : (
              <CodeBlock
                key={index}
                code={block.code}
                language={block.language}
                filename={block.filename}
              />
            )
          )}
        </div>
      </CaseStudySection>
    </div>
  );
}
