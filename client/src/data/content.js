/* Digiflock Media — content.
   Rule: nothing here is a client, testimonial, statistic or outcome. Everything is descriptive of
   the kinds of systems Digiflock builds. Sample data in the concept demo is fictional and labelled. */

export const CONTACT = {
  email: import.meta.env.VITE_CONTACT_EMAIL || 'hello@digiflock.example',
  phone: import.meta.env.VITE_CONTACT_PHONE || '+91 00000 00000',
  city: 'Bangalore, India',
};

export const NAV_LINKS = [
  { n: '01', label: 'What we do', to: '/#about' },
  { n: '02', label: 'Services', to: '/#services' },
  { n: '03', label: 'Industries', to: '/#industries' },
  { n: '04', label: 'Anatomy', to: '/#anatomy' },
  { n: '05', label: 'Process', to: '/#process' },
  { n: '06', label: 'Concept lab', to: '/#lab' },
  { n: '07', label: 'Contact', to: '/#contact' },
];

/* 12 scraps: each has a messy "raw" face and the tidy "module" it becomes.
   kind → CSS skin. pos = [left%, top%] of the stage, rot = chaos tilt, depth = pointer parallax. */
export const SCRAPS = [
  { kind: 'sheet', title: 'Orders_FINAL_v7(2).xlsx', lines: ['Rao   ?    4/12', 'Mehta  —    pending', 'Joshi  ??   call'], module: 'Orders', pos: [3, 7], rot: -7, depth: 0.7 },
  { kind: 'chat', text: 'Booking confirm hua kya?', meta: '11:42 pm', module: 'Bookings', pos: [24, 3], rot: 5, depth: 1.2 },
  { kind: 'note', text: 'call Mr. Rao back — quote?', module: 'Clients', pos: [47, 9], rot: -4, depth: 0.9 },
  { kind: 'slip', text: 'INVOICE ??\npending since Tuesday', module: 'Invoices', pos: [68, 4], rot: 8, depth: 1.4 },
  { kind: 'diary', text: 'stock: 14 / 12 / ??\nrecount friday', module: 'Inventory', pos: [83, 15], rot: -6, depth: 0.6 },
  { kind: 'stamp', text: 'URGENT\n(again)', module: 'Follow-ups', pos: [7, 38], rot: 4, depth: 1.1 },
  { kind: 'chat', text: 'Sir, payment done. Sent screenshot.', meta: '9:15 am', module: 'Payments', pos: [72, 40], rot: -9, depth: 1.3 },
  { kind: 'sheet', title: 'Attendance_Nov.xlsx', lines: ['Anil   P P A P', 'Sunita P P P ??', 'Imran  A P P P'], module: 'Staff', pos: [87, 56], rot: 6, depth: 0.8 },
  { kind: 'note', text: 'who updated this sheet??', module: 'Roles', pos: [4, 62], rot: -5, depth: 1 },
  { kind: 'slip', text: 'ADVANCE PAID\nreceipt missing', module: 'Documents', pos: [29, 72], rot: 3, depth: 0.7 },
  { kind: 'diary', text: 'follow-ups:\n— — — — — —', module: 'Reports', pos: [56, 69], rot: -3, depth: 1.5 },
  { kind: 'chat', text: 'Which date was the venue booked for?', meta: '2:03 pm', module: 'Alerts', pos: [79, 78], rot: 7, depth: 1.1 },
];

export const PROBLEMS = ['Spreadsheets', 'Manual processes', 'Scattered information', 'Repeated tasks', 'Operational bottlenecks'];

