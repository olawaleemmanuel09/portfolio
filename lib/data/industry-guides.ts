type IndustryGuide = {
  slug: string; name: string; title: string; description: string; answer: string;
  workflows: { title: string; detail: string }[];
  pilot: string; measures: string[]; safeguards: string[]; cases: string[]; service: string;
};

export const industryGuides: IndustryGuide[] = [
  {
    slug: "real-estate", name: "Real estate",
    title: "AI automation for real estate agencies",
    description: "A practical guide to property enquiry capture, CRM routing, viewing coordination and WhatsApp follow-up for real estate teams.",
    answer: "A real estate agency can start by connecting website forms, WhatsApp and its CRM so each property enquiry has one record, a clear owner and a follow-up status. An AI assistant can interpret questions, but availability, price and viewing confirmations must come from approved records.",
    workflows: [
      { title: "Enquiry intake", detail: "Capture the requested property, budget range, location preference and contact channel. Deduplicate enquiries while retaining the original source and interaction history." },
      { title: "Property questions", detail: "Answer using the approved property catalogue. If a price or unit status is absent or outdated, route the question to a sales adviser rather than inventing an answer." },
      { title: "Sales handover", detail: "Assign a lead to the responsible agent, deliver a concise conversation summary and stop automated replies when a human takes over." },
      { title: "Viewing and follow-up", detail: "Offer only times the team has made available, confirm a viewing only after a booking exists, and track promised follow-ups without sending duplicate messages." }
    ],
    pilot: "Start with new inbound enquiries from one channel and one sales team. Connect the existing CRM, test incomplete property questions and retries, then compare the results against the current handling process before adding more channels.",
    measures: ["Median first-response time", "Enquiries assigned to an adviser", "Follow-ups due versus completed", "Duplicate or unresolved enquiry records"],
    safeguards: ["Do not invent property availability, prices or booking confirmations.", "Apply role permissions and record changes to lead ownership.", "Keep negotiation, financial commitments and uncertain enquiries under human control."],
    cases: ["elion-sales-command-centre", "elion-homes", "lead-capture-crm-sync"], service: "crm-sales-automation"
  },
  {
    slug: "restaurants", name: "Restaurants and hospitality",
    title: "Restaurant ordering and hospitality automation",
    description: "A guide to WhatsApp ordering, branch routing, payment reconciliation and guest enquiries for restaurants and hospitality operators.",
    answer: "Start with one ordering or booking channel and connect it to a reliable operational record. Restaurant automation should validate the menu, branch and payment status before notifying kitchen staff; room or table bookings should only be confirmed against the actual reservation system.",
    workflows: [
      { title: "Order intake", detail: "Turn WhatsApp or web enquiries into a structured basket. Validate current menu items, modifiers, quantities and prices against a controlled catalogue before checkout." },
      { title: "Branch and kitchen routing", detail: "Resolve the customer-selected branch and send the confirmed order to its designated kitchen queue. Staff should be able to see the same order identifier and status." },
      { title: "Payment reconciliation", detail: "Use provider-confirmed transaction references, not customer screenshots, to mark a payment as paid. Keep pending and failed payments visible, and reconcile exceptions." },
      { title: "Guest enquiries and reservations", detail: "Answer routine enquiries from approved hours, location and booking policies. Confirm a reservation only after a committed booking record; escalate unusual requests to staff." }
    ],
    pilot: "Pilot ordering at one branch using a test payment environment before enabling live payments. Rehearse out-of-stock items, duplicate events, delayed confirmations, invalid branch choices and staff recovery.",
    measures: ["Orders requiring manual correction", "Confirmed payments matched to an order", "Time from valid order to staff receipt", "Unresolved or duplicate transactions"],
    safeguards: ["Keep published menu prices and availability tied to approved records.", "Never trust a payment claim without provider verification.", "Separate branch access and make failed notifications recoverable."],
    cases: ["whatsapp-ordering-system", "web-ordering-and-payments", "voice-booking-agent"], service: "whatsapp-automation"
  },
  {
    slug: "small-business", name: "Small and medium businesses",
    title: "AI automation for small and medium businesses",
    description: "A practical guide for SMEs to automate repetitive administration, lead intake, operational approvals and reporting without unnecessary software replacement.",
    answer: "A small business should start with the repetitive workflow that has a measurable cost and a reliable input. Connecting existing tools with validated records, exception handling and human review often offers a smaller and more manageable pilot than replacing the entire software stack.",
    workflows: [
      { title: "Shared enquiry records", detail: "Connect forms and other approved intake channels to one source of customer records. Detect duplicates, acknowledge receipt and assign the right team member." },
      { title: "Internal approvals", detail: "Signal when a request needs attention, record the reviewer and decision, and avoid assigning approval authority to an AI model." },
      { title: "Operational notifications", detail: "Notify staff when a record changes, keep an auditable delivery status, and retry safely rather than sending the same action repeatedly." },
      { title: "Management reporting", detail: "Calculate metrics from a defined source of truth. Distinguish incomplete records from verified outcomes and explain which reporting period is covered." }
    ],
    pilot: "Choose one process with a clear trigger, repeatable steps and an owner. Document the current time spent and error rate, then test the process with representative data and a fallback before expanding.",
    measures: ["Manual handling time per task", "Duplicate or missing records", "Exceptions awaiting resolution", "Completion rate during the pilot"],
    safeguards: ["Use only the data needed for the defined workflow.", "Keep access controls and credentials separate from AI prompts.", "Test failure handling, backups and the manual fallback before replacing a process."],
    cases: ["cefa", "foc-inc-operations", "lead-capture-crm-sync"], service: "ai-automation"
  },
];
