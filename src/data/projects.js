export const projects = [
  {
    id: "hrms", title: "Enterprise HRMS", category: "Workforce",
    summary: "A modular workforce platform for employee records, reporting hierarchies, attendance policies and missing-entry approvals.",
    role: "Full-stack development and database design",
    repo: "https://github.com/abdullahmansoor321/HRMS",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Edge Functions"],
    problem: "Attendance rules differ by employee and team. HR needs a consistent record of who reports to whom, which policy applies and how a missing entry is corrected.",
    approach: "The platform models employees, teams, reporting relationships and attendance policies in PostgreSQL. Next.js presents the directory and attendance views, while Supabase supports data access and approval workflows.",
    contribution: "I designed the data model and implemented the workforce workflows. At ARYTECH, I also owned an internal HRMS from its entity relationship diagram through cloud VM deployment.",
    decisions: [
      ["Separate reporting lines from roles", "An employee’s manager and administrative role serve different purposes. Keeping reporting relationships separate from role assignments makes changes to the organization easier to represent."],
      ["Calculate the correct workday", "Attendance aggregation accounts for Pakistan time, the applicable policy and exception calendars. This keeps entries around midnight associated with the intended workday."],
      ["Capture attendance context", "Location and network conditions can be checked for attendance entries. The recorded context helps the workflow apply the relevant policy."],
      ["Review missing entries", "A missing punch becomes a request that can be approved or rejected. Supabase Edge Functions handle the decision and its effect on the attendance record."]
    ],
    steps: [
      ["Employee", "An employee submits a missing attendance entry for review."],
      ["Policy", "The workday and applicable attendance rules provide context."],
      ["Approval", "The designated reviewer decides on the request."],
      ["Record", "The approval workflow updates the attendance record."],
      ["Summary", "The workday view reflects the resulting attendance."]
    ],
  },
  {
    id: "bindery", title: "Bindery", category: "Knowledge tools",
    summary: "A multi-workspace knowledge base with nested pages and retrieval-augmented answers linked to their source documents.",
    role: "Full-stack development and retrieval pipeline",
    repo: "https://github.com/abdullahmansoor321/Bindery",
    stack: ["Next.js", "TypeScript", "Prisma", "Supabase", "Inngest", "MiniLM", "pgvector", "Gemini", "Groq"],
    problem: "A team’s knowledge is spread across nested documents. A useful assistant must retrieve the relevant passages from the right workspace and give readers a way back to the source.",
    approach: "Bindery combines a document editor and workspace hierarchy with event-driven indexing. Inngest runs the indexing work, MiniLM produces embeddings and PostgreSQL with pgvector stores searchable passages.",
    contribution: "I built the workspace and page workflows alongside the retrieval pipeline, including background indexing and source-linked answers.",
    decisions: [
      ["Keep editing responsive", "A document save schedules indexing in the background. Passage creation and embedding can take place after the edit has been saved."],
      ["Scope retrieval to the workspace", "Stored passages carry workspace and page identifiers. Cosine retrieval is limited to the current workspace before context is passed to the language model."],
      ["Preserve source references", "Gemini generates an answer from retrieved passages, with Groq as a fallback. Returned references are checked against the retrieved pages so readers can inspect the source."],
      ["Maintain the page tree", "Moving a page requires checking its ancestry to prevent a cycle in the nested document structure."]
    ],
    steps: [
      ["Question", "A reader asks a question within a workspace."],
      ["Embed", "MiniLM converts the question to a vector."],
      ["Retrieve", "pgvector ranks passages from that workspace."],
      ["Generate", "Gemini or the Groq fallback receives the retrieved context."],
      ["Cite", "The answer links back to the matching pages."]
    ],
  },
  {
    id: "incident-dna", title: "Incident DNA", category: "Monitoring",
    summary: "A Dockerized FastAPI platform that connects application health checks to incident records and evidence-based investigation reports.",
    role: "Backend, monitoring workflow and dashboard",
    repo: "https://github.com/abdullahmansoor321/Incident-DNA",
    stack: ["Python", "FastAPI", "HTTPX", "PostgreSQL", "Docker", "Agno", "Groq"],
    problem: "A failed health check identifies a symptom. Understanding the event also requires the failure window, relevant log entries and a record of the investigation.",
    approach: "A configurable HTTP monitor records failures and recovery. PostgreSQL stores incidents and investigation jobs, and a separate worker assembles timestamped evidence for an agent-generated report.",
    contribution: "I built the monitoring and investigation workflow, persistence layer and dashboard that presents incident history and reports.",
    decisions: [
      ["Record a failure window", "The monitor distinguishes an unsuccessful response from a transport failure and tracks consecutive failures before opening an incident."],
      ["Keep investigation separate", "A background worker processes pending investigation jobs so the health-check loop can continue while a report is prepared."],
      ["Keep evidence bounded", "The investigation uses timestamped, deduplicated log entries around the incident. The Agno/Groq agent suggests a probable cause and corrective actions for human review."]
    ],
    steps: [
      ["Probe", "The monitor receives an unhealthy response."],
      ["Incident", "The failure window is recorded in PostgreSQL."],
      ["Job", "An investigation job is queued for the worker."],
      ["Evidence", "The worker collects relevant timestamped log entries."],
      ["Report", "A reviewer receives a probable cause and suggested actions."]
    ],
  },
  {
    id: "actordb", title: "ActorDB", category: "Applied AI",
    summary: "A collaborative video search tool that finds spoken dialogue or visual scenes and seeks to the matching timestamp.",
    role: "Final-year team project · Video analysis and model integration",
    repo: null,
    stack: ["Python", "WhisperX", "Sentence Transformers", "CLIP", "OpenCV", "ChromaDB", "Streamlit", "Docker"],
    problem: "Finding a moment in a long video can require searching dialogue and visual content independently. A scene may contain no spoken words at all.",
    approach: "ActorDB builds timestamped indexes for speech and sampled frames. Text and visual embeddings are stored in ChromaDB, and matching results can open the video near the corresponding moment.",
    contribution: "I implemented the video analysis pipeline and helped integrate WhisperX and CLIP with the team’s application. The project includes command-line and graphical interfaces.",
    decisions: [
      ["Index speech with timestamps", "WhisperX aligns transcribed speech to the video. Sentence Transformers represents dialogue as vectors associated with those times."],
      ["Index scenes independently", "OpenCV samples frames and CLIP embeds them into a space that can be queried with a scene description."],
      ["Connect search to playback", "The Streamlit interface uses the timestamp attached to a result to seek within the video. Speech and scene indexes remain separate."]
    ],
    steps: [
      ["Video", "The pipeline reads the input video."],
      ["Speech", "WhisperX aligns dialogue and text embeddings capture its meaning."],
      ["Frames", "OpenCV and CLIP produce visual embeddings."],
      ["Index", "ChromaDB stores vectors with timestamps."],
      ["Playback", "A search result opens the matching moment."]
    ],
  },
  {
    id: "content-flow", title: "ContentFlow CMS", category: "Publishing",
    summary: "A React and Express publishing workspace for news, blog posts and standalone pages, with media uploads and paginated feeds.",
    role: "Full-stack publishing application",
    repo: "https://github.com/abdullahmansoor321/Content-Flow-CMS",
    stack: ["React", "Express", "MongoDB", "Firebase Auth", "Cloudinary"],
    problem: "Editors need to prepare drafts, organize content and publish pages without losing track of media or the public feed.",
    approach: "The React interface manages editorial workflows. An Express API stores posts, pages, categories and tags in MongoDB, while Cloudinary handles media uploads.",
    contribution: "I developed the publishing interface and API workflows for drafts, publication, content organization and administration.",
    decisions: [
      ["Model posts and pages", "Posts carry categories and tags for discovery. Standalone pages have their own editing flow."],
      ["Separate media from content", "Cloudinary stores uploaded media and the application keeps references alongside the content record."],
      ["Page the public feed", "Published posts are returned in pages, keeping the feed independent of the editor’s draft state."]
    ],
    steps: [
      ["Draft", "An editor creates or updates a draft."],
      ["Media", "The editor adds a cover image and selects categories."],
      ["Save", "The API persists the content and its media references."],
      ["Publish", "The post becomes available in the published feed."],
      ["Read", "Readers request the next page of published posts."]
    ],
  },
  {
    id: "cipher-chat", title: "CipherChat", category: "Messaging",
    summary: "A real-time MERN messaging application with online presence, image sharing and persistent conversation history.",
    role: "Chat interface, API and real-time messaging",
    repo: "https://github.com/abdullahmansoor321/Cipher-Chat",
    stack: ["React", "Node.js", "Express", "Socket.IO", "MongoDB", "JWT", "Cloudinary", "Arcjet"],
    problem: "A messaging interface needs to reflect who is online while keeping a conversation available after a participant disconnects.",
    approach: "React renders contacts and conversations. Socket.IO delivers live events, MongoDB stores message history and Cloudinary stores shared images.",
    contribution: "I built the conversation interface, message API and connection lifecycle for presence and delivery.",
    decisions: [
      ["Track presence", "Connection and disconnection events update the online contacts shown in the interface."],
      ["Persist messages", "Text and image references are stored with the conversation so history can be retrieved after a reconnect."],
      ["Deliver live updates", "Socket.IO sends new messages to connected recipients. The stored history remains the source for later visits."]
    ],
    steps: [
      ["Connect", "A participant opens the messaging application."],
      ["Presence", "The contacts view reflects the live connection."],
      ["Compose", "The sender writes a message or adds an image."],
      ["Store", "The message and any image reference are persisted."],
      ["Deliver", "Connected recipients receive the new message."]
    ],
  },
  {
    id: "task-tracker", title: "Task Tracker Lite", category: "Productivity",
    summary: "A full-stack task manager with priorities, categories, due dates, server-side pagination and overdue statistics.",
    role: "Full-stack application",
    repo: "https://github.com/abdullahmansoor321/Task-Tracker-Lite",
    stack: ["React", "Vite", "Zustand", "Express", "MongoDB", "Mongoose", "JWT"],
    problem: "A task list becomes hard to navigate when overdue work and priorities are scattered across many pages.",
    approach: "The React application requests filtered pages from an Express API. MongoDB stores each user’s tasks, and a separate statistics response summarizes progress across the account.",
    contribution: "I implemented the task workflows, paginated API and Zustand state for filters, lists and summary statistics.",
    decisions: [
      ["Filter on the server", "Status, due date and ownership constrain the task query before pagination. Task records also include priority and category."],
      ["Separate totals from pages", "The statistics endpoint counts pending, completed and overdue tasks across the account, keeping totals stable as the visible page changes."],
      ["Keep state predictable", "Zustand holds the current task page separately from summary data so list updates can refresh the appropriate view."]
    ],
    steps: [
      ["Filter", "The user selects an overdue task view."],
      ["Query", "The API requests matching tasks for that user."],
      ["Page", "The server returns one page of results."],
      ["Summary", "The statistics endpoint supplies account-wide totals."],
      ["Render", "Zustand updates the list and summary independently."]
    ],
  },
];