export const SERVICES = [
  {
    id: 'custom-software', title: 'Custom Business Software', tag: 'Core',
    desc: 'One system shaped around how your business actually runs — not the other way round.',
    bullets: ['Operations dashboards', 'Role-based access for every team member', 'Reports built on your own data', 'Designed to grow with the business'],
  },
  {
    id: 'automation', title: 'Workflow Automation', tag: 'Automation',
    desc: 'The repeat work — reminders, follow-ups, approvals, hand-offs — done by the system, on time, every time.',
    bullets: ['Automatic reminders and notifications', 'Approval flows', 'Scheduled jobs and rules', 'Hand-offs between teams'],
  },
  {
    id: 'crm-erp', title: 'CRM & ERP Solutions', tag: 'Operations',
    desc: 'Customers, sales, stock, billing and staff in one connected place instead of five separate tools.',
    bullets: ['Lead and client pipelines', 'Inventory and purchasing', 'Invoicing and payment tracking', 'Employee and task management'],
  },
  {
    id: 'booking', title: 'Booking & Management Systems', tag: 'Scheduling',
    desc: 'Appointments, slots, resources and staff schedules — without the phone tag.',
    bullets: ['Slot and calendar management', 'Automatic customer reminders', 'Staff and resource allocation', 'Cancellations and rescheduling'],
  },
  {
    id: 'portals', title: 'Client & Employee Portals', tag: 'Access',
    desc: 'A private login for the people you work with: see status, upload, approve, pay.',
    bullets: ['Secure logins with roles', 'Document sharing', 'Live status and progress views', 'Requests and approvals'],
  },
  {
    id: 'integrations', title: 'Integrations & APIs', tag: 'Connect',
    desc: 'Connect the tools you already use so data stops being typed twice.',
    bullets: ['Payments and accounting tools', 'Messaging and email', 'Third-party APIs', 'Data import and export'],
  },
  {
    id: 'web-apps', title: 'Custom Web Applications', tag: 'Build',
    desc: 'Full web applications for products and platforms that do not fit an off-the-shelf box.',
    bullets: ['React front-ends', 'Node.js and MongoDB back-ends', 'Admin panels', 'Launch and ongoing support'],
  },
];

