import { Message } from "@/components/ChatUI";

/**
 * Response patterns for the BinaryPets demo chatbot.
 * Each pattern has keywords to match and a response to return.
 */
interface ResponsePattern {
  keywords: string[];
  response: string;
  /** If true, all keywords must be present (AND), otherwise any keyword (OR) */
  matchAll?: boolean;
}

const RESPONSE_PATTERNS: ResponsePattern[] = [
  // Tech stack questions
  {
    keywords: ["tech", "stack", "technology", "built with"],
    response: `Our AI agents are built on a modern, production-ready stack:

**Backend:**
- FastAPI for high-performance async API endpoints
- LangGraph for stateful agent orchestration
- PostgreSQL for persistent storage
- Redis for caching and real-time features

**Frontend:**
- Next.js 14 with App Router
- TypeScript for type safety
- Tailwind CSS for styling
- Framer Motion for animations

This stack enables us to build agents that are both powerful and maintainable.`,
  },

  // Services questions
  {
    keywords: ["services", "offer", "do you do", "help with", "what can you"],
    response: `We offer four specialized AI agent types:

🐕 **Retrievers** - Data fetchers that search, aggregate, and deliver information from multiple sources

🐕‍🦺 **Watchdogs** - Monitoring agents that track systems, detect anomalies, and alert on important events

📬 **Couriers** - Communication agents that route messages, handle notifications, and manage workflows

🏗️ **Architects** - Design agents that plan, structure, and coordinate complex multi-step operations

Each agent type can be customized to your specific business needs. Would you like to know more about any of these?`,
  },

  // Email/Zimbra specific
  {
    keywords: ["email", "zimbra", "mail"],
    response: `Absolutely! Email integration is one of our specialties.

We've built agents that:
- Monitor email servers for policy compliance
- Automatically route and categorize incoming messages
- Integrate with Zimbra, Exchange, and standard IMAP/SMTP
- Handle email-triggered workflows

Our Zimbra case study shows how we reduced email processing time by 70% for a mid-size organization. Would you like more details about this implementation?`,
  },

  // Pricing questions
  {
    keywords: ["price", "cost", "pricing", "how much", "budget"],
    response: `Our pricing depends on the scope and complexity of your project.

We typically work on:
- **Fixed-price projects** for well-defined agent implementations
- **Retainer arrangements** for ongoing agent maintenance and improvements
- **Consulting engagements** for architecture design and team training

Every project starts with a free discovery call to understand your needs. Use the contact form below to schedule a conversation!`,
  },

  // Build/custom agent questions
  {
    keywords: ["build", "custom", "create", "my own", "for me", "specific"],
    response: `Yes! Custom agent development is our core offering.

Here's our typical process:
1. **Discovery** - We understand your workflow and pain points
2. **Design** - We architect the agent's behavior and integrations
3. **Build** - We develop and test the agent iteratively
4. **Deploy** - We launch with monitoring and support

We can integrate with your existing systems (databases, APIs, cloud services) and build agents that fit your specific use case. What problem are you looking to solve?`,
  },

  // Timeline questions
  {
    keywords: ["timeline", "long", "quickly", "deadline", "when"],
    response: `Project timelines vary based on complexity:

- **Simple agents** (single integration, basic logic): 2-4 weeks
- **Medium complexity** (multiple integrations, custom workflows): 4-8 weeks
- **Enterprise solutions** (complex orchestration, high availability): 8-12+ weeks

We work in agile sprints with regular demos, so you'll see progress throughout. Rush timelines are sometimes possible for critical business needs.`,
  },

  // Security questions
  {
    keywords: ["security", "secure", "data", "privacy", "safe"],
    response: `Security is built into everything we do:

🔒 **Data Protection**
- End-to-end encryption for sensitive data
- No data persistence without explicit consent
- Regular security audits

🛡️ **Infrastructure**
- SOC 2 Type II compliant hosting options
- Private cloud deployments available
- Role-based access controls

📋 **Compliance**
- GDPR-ready architectures
- HIPAA-compliant implementations available
- Custom compliance requirements supported

Your data stays yours. Want to discuss your specific security requirements?`,
  },

  // About/who questions
  {
    keywords: ["who", "about", "team", "company", "binarypets"],
    response: `BinaryPets is a boutique AI agency focused on building intelligent automation agents.

We're a small team of engineers who believe AI should be:
- **Practical** - Solving real business problems, not chasing hype
- **Reliable** - Production-ready with proper monitoring and failsafes
- **Approachable** - Complex technology doesn't mean complex interaction

Our name reflects our philosophy: we build digital companions that work alongside your team, not black boxes that replace them.`,
  },

  // LangGraph/LangChain specific
  {
    keywords: ["langgraph", "langchain", "orchestration", "workflow"],
    response: `Great question! We chose LangGraph for our agent orchestration because:

**Why LangGraph over vanilla LangChain:**
- Stateful workflows with proper checkpointing
- Human-in-the-loop patterns built in
- Cyclic graphs for complex decision trees
- Better debugging and observability

**Our typical architecture:**
\`\`\`
User → FastAPI → LangGraph Agent
                    ↓
              State Machine
            (plan → act → reflect)
                    ↓
            Tool Execution → Response
\`\`\`

This enables agents that can pause, ask for clarification, and resume—critical for real business workflows.`,
  },

  // Integration questions
  {
    keywords: ["integrate", "api", "connect", "work with"],
    response: `We integrate with virtually any system that has an API:

**Common Integrations:**
- CRM systems (Salesforce, HubSpot)
- Communication (Slack, Teams, Discord)
- Databases (PostgreSQL, MongoDB, Redis)
- Cloud services (AWS, GCP, Azure)
- Email (Zimbra, Exchange, SendGrid)
- Custom REST/GraphQL APIs

If it has an API, we can connect to it. If it doesn't, we've built scrapers and adapters for legacy systems too.`,
  },

  // Hello/greeting
  {
    keywords: ["hello", "hi", "hey", "greetings", "howdy"],
    response: `Hello! 👋 I'm the BinaryPets demo assistant.

I can tell you about:
- Our **tech stack** (FastAPI, LangGraph, Next.js)
- Our **agent types** (Retrievers, Watchdogs, Couriers, Architects)
- Our **services** and how we work
- **Pricing** and timelines

What would you like to know?`,
  },

  // Thanks
  {
    keywords: ["thanks", "thank you", "thx", "cheers"],
    response: `You're welcome! 😊

If you have more questions, I'm here to help. When you're ready to discuss your project in detail, fill out the contact form below—a human from our team will get back to you within 24 hours.`,
  },
];

