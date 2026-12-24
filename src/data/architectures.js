// Each edge is a connection between named components in the project’s design.
export const architectures = {
  hrms: {
    nodes: ["Employee UI", "Next.js app", "PostgreSQL", "Workday view", "Edge Functions", "Requests"],
    notes: ["Employee portal", "Workforce rules", "Supabase data", "Attendance totals", "Approval workflow", "Missing entries"],
    edges: ["AB", "BC", "BF", "FE", "EC", "CD"],
    caption: "Attendance requests pass through the application and approval workflow before the workday view reflects the stored record."
  },
  bindery: {
    nodes: ["Page editor", "Inngest", "MiniLM", "Answer + links", "Gemini / Groq", "pgvector"],
    notes: ["Workspace pages", "Background index", "Passage embeddings", "Source references", "Answer generation", "Passage storage"],
    edges: ["AB", "BC", "CF", "FE", "ED"],
    caption: "Saved pages are indexed in the background. Retrieved passages support generated answers and links back to the workspace."
  },
  "incident-dna": {
    nodes: ["HTTP monitor", "Incident log", "PostgreSQL", "Report view", "Agno / Groq", "Job worker"],
    notes: ["Health checks", "Failure windows", "Incidents and jobs", "Human review", "Suggested causes", "Timestamped evidence"],
    edges: ["AB", "BC", "CF", "FE", "ED"],
    caption: "Health checks create incident records. A separate worker gathers evidence for a report that a person reviews."
  },
  actordb: {
    nodes: ["Video input", "WhisperX", "OpenCV / CLIP", "Playback", "Search", "ChromaDB"],
    notes: ["Source video", "Aligned dialogue", "Sampled frames", "Timestamp seek", "Text or scene", "Vector indexes"],
    edges: ["AB", "AC", "BF", "CF", "EF", "FD"],
    caption: "Speech and frames are indexed along separate paths. Search results retain timestamps for playback."
  },
  "content-flow": {
    nodes: ["Editor", "React UI", "Express API", "Published feed", "MongoDB", "Cloudinary"],
    notes: ["Draft and publish", "Editorial workspace", "Content records", "Paginated reads", "Posts and pages", "Media storage"],
    edges: ["AB", "BC", "CE", "CF", "ED"],
    caption: "The editorial interface sends content to the API. MongoDB stores the content and Cloudinary handles uploaded media."
  },
  "cipher-chat": {
    nodes: ["Chat client", "Socket.IO", "Message API", "History view", "MongoDB", "Presence"],
    notes: ["Conversation UI", "Live events", "Message records", "Earlier messages", "Persistent history", "Online contacts"],
    edges: ["AB", "BC", "CE", "ED", "BF"],
    caption: "Live events update presence and conversations, while stored messages remain available when a participant returns."
  },
  "task-tracker": {
    nodes: ["Task view", "Express API", "MongoDB", "Zustand", "Statistics", "Page results"],
    notes: ["Filters and edits", "Task queries", "Task records", "Client state", "Account totals", "Paginated tasks"],
    edges: ["AB", "BC", "CF", "BE", "ED", "FD"],
    caption: "The API returns a filtered task page and account-wide statistics. Zustand keeps the two responses separate."
  },
};