export const INDUSTRIES = [
  {
    slug: 'events-weddings', name: 'Events & Weddings', short: 'Every date, vendor and payment — in one calendar.',
    pains: ['Enquiries arrive over calls, chats and forms — and get lost between them.', 'Vendors, dates and advances live in diaries and spreadsheets.', 'Clashing bookings and last-minute changes reach the team too late.'],
    modules: [
      ['Enquiry & quote tracker', 'Every lead logged once, with quote status and follow-up dates.'],
      ['Event calendar with clash alerts', 'See every event, venue and team commitment at a glance.'],
      ['Vendor & team assignment', 'Who is doing what, where and when — shared with everyone involved.'],
      ['Checklists & run-sheets', 'Per-event task lists and day-of schedules that update live.'],
      ['Payments & advance tracking', 'What is quoted, what is paid, what is due — per event.'],
    ],
    flow: ['Enquiry', 'Quote', 'Booking', 'Execution'],
  },
  {
    slug: 'healthcare-wellness', name: 'Healthcare & Wellness', short: 'Appointments, records and follow-ups, without the phone tag.',
    pains: ['Appointments are booked by phone and double-booked by accident.', 'Patient and visit history is spread across registers and chats.', 'Billing, packages and follow-ups are tracked by hand.'],
    modules: [
      ['Appointment scheduling & reminders', 'Open slots, confirmations and automatic reminders to reduce no-shows.'],
      ['Client records & visit history', 'A clear history for every client, visible only to the right staff.'],
      ['Practitioner dashboards', 'Each practitioner sees their own day, clients and notes.'],
      ['Billing & session packages', 'Invoices, package balances and payment status in one view.'],
      ['Follow-up tracking', 'Who is due a check-in, and who has not been contacted yet.'],
    ],
    flow: ['Booking', 'Check-in', 'Consultation', 'Follow-up'],
  },
  {
    slug: 'real-estate-construction', name: 'Real Estate & Construction', short: 'Leads, sites, materials and payments on one board.',
    pains: ['Leads sit in notebooks and phones; site visits are forgotten.', 'Progress on sites is reported by calls and photos with no single view.', 'Material use and contractor payments are hard to reconcile.'],
    modules: [
      ['Lead & site-visit tracker', 'Capture every enquiry, schedule visits, never lose a follow-up.'],
      ['Project & milestone boards', 'Stages, owners and due dates for each project and site.'],
      ['Material & inventory tracking', 'What was ordered, delivered and used on each site.'],
      ['Contractor & payment ledger', 'Work orders, bills and payments by contractor and project.'],
      ['Client document portal', 'Agreements, approvals and updates shared securely with clients.'],
    ],
    flow: ['Lead', 'Site visit', 'Agreement', 'Delivery'],
  },
  {
    slug: 'retail-inventory-distribution', name: 'Retail, Inventory & Distribution', short: 'Know what you have, what is sold and what is owed.',
    pains: ['Stock counts and sheets never quite match the shelf.', 'Orders arrive by phone and chat, then get re-typed.', 'Dispatch, credit and collections are tracked in several places.'],
    modules: [
      ['Inventory & low-stock alerts', 'Live stock by item and location, with alerts before you run out.'],
      ['Order management', 'One place for every order, whichever channel it came from.'],
      ['Dispatch & delivery tracking', 'What left, who carried it, and what has been delivered.'],
      ['Customer & distributor ledger', 'Outstanding balances and payment history, per account.'],
      ['Purchase & supplier records', 'Purchase orders, supplier bills and receiving in one flow.'],
    ],
    flow: ['Order', 'Pack', 'Dispatch', 'Collect'],
  },
  {
    slug: 'education-training', name: 'Education & Training', short: 'Admissions, batches, attendance and fees — organised.',
    pains: ['Admissions enquiries are tracked in registers and chats.', 'Batches, timetables and trainers clash.', 'Fee reminders and attendance are chased manually.'],
    modules: [
      ['Admissions pipeline', 'Track every enquiry from first call to enrolment.'],
      ['Batch & timetable management', 'Batches, trainers and rooms scheduled without clashes.'],
      ['Attendance tracking', 'Quick daily attendance with simple reports.'],
      ['Fee tracking & reminders', 'Instalments, dues and automatic reminders.'],
      ['Student & parent portal', 'A private login to see schedule, attendance and fees.'],
    ],
    flow: ['Enquiry', 'Enrolment', 'Learning', 'Completion'],
  },
  {
    slug: 'professional-services', name: 'Professional Services', short: 'Client work, deadlines and billing in one workspace.',
    pains: ['Client work is scattered across email, chat and folders.', 'Deadlines slip because tasks live in individual heads.', 'Time tracking and invoicing happen after the fact.'],
    modules: [
      ['Client & matter tracking', 'Every client, engagement and status in one place.'],
      ['Task & deadline management', 'Owners, due dates and reminders for every piece of work.'],
      ['Time tracking & invoicing', 'Record time as you work and turn it into invoices.'],
      ['Document workspace', 'Versioned documents tied to the right client and task.'],
      ['Client portal', 'Clients upload, approve and follow progress securely.'],
    ],
    flow: ['Engagement', 'Delivery', 'Review', 'Billing'],
  },
  {
    slug: 'service-businesses', name: 'Service-Based Businesses', short: 'Jobs, technicians and repeat customers — never lost.',
    pains: ['Jobs are assigned by phone call and forgotten by evening.', 'Nobody has a clear view of technician availability.', 'Repeat customers are not reminded; history is not recorded.'],
    modules: [
      ['Job & ticket management', 'Create, assign and track every job from request to completion.'],
      ['Technician scheduling', 'See who is free, who is where, and reassign in seconds.'],
      ['Customer history & reminders', 'Past jobs per customer, with automatic service reminders.'],
      ['Quotes & invoices', 'Send quotes, convert them to invoices, record payments.'],
      ['Service reports', 'A simple report per job that customers and managers can read.'],
    ],
    flow: ['Request', 'Assign', 'Complete', 'Invoice'],
  },
  {
    slug: 'startups-custom-platforms', name: 'Startups & Custom Platforms', short: 'When the idea does not fit any off-the-shelf tool.',
    pains: ['Off-the-shelf tools do not fit the product idea.', 'The first version has to be built quickly without becoming throwaway.', 'Technical decisions are unclear for non-technical founders.'],
    modules: [
      ['MVP planning & build', 'Scope what matters first and ship a usable first version.'],
      ['Admin & operations panel', 'The internal tools you need to run the product day to day.'],
      ['User accounts & roles', 'Secure sign-up, login and permission levels.'],
      ['Payments & integrations', 'Connect payment, messaging and data services.'],
      ['Scalable architecture', 'A clean foundation that can grow with usage.'],
    ],
    flow: ['Idea', 'MVP', 'Launch', 'Scale'],
  },
];

