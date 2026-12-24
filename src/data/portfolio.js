import { projects as sourceProjects } from "./projects";
import { paths } from "./paths";

const details = {
  bindery: {
    category: "Knowledge tools",
    problem: "Team knowledge is scattered across documents. A useful answer needs to point back to the workspace and the page that supports it.",
    approach: "Bindery combines a nested wiki editor with background indexing and retrieval. Workspace membership scopes both document access and search results.",
  },
  "incident-dna": {
    category: "Monitoring",
    problem: "A failed health check tells an operator that something went wrong, but the evidence needed to understand the failure is often scattered across logs.",
    approach: "Incident DNA records failure windows, queues investigations and presents timestamped evidence alongside a reviewable report.",
  },
  cohesance: {
    title: "Cohesance HRMS",
    category: "Workforce",
    problem: "Attendance and reporting rules vary across teams. Manual corrections can leave managers with inconsistent records.",
    approach: "I designed and built an internal HR application around employee records, reporting lines, attendance policies and correction requests.",
  },
  actordb: {
    category: "Applied AI",
    problem: "Finding a moment in a long video means searching both spoken dialogue and visual scenes, including scenes without speech.",
    approach: "Our final-year team built two searchable indexes with timestamps and a playback interface. I implemented the video analysis pipeline and helped integrate the models.",
  },
  "content-flow": {
    title: "ContentFlow CMS",
    category: "Publishing",
    problem: "Editors need to manage drafts, media and published pages in one workspace while keeping the public feed consistent.",
    approach: "The application pairs a React editorial interface with an Express publishing API and persistent content records.",
  },
  "cipher-chat": {
    category: "Messaging",
    problem: "A chat interface needs to show who is online and keep conversations available when people reconnect.",
    approach: "CipherChat combines a React conversation view with a Socket.IO server and MongoDB message history.",
  },
  "task-tracker": {
    category: "Productivity",
    problem: "A long task list makes it difficult to see what is overdue and whether overall progress is improving.",
    approach: "Task Tracker Lite provides filtered, paginated lists and account-wide summaries in a React application.",
  },
};

const additional = [
  {
    id: "cinebook", title: "CineBook", category: "Booking",
    summary: "Cinema ticket booking with timed seat holds, checkout and QR tickets.",
    role: "Full-stack application",
    repo: "https://github.com/abdullahmansoor321/Cinebook",
    stack: ["Laravel", "PHP", "MySQL", "Blade", "Alpine.js", "Stripe", "Pest"],
    problem: "Several customers may choose the same seat while checkout is in progress. The booking flow needs a clear distinction between a temporary hold and a confirmed ticket.",
    approach: "CineBook models movies, showtimes, screens and seats alongside customer, staff and administrative workflows.",
    decisions: [
      ["Seat selection", "Customers choose seats for a showtime. Expiring holds allow seats to become available again when checkout is abandoned."],
      ["Payment and tickets", "The checkout flow uses Stripe and payment events to update bookings. Confirmed bookings produce email confirmations and QR tickets."],
      ["Operations", "Staff can check tickets at entry. Administrative screens cover showtime changes, cancellations and refunds, with queued jobs for background work."],
    ],
    steps: [["Browse","Choose a movie and showtime."],["Hold","Select seats for a temporary hold."],["Checkout","Complete the payment flow."],["Confirm","Receive the booking and QR ticket."],["Entry","Staff scan the ticket at the cinema."]],
  },
  {
    id: "salary", title: "Glassdoor Salary Predictor", category: "Applied AI",
    summary: "A salary estimation project using cleaned job data and regression models.",
    role: "Data preparation and modeling",
    repo: "https://github.com/abdullahmansoor321/Glassdoor-job-salary-predictor",
    stack: ["Python", "pandas", "scikit-learn", "Jupyter"],
    problem: "Job postings contain inconsistent salary and role information. The data must be cleaned before a model can learn from it.",
    approach: "The repository separates exploratory analysis, feature engineering and model experiments into notebooks, with a Python cleaning script.",
    decisions: [
      ["Prepare the data", "Clean job records and examine salary distributions before selecting features."],
      ["Compare models", "Separate notebooks explore linear regression, decision trees, random forests and gradient boosting."],
      ["Review results", "Compare model predictions against held-out observations to understand where estimates diverge."],
    ],
    steps: [["Clean","Prepare job records."],["Explore","Inspect salary distributions."],["Features","Prepare model inputs."],["Train","Compare regression models."],["Evaluate","Review prediction errors."]],
  },
  {
    id: "nest-starter", title: "NestJS Auth Starter", category: "Backend",
    summary: "A reusable NestJS API starter with user and administrative modules.",
    role: "Backend development",
    repo: "https://github.com/abdullahmansoor321/nest-auth-boilerplate",
    stack: ["NestJS", "TypeScript", "Prisma", "MongoDB", "Swagger"],
    problem: "New services often repeat the same account and user-management setup.",
    approach: "The starter organizes account, user and administrative features into NestJS modules with a shared data layer.",
    decisions: [
      ["Module boundaries", "Account, user and administrative routes live in separate modules to make the starter easier to extend."],
      ["Data access", "Prisma provides the shared database access layer."],
      ["API reference", "The project includes a generated API reference for exploring its endpoints."],
    ],
    steps: [["Request","An API request enters the application."],["Module","The relevant controller handles the route."],["Service","The service performs the requested operation."],["Data","Prisma accesses stored records."],["Response","The API returns the result."]],
  },
];

export const projects = [
  ...sourceProjects.map(p => ({
    ...p, ...details[p.id],
    repo: p.id === "actordb" ? null : p.repo,
    category: details[p.id]?.category.trim(),
    steps: paths[p.id],
  })),
  ...additional,
];
