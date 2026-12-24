export const insights = [
  {
    "slug": "what-to-automate-first",
    "title": "What should a small business automate first?",
    "description": "A practical guide to choosing the first business workflow to automate, measuring its value and keeping exceptions under human control.",
    "answer": "Start with a frequent, repeatable workflow with clear inputs and a measurable outcome. Lead capture, order intake and routine notifications usually make better first projects than fully autonomous decision-making.",
    "sections": [
      {
        "heading": "Find the bottleneck, not the trend",
        "paragraphs": [
          "Watch a complete working day and note where employees retype information, chase an approval or search for a missing record. Count how often the task occurs, how long it takes and where errors create additional work. A workflow that saves a few minutes every day can justify more attention than a sophisticated system used once a month.",
          "Document the trigger, required fields, expected outcome and person responsible for exceptions. If the process is inconsistent before automation, standardise it first."
        ]
      },
      {
        "heading": "Choose a small, measurable first release",
        "paragraphs": [
          "A lead capture workflow can validate an enquiry, check for duplicates, create a CRM record and notify the responsible person. The same pattern applies to an application form or internal request. Measure the time from intake to ownership, duplicate rates and the number of failed or unassigned records.",
          "Do not assume AI is required. A rule or API call is often safer for structured data; reserve AI for tasks like interpreting a free-text message or classifying an ambiguous request."
        ]
      },
      {
        "heading": "Make failures visible",
        "paragraphs": [
          "Every important workflow needs a durable record of its outcome. Retry temporary failures, use a stable unique identifier to prevent duplicate writes, and route ambiguous results to a human. Reconcile records against the source system before treating the automation as reliable. Start with a pilot and agree on acceptance criteria before extending it."
        ]
      }
    ],
    "service": "ai-automation",
    "caseSlugs": [
      "lead-capture-crm-sync",
      "foc-inc-operations"
    ]
  },
  {
    "slug": "whatsapp-automation-for-business",
    "title": "How to automate WhatsApp enquiries without losing the human touch",
    "description": "Design a WhatsApp business workflow that captures enquiries, handles approved answers, preserves context and routes exceptions to staff.",
    "answer": "Use WhatsApp as the conversation channel, not as the system of record. Capture enquiries in a structured backend, respond using approved business information and provide a clear handoff when a customer needs a person.",
    "sections": [
      {
        "heading": "Separate chat from business records",
        "paragraphs": [
          "An enquiry in a chat history is hard to assign, search and report on. Capture the customer request, relevant details and conversation status in a record that the responsible team can access. Associate each message with the correct conversation; handle retries without creating duplicate orders or leads.",
          "The backend should decide what has actually been recorded. A chatbot must not promise a booking, payment or order confirmation if the corresponding system has not confirmed it."
        ]
      },
      {
        "heading": "Give the assistant a defined job",
        "paragraphs": [
          "Common questions about opening hours, service descriptions or availability can be answered from approved sources. When a detail is missing or a request falls outside those sources, ask a clarifying question or escalate. Avoid inventing discounts, property availability or delivery commitments.",
          "For transactions, use validated inputs and deterministic checks rather than trusting a language model's generated output. Keep an audit trail of important actions and avoid collecting information unrelated to the request."
        ]
      },
      {
        "heading": "Make handoff part of the design",
        "paragraphs": [
          "A useful handoff includes the customer's question, what has already been tried, and the next action needed. Assign a team member, pause automated replies while a human owns the conversation, and provide a way to resume automation safely. Test the handoff, delayed messages and outages before rollout.",
          "Measure unresolved enquiries, time to first useful response and completed handoffs rather than counting automated messages alone."
        ]
      }
    ],
    "service": "whatsapp-automation",
    "caseSlugs": [
      "whatsapp-ordering-system",
      "elion-sales-command-centre"
    ]
  },
  {
    "slug": "reliable-ai-agents-for-business",
    "title": "What makes an AI agent reliable enough for a business?",
    "description": "Understand the engineering controls that make AI assistants safer for business workflows: approved information, tool contracts, validation and human review.",
    "answer": "A reliable business AI agent has a narrow purpose, approved knowledge sources, controlled tools, explicit validation and an escalation path. The model should suggest or interpret; the application must verify consequential actions.",
    "sections": [
      {
        "heading": "Give the model evidence and boundaries",
        "paragraphs": [
          "A response can sound convincing without being correct. Retrieve relevant information from a maintained knowledge source and make uncertainty explicit when no approved record supports an answer. Separate internal instructions from untrusted messages and documents.",
          "Define which requests the agent may handle, which information it may access and which actions require approval. A customer support assistant does not need unrestricted access to an organisation's records."
        ]
      },
      {
        "heading": "Use tools with clear contracts",
        "paragraphs": [
          "An agent might read a booking record, check an order status or create a draft follow-up. Each tool should accept validated inputs and return a clear success or failure result. Use permission checks and stable request identifiers in the application layer, not just in the model prompt.",
          "Do not treat a generated confirmation as a completed transaction. The authoritative record is the database or external system that owns the transaction. Show a human-readable failure state when that system is unavailable."
        ]
      },
      {
        "heading": "Test the difficult cases before release",
        "paragraphs": [
          "Prepare examples involving missing records, conflicting inputs, ambiguous requests, unexpected tool responses and escalation. Compare the agent's output with the known correct result and check whether it avoids unsupported claims. Repeat the tests when prompts, knowledge or tools change.",
          "A staged rollout with logging and human review can reveal problems before a wider release. Define who can stop automation, inspect a failed action and restore normal operations. A demo is not the same as production acceptance."
        ]
      }
    ],
    "service": "ai-agents",
    "caseSlugs": [
      "voice-booking-agent",
      "elion-sales-command-centre"
    ]
  },
  {
    "slug": "business-automation-cost",
    "title": "How much does business automation cost?",
    "description": "Understand what determines AI automation project costs, how to estimate the value of a workflow and what a useful proposal should include.",
    "answer": "The cost of a business automation project depends on the workflow, the systems it connects, exception handling, testing and ongoing support. A useful estimate separates the initial build from recurring software, messaging, hosting and maintenance costs.",
    "sections": [
      {
        "heading": "Scope the process before pricing the technology",
        "paragraphs": [
          "A workflow that transfers validated form submissions into an existing CRM is a different job from a multi-branch ordering system with payments, staff permissions and reconciliation. Start by mapping the trigger, required inputs, destination, expected volume and what happens when an input is missing or an external service fails.",
          "Ask the engineer to separate discovery, implementation, integration access, testing, rollout and post-launch support. A fixed quote is only meaningful when these boundaries are clear. If the existing system has no usable API or inconsistent records, discovery may be needed before quoting."
        ]
      },
      {
        "heading": "Estimate the value using your own numbers",
        "paragraphs": [
          "Suppose a team manually processes 100 enquiries each week and spends six minutes per enquiry. That is ten staff hours per week. If a pilot demonstrates that seven of those hours can be removed without increasing errors, use seven—not ten—as the weekly saving estimate. This is a hypothetical example, not a measured client outcome.",
          "Multiply verified hours saved by your relevant loaded labour cost, then subtract ongoing operating expenses and the time needed for exceptions. Also record outcomes that may be harder to price, such as fewer missing enquiries and more consistent handoffs. Do not treat projected savings or revenue as guaranteed."
        ]
      },
      {
        "heading": "Compare total cost and ownership",
        "paragraphs": [
          "A proposal should identify who pays for the workflow host, CRM, AI usage and messaging fees, and what happens when usage grows. Clarify whether monitoring, bug fixes, API changes and new requirements are included in ongoing support or quoted separately.",
          "Before approving a wider build, agree on acceptance tests, a way to reconcile records, an owner for failures and how the business can take over or export its data. A small, measurable pilot can be more useful than a large implementation whose value is still uncertain."
        ]
      },
      {
        "heading": "What to send for a project estimate",
        "paragraphs": [
          "Share the business process, the tools involved, approximate weekly volume, where the work stalls and your desired outcome. A diagram or anonymised sample is useful; do not send passwords, API keys or confidential customer records.",
          "For a meaningful estimate, indicate whether you want a new workflow, a repair to an existing system, or ongoing engineering support. The contact page carries this article's context so your request can be scoped against the right service."
        ]
      }
    ],
    "service": "ai-automation",
    "caseSlugs": [
      "lead-capture-crm-sync",
      "foc-inc-operations"
    ]
  },
  {
    "slug": "hire-n8n-automation-engineer",
    "title": "What to look for when hiring an n8n automation engineer",
    "description": "A buyer's checklist for n8n implementation: workflow design, credentials, errors, data integrity, acceptance tests and handover.",
    "answer": "Hire an n8n automation engineer who can explain how your workflow behaves when a service fails, a record arrives twice or a staff member needs to intervene. A working demo is useful, but ownership, data integrity, monitoring and recovery matter just as much in production.",
    "sections": [
      {
        "heading": "Ask for a workflow design, not a list of tools",
        "paragraphs": [
          "Give candidates a real example with anonymised inputs and an expected result. Ask them to identify the authoritative record, the trigger, the permissions needed, duplicate handling and the point at which a human must intervene. A sensible design might use straightforward API calls and deterministic checks rather than an AI model at every step.",
          "Ask for an example of a previous implementation with evidence appropriate to its release status. A public workflow export or a documented prototype demonstrates different things from an independently verified live system. The distinction should be explicit."
        ]
      },
      {
        "heading": "Test the failures that matter to your business",
        "paragraphs": [
          "Agree on a short acceptance checklist before work starts. Deliver the same event twice; simulate an unavailable CRM; submit an invalid record; simulate a timeout after a successful write. The expected result should be one correct business record or a visible exception, never a silent failure or an uncontrolled retry.",
          "For messaging, orders or payments, verify the actual external system before promising success to a customer. Workflows should record outcomes, keep secrets out of logs and allow an authorised person to pause or resolve exceptions. Test with synthetic data first."
        ]
      },
      {
        "heading": "Make sure you can operate the workflow after handover",
        "paragraphs": [
          "Ask for an export of the relevant workflows, an architecture note, credential inventory without the secret values, deployment instructions and a written recovery procedure. If self-hosting is part of the project, establish who is responsible for updates, backups and monitoring; if a managed service is appropriate, understand its limits and ownership boundaries.",
          "Agree who can change business rules, what constitutes an incident and what support is in scope after launch. Your organisation should retain control of its approved accounts and data, rather than relying on a developer's personal credentials."
        ]
      },
      {
        "heading": "Prepare a short brief for an engineer",
        "paragraphs": [
          "Include the current process, the systems you use, a sample input with private information removed, the result you expect, and the top three ways the process can fail. Specify whether you need a new integration, an audit of an existing workflow or help stabilising a production system.",
          "This is also a useful way to compare proposals. An engineer should be able to explain the smallest meaningful first release and the evidence that would justify expanding it."
        ]
      }
    ],
    "service": "ai-automation",
    "caseSlugs": [
      "lead-capture-crm-sync",
      "smartbook-ai"
    ]
  }
];