/**
 * Fallback response when no patterns match
 */
const FALLBACK_RESPONSE = `I'm not sure I understood that question, but I'd love to help!

Here are some things I can tell you about:
- **"What tech stack do you use?"** - Our engineering approach
- **"What services do you offer?"** - Our agent types
- **"Can you build a custom agent?"** - Our development process
- **"What about security?"** - How we protect your data

Or just say hi! 👋`;

/**
 * Check if a message matches a pattern's keywords
 */
function matchesPattern(
  message: string,
  pattern: ResponsePattern
): boolean {
  const lowerMessage = message.toLowerCase();

  if (pattern.matchAll) {
    return pattern.keywords.every((keyword) =>
      lowerMessage.includes(keyword.toLowerCase())
    );
  }

  return pattern.keywords.some((keyword) =>
    lowerMessage.includes(keyword.toLowerCase())
  );
}

/**
 * Find the best matching response for a user message.
 * Prioritizes patterns with more keyword matches.
 */
function findBestResponse(message: string): string {
  const lowerMessage = message.toLowerCase();

  // Score each pattern by how many keywords match
  const scoredPatterns = RESPONSE_PATTERNS.map((pattern) => {
    const matchCount = pattern.keywords.filter((keyword) =>
      lowerMessage.includes(keyword.toLowerCase())
    ).length;
    return { pattern, matchCount };
  });

  // Sort by match count (descending) and take the best match
  const best = scoredPatterns
    .filter((sp) => sp.matchCount > 0)
    .sort((a, b) => b.matchCount - a.matchCount)[0];

  return best ? best.pattern.response : FALLBACK_RESPONSE;
}

/**
 * Artificial delay to simulate "thinking" time.
 * Makes the demo feel more realistic.
 */
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Get a mock response for the demo chatbot.
 * Includes artificial delay for realistic feel.
 *
 * @param messages - Full conversation history (currently uses only last user message)
 * @returns Promise resolving to the response string
 *
 * @example
 * const response = await getMockResponse([
 *   { id: "1", role: "user", content: "What tech stack do you use?", timestamp: new Date() }
 * ]);
 */
export async function getMockResponse(messages: Message[]): Promise<string> {
  // Get the last user message
  const lastUserMessage = [...messages]
    .reverse()
    .find((m) => m.role === "user");

  if (!lastUserMessage) {
    return FALLBACK_RESPONSE;
  }

  // Add artificial delay (800-1500ms) for realistic feel
  const thinkingTime = 800 + Math.random() * 700;
  await delay(thinkingTime);

  return findBestResponse(lastUserMessage.content);
}

/**
 * Check if a specific topic can be answered.
 * Useful for suggesting questions to users.
 */
export function canAnswerTopic(topic: string): boolean {
  return RESPONSE_PATTERNS.some((pattern) =>
    matchesPattern(topic, pattern)
  );
}

/**
 * Get suggested questions for the user.
 * Useful for displaying in the UI.
 */
export const SUGGESTED_QUESTIONS = [
  "What tech stack do you use?",
  "What services do you offer?",
  "Can you build a custom agent for me?",
  "How do you handle security?",
  "What integrations do you support?",
];
