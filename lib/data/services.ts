export const services = [
  {
    "slug": "ai-automation",
    "name": "AI workflow automation",
    "intro": "Connect the tools your business already uses so repetitive tasks stop relying on people copying information between systems.",
    "description": "Custom AI workflow automation using n8n, APIs and reliable data pipelines. Explore practical workflows, documented engineering evidence and human oversight.",
    "situations": [
      "Staff manually copy enquiries, orders or updates between tools.",
      "A process stalls whenever a person forgets a follow-up.",
      "Different applications hold conflicting versions of the same record."
    ],
    "deliverables": [
      "Workflow and data-flow mapping",
      "API integrations, validation and controlled AI classification",
      "Notifications, retries, failure logging and human review"
    ],
    "cases": [
      "foc-inc-operations",
      "lead-capture-crm-sync",
      "ai-job-scraper"
    ],
    "question": "What should a business automate first?",
    "answer": "Start with frequent, repeatable work that has a clear trigger, input and expected outcome. Keep exceptions and consequential decisions under human control until the workflow is tested."
  },
  {
    "slug": "whatsapp-automation",
    "name": "WhatsApp business automation",
    "intro": "Turn customer messages into structured enquiries, orders and follow-ups while keeping your team in control of the conversation.",
    "description": "WhatsApp business automation for customer enquiries, restaurant ordering and sales follow-up, with structured records and human handoff.",
    "situations": [
      "Sales teams repeatedly answer the same questions.",
      "Orders or enquiries are lost in chat history.",
      "Customers need status updates but staff are busy."
    ],
    "deliverables": [
      "Conversation design grounded in business-approved information",
      "WhatsApp Business API and backend workflow integration",
      "Structured records, handoff and payment-status checks"
    ],
    "cases": [
      "whatsapp-ordering-system",
      "elion-sales-command-centre",
      "web-ordering-and-payments"
    ],
    "question": "Can WhatsApp automation hand a conversation to a human?",
    "answer": "Yes. A workflow can capture the customer's context, route the conversation to the correct team and pause automated replies when human attention is needed. The handoff must be tested with the actual messaging setup."
  },
  {
    "slug": "crm-sales-automation",
    "name": "CRM and sales automation",
    "intro": "Make customer enquiries actionable, with a reliable pipeline from initial contact to qualification, follow-up and management reporting.",
    "description": "CRM integrations and sales automation for lead capture, qualification, follow-ups and team visibility, with source-aware research and reviewed outreach.",
    "situations": [
      "Leads arrive from different channels with no single record.",
      "Follow-ups depend on memory or disconnected spreadsheets.",
      "Managers struggle to see which enquiries need attention."
    ],
    "deliverables": [
      "Lead intake and duplicate handling",
      "CRM synchronization and follow-up routing",
      "Pipeline visibility, reporting and human-reviewed sales workflows"
    ],
    "cases": [
      "elion-sales-command-centre",
      "lead-capture-crm-sync",
      "leadreach"
    ],
    "question": "Can you connect an existing CRM instead of replacing it?",
    "answer": "Often, yes. The first step is reviewing its API and data model, then defining how contacts, events and status changes should synchronize. Integration depends on the CRM's permissions and capabilities."
  },
  {
    "slug": "custom-business-software",
    "name": "Custom business software",
    "intro": "Build a fit-for-purpose platform when disconnected generic tools cannot support the way your team actually operates.",
    "description": "Custom business platforms, operational dashboards and web applications with role-based access, clear records and maintainable architecture.",
    "situations": [
      "Teams maintain several spreadsheets for a shared operation.",
      "Different roles need access to different records.",
      "Existing software cannot represent your workflow reliably."
    ],
    "deliverables": [
      "Discovery, workflow modelling and a scoped application",
      "Role-based access, validation and data integrity",
      "Deployment, testing, operational monitoring and handover"
    ],
    "cases": [
      "cefa",
      "web-ordering-and-payments",
      "security-workforce-operations"
    ],
    "question": "When does a custom application make more sense than a workflow?",
    "answer": "A custom application is useful when several roles need a shared interface, persistent records and permissions. A small integration may be enough when the existing tools already support most of the process."
  },
  {
    "slug": "ai-agents",
    "name": "AI assistants and agents",
    "intro": "Give AI assistants a defined operational purpose, with access to approved information and clear limits on the actions they can take.",
    "description": "AI assistant and agent development for enquiry handling, lead evaluation and booking workflows, with grounded responses and controlled actions.",
    "situations": [
      "A team receives repetitive requests requiring context from several sources.",
      "An assistant needs to distinguish missing information from a confirmed record.",
      "A business wants AI assistance without delegating every decision."
    ],
    "deliverables": [
      "Assistant scope, approved knowledge and evaluation scenarios",
      "Tool integrations with validated inputs and permissions",
      "Human escalation, response testing and operational safeguards"
    ],
    "cases": [
      "elion-sales-command-centre",
      "voice-booking-agent",
      "lead-intelligence-pipeline"
    ],
    "question": "How do you reduce incorrect AI responses?",
    "answer": "Use approved information, constrain tools to their intended tasks and validate important outputs against records. If the system cannot verify an answer or action, it should ask for clarification or route the request to a person."
  }
];
