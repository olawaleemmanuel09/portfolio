// Industry and problem-specific landing pages. All project references point to the
// existing public catalog; a suggested implementation is not a claim of delivery.
export const acquisitionPages = [
  {
    "kind": "industries",
    "slug": "real-estate",
    "name": "Real estate automation",
    "title": "AI automation for real estate agencies",
    "description": "AI enquiry handling, property lead routing and CRM integration for estate agencies and property teams.",
    "intro": "Property enquiries arrive through websites, WhatsApp and referrals. I build workflows that record enquiries, qualify requirements and give agents the context to respond.",
    "problems": [
      "Enquiries are scattered across agents' phones and the website.",
      "Availability and pricing change, and stale answers can mislead buyers.",
      "Managers cannot easily see which lead has been assigned or followed up."
    ],
    "steps": [
      [
        "Capture the request",
        "Record enquiry source, property reference, budget and preferred location, with consent and the minimum necessary data."
      ],
      [
        "Qualify and route",
        "Check availability against approved listings, ask for missing details and assign the enquiry to the appropriate agent."
      ],
      [
        "Track the conversation",
        "Sync updates into the CRM and let an agent take over before commitments, viewings or payments."
      ]
    ],
    "review": "We review your property inventory source, CRM permissions, agent territories and WhatsApp setup before selecting an integration.",
    "cases": [
      "elion-sales-command-centre",
      "elion-homes",
      "lead-capture-crm-sync"
    ],
    "service": "crm-sales-automation",
    "related": [
      "whatsapp-enquiry-routing",
      "crm-lead-follow-up"
    ],
    "question": "Can AI answer property enquiries accurately?",
    "answer": "It can retrieve approved listing information and capture preferences, but availability, price and contractual commitments must be checked against a current record or confirmed by an agent."
  },
  {
    "kind": "industries",
    "slug": "hospitality",
    "name": "Hospitality automation",
    "title": "Restaurant and hospitality automation",
    "description": "WhatsApp ordering, branch routing, payment-status validation and operational dashboards for restaurants and hospitality teams.",
    "intro": "I build restaurant and hospitality workflows connecting customer requests to staff, menus, orders and payment records without letting an assistant invent prices or confirm unpaid orders.",
    "problems": [
      "Staff repeat menu, location and ordering answers during busy periods.",
      "Orders intended for different branches arrive in the same chat.",
      "Payment screenshots and order records can disagree."
    ],
    "steps": [
      [
        "Capture orders",
        "Use current menu information, customer-selected branch and structured order fields."
      ],
      [
        "Validate and route",
        "Check availability and authoritative payment status before sending the order to the correct branch."
      ],
      [
        "Keep staff in control",
        "Expose exceptions, cancellations and reconciliation to the roles responsible for them."
      ]
    ],
    "review": "We review menu ownership, branch workflows, payment provider access and kitchen acceptance; live rollout requires test orders and staff approval.",
    "cases": [
      "whatsapp-ordering-system",
      "web-ordering-and-payments"
    ],
    "service": "whatsapp-automation",
    "related": [
      "whatsapp-enquiry-routing",
      "crm-lead-follow-up"
    ],
    "question": "Can this work with multiple restaurant branches?",
    "answer": "Yes, when branch availability, menus, pricing, permissions and handoff rules are modelled explicitly. Each branch's live ordering and payment path needs testing before rollout."
  },
  {
    "kind": "industries",
    "slug": "professional-services",
    "name": "Professional services automation",
    "title": "AI automation for professional service firms",
    "description": "Client intake, appointment reminders, CRM updates and administrative workflows for service businesses.",
    "intro": "I help service businesses connect incoming enquiries to client records and staff actions so appointments, follow-ups and administrative tasks are easier to track.",
    "problems": [
      "New client requests arrive through multiple inboxes and forms.",
      "Booking confirmations and reminders are manual.",
      "Staff copy the same details into several systems."
    ],
    "steps": [
      [
        "Collect the right information",
        "Ask only for the fields necessary to route and schedule the request."
      ],
      [
        "Connect the tools",
        "Validate requests and synchronize them with the CRM or booking system."
      ],
      [
        "Resolve exceptions",
        "Route conflicts or sensitive issues to staff, log failures and avoid duplicate actions."
      ]
    ],
    "review": "We map existing tools, scheduling rules, records, sensitive data boundaries and staff approvals. I do not offer legal, accounting or clinical advice.",
    "cases": [
      "lead-capture-crm-sync",
      "smartbook-ai",
      "foc-inc-operations"
    ],
    "service": "ai-automation",
    "related": [
      "appointment-reminders",
      "crm-lead-follow-up"
    ],
    "question": "Do we have to change our booking software?",
    "answer": "Not necessarily. The integration depends on the software's API, permissions and support for updates, cancellations and duplicate prevention."
  },
  {
    "kind": "industries",
    "slug": "education",
    "name": "Education operations automation",
    "title": "Automation and student portals for education providers",
    "description": "Student onboarding, cohort access, assignment workflows and staff portals for learning programmes.",
    "intro": "I build learning operations systems that give students a clear place to access their groups, coursework and communications, while staff can manage records and permissions.",
    "problems": [
      "Student onboarding and access are handled across spreadsheets and messages.",
      "Staff need consistent submissions and review records.",
      "Private cohort conversations require clear membership boundaries."
    ],
    "steps": [
      [
        "Model access",
        "Define cohort membership, invitation claims and student and staff roles."
      ],
      [
        "Build student workflows",
        "Connect onboarding, coursework, group communication and staff review as required."
      ],
      [
        "Test the boundaries",
        "Verify permissions, data integrity and recovery rather than assuming the happy path is sufficient."
      ]
    ],
    "review": "We review roster ownership, consent, roles, course requirements and migration before deciding what can be automated.",
    "cases": [
      "cefa",
      "academy-platform"
    ],
    "service": "custom-business-software",
    "related": [
      "crm-lead-follow-up"
    ],
    "question": "Can we migrate from spreadsheets and messaging groups?",
    "answer": "A migration can be planned after checking the existing data, identifiers and permissions. A staged import and reconciliation should precede live onboarding."
  },
  {
    "kind": "solutions",
    "slug": "whatsapp-enquiry-routing",
    "name": "WhatsApp enquiry routing",
    "title": "Automate WhatsApp customer enquiries and handoff",
    "description": "Capture WhatsApp enquiries, answer from approved information, route requests to staff and retain conversation context.",
    "intro": "When several people share a business WhatsApp inbox, routine enquiries can crowd out important requests. A routing workflow captures each enquiry and gives the appropriate person the information needed to respond.",
    "problems": [
      "Repeated questions consume support time.",
      "Customers are passed between staff without their previous context.",
      "Important questions require an authorised person to respond."
    ],
    "steps": [
      [
        "Receive and classify",
        "Validate incoming webhooks, identify intent and retain the minimum necessary conversation context."
      ],
      [
        "Answer or escalate",
        "Retrieve approved business information, ask for missing details, or send the request to a person."
      ],
      [
        "Record the outcome",
        "Update the enquiry record, preserve a handoff state and monitor failed messages."
      ]
    ],
    "review": "Bring your WhatsApp Business setup, common enquiries and team routing rules. Messaging templates, platform permissions and delivery testing are part of the scope.",
    "cases": [
      "whatsapp-ordering-system",
      "elion-sales-command-centre"
    ],
    "service": "whatsapp-automation",
    "related": [
      "real-estate",
      "hospitality"
    ],
    "question": "Will the assistant replace my customer support team?",
    "answer": "No. It can handle specific routine requests, capture context and route exceptions, while staff remain responsible for decisions and escalations."
  },
  {
    "kind": "solutions",
    "slug": "crm-lead-follow-up",
    "name": "CRM lead capture and follow-up",
    "title": "Automate lead capture and CRM follow-up",
    "description": "Connect forms and customer enquiries to CRM records, duplicate checks, assignment and reviewed follow-up reminders.",
    "intro": "A lead should not disappear between a web form, inbox and sales spreadsheet. I build workflows that connect intake to a trusted record, assign ownership and make overdue follow-up visible.",
    "problems": [
      "Lead details are copied manually and sometimes duplicated.",
      "Sales staff cannot see which requests are waiting.",
      "Existing CRM data does not reflect recent enquiries."
    ],
    "steps": [
      [
        "Normalize intake",
        "Validate contact data, source and enquiry details; check for duplicates."
      ],
      [
        "Assign and synchronize",
        "Create or update an authorized CRM record and assign it by agreed rules."
      ],
      [
        "Follow up responsibly",
        "Use consent-aware reminders and approved messages, log failures and allow staff to stop or review contact."
      ]
    ],
    "review": "Bring the current form or inbox workflow, CRM access and follow-up rules. Outbound messages are not sent automatically without agreed permissions and safeguards.",
    "cases": [
      "lead-capture-crm-sync",
      "elion-sales-command-centre"
    ],
    "service": "crm-sales-automation",
    "related": [
      "real-estate",
      "professional-services",
      "education"
    ],
    "question": "Can this automate follow-up without losing control?",
    "answer": "Yes, when triggers, ownership, stop conditions and approval rules are defined. The workflow should avoid duplicate messages and preserve a record of actions."
  },
  {
    "kind": "solutions",
    "slug": "appointment-reminders",
    "name": "Appointment booking and reminders",
    "title": "Automate appointment booking and reminders",
    "description": "Connect appointment requests, availability checks, confirmations, cancellations and opt-in reminders to staff scheduling tools.",
    "intro": "Appointment requests are easier to manage when availability, booking records and customer messages agree. I build workflows around the scheduling system rather than treating chat as the source of truth.",
    "problems": [
      "Staff manually confirm every booking and schedule change.",
      "Conflicting appointments are difficult to spot.",
      "Customers miss appointments or receive outdated reminders."
    ],
    "steps": [
      [
        "Check the slot",
        "Collect the request and validate availability through the scheduling system."
      ],
      [
        "Commit the booking",
        "Confirm only after a successful record write; synchronize cancellations and changes."
      ],
      [
        "Send suitable reminders",
        "Use approved channels, respect preferences and suppress stale or duplicate reminders."
      ]
    ],
    "review": "We review the calendar or booking API, time zones, cancellation policy, notification preferences and exception handling before live tests.",
    "cases": [
      "smartbook-ai",
      "voice-booking-agent"
    ],
    "service": "ai-automation",
    "related": [
      "professional-services"
    ],
    "question": "Can reminders prevent every missed appointment?",
    "answer": "No. Reminders can reduce manual work and make changes easier to communicate, but attendance depends on many factors. Delivery and cancellation behaviour must be tested."
  }
] as const;
export type AcquisitionPage = (typeof acquisitionPages)[number];
export type AcquisitionKind = AcquisitionPage["kind"];
export const acquisitionPath = (page: AcquisitionPage) => "/" + page.kind + "/" + page.slug;
export const acquisitionIndex = {
  industries: { title: "Automation by industry", description: "Explore practical AI automation and business software for real estate, hospitality, professional services and education.", intro: "Choose your industry to see the workflows I can help improve, the implementation boundaries and relevant engineering work." },
  solutions: { title: "Automation solutions", description: "Explore WhatsApp enquiry routing, CRM lead capture and appointment reminders with controlled implementation and real project evidence.", intro: "Choose a specific problem. Each solution explains the workflow, the systems it needs and how to start a project." },
} as const;