export const PROCESS = [
  { n: '01', title: ['Understand', 'the business'], text: 'We sit with your team and learn how work really happens today — including the workarounds nobody wrote down.' },
  { n: '02', title: ['Map the', 'workflow'], text: 'Every step, hand-off and decision drawn on a single page, before a line of code is written.' },
  { n: '03', title: ['Design the', 'system'], text: 'Screens, roles and rules designed with you, so the software fits the people who will use it every day.' },
  { n: '04', title: ['Develop &', 'integrate'], text: 'Built in working increments and connected to the tools and data you already have.' },
  { n: '05', title: ['Test &', 'deploy'], text: 'Tested against real scenarios from your business, then launched with your team ready to use it.' },
  { n: '06', title: ['Improve &', 'support'], text: 'Your business keeps changing. The system is maintained, tuned and extended along with it.' },
];

export const LAYERS = [
  { name: 'Interface', tech: ['React', 'Tailwind CSS', 'Motion'], text: 'What your team and customers actually touch: fast, clear screens that work on a phone at the counter and a laptop at the desk.' },
  { name: 'Logic', tech: ['Node.js', 'Express', 'REST APIs'], text: 'Your business rules, written down once: who can do what, what needs approval, what happens next.' },
  { name: 'Automation', tech: ['Scheduled jobs', 'Webhooks', 'Notifications'], text: 'The repetitive work done without people: reminders sent, statuses updated, hand-offs triggered on time.' },
  { name: 'Data', tech: ['MongoDB', 'Backups', 'Role-based access'], text: 'One source of truth instead of five spreadsheets, with the right people seeing the right records.' },
  { name: 'Integrations', tech: ['Payments', 'Messaging & email', 'Third-party APIs'], text: 'Connections to the tools you already use, so information moves between them instead of being re-typed.' },
];

/* Concept lab — fictional sample data, clearly labelled in the UI. */
export const LAB = {
  events: {
    label: 'Events & Weddings', noun: 'event', stages: ['Enquiry', 'Quoted', 'Booked', 'Done'],
    seed: [['Sample Sangeet · 220 guests', 'Venue: to be confirmed', 0], ['Sample Reception', 'Quote sent', 1], ['Sample Corporate Dinner', 'Deposit received', 2]],
    more: ['Sample Engagement', 'Sample Haldi', 'Sample Product Launch', 'Sample Anniversary'],
    rules: [
      { id: 'a', on: 1, text: 'Remind us to follow up on the quote after 2 days', log: 'Quote follow-up reminder scheduled (+2 days)' },
      { id: 'b', on: 2, text: 'Block the date on the calendar and alert the team', log: 'Date blocked on calendar · team notified' },
      { id: 'c', on: 3, text: 'Send final invoice and ask for feedback', log: 'Final invoice generated · feedback request queued' },
    ],
  },
  clinic: {
    label: 'Healthcare & Wellness', noun: 'appointment', stages: ['Booked', 'Checked in', 'In session', 'Billed'],
    seed: [['Sample Client A · 10:30', 'Follow-up session', 0], ['Sample Client B · 11:15', 'First visit', 1], ['Sample Client C · 12:00', 'Package session 3 of 6', 2]],
    more: ['Sample Client D · 14:00', 'Sample Client E · 15:30', 'Sample Client F · 16:15', 'Sample Client G · 17:00'],
    rules: [
      { id: 'a', on: 0, text: 'Send a reminder message the evening before', log: 'Reminder queued for 6 pm the day before' },
      { id: 'b', on: 1, text: 'Notify the practitioner that the client has arrived', log: 'Practitioner notified · client in waiting area' },
      { id: 'c', on: 3, text: 'Create the invoice and update the package balance', log: 'Invoice created · package balance updated' },
    ],
  },
  retail: {
    label: 'Retail & Distribution', noun: 'order', stages: ['Ordered', 'Packed', 'Dispatched', 'Delivered'],
    seed: [['Sample Order #1 · 12 items', 'Phone order', 0], ['Sample Order #2 · 4 items', 'Chat order', 1], ['Sample Order #3 · 30 items', 'Distributor order', 2]],
    more: ['Sample Order #4 · 8 items', 'Sample Order #5 · 16 items', 'Sample Order #6 · 2 items', 'Sample Order #7 · 22 items'],
    rules: [
      { id: 'a', on: 1, text: 'Reduce stock and flag items running low', log: 'Stock updated · 2 items flagged as low' },
      { id: 'b', on: 2, text: 'Send dispatch details to the customer', log: 'Dispatch details sent to customer' },
      { id: 'c', on: 3, text: 'Record the delivery and update the customer ledger', log: 'Delivery recorded · ledger updated' },
    ],
  },
};
