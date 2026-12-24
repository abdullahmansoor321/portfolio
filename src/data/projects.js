export const projects = [
  {
    "id": "bindery",
    "title": "Bindery",
    "summary": "A team wiki that answers questions with citations from the current workspace.",
    "role": "Full-stack development and retrieval pipeline",
    "stack": [
      "Next.js",
      "TypeScript",
      "Supabase",
      "Prisma",
      "Inngest",
      "pgvector",
      "MiniLM",
      "Gemini",
      "Groq"
    ],
    "repo": "https://github.com/abdullahmansoor321/Bindery",
    "decisions": [
      [
        "Move a page without breaking the tree",
        "Owners, editors and viewers share nested documents. Server actions check membership and role before changes. Moving a page requires checking its ancestry so it can’t become its own descendant."
      ],
      [
        "Index after the edit",
        "A save triggers background work in Inngest. The indexing pipeline splits the document into passages, embeds them with MiniLM and stores vectors with workspace and page IDs in PostgreSQL. The editor doesn’t have to wait for inference."
      ],
      [
        "Keep answers traceable",
        "Ask the Wiki embeds a question with the same model. A workspace filter limits the pgvector cosine search before passages reach Gemini or the Groq fallback. Citation IDs are checked against the retrieved sources so readers can return to the original pages."
      ]
    ]
  },
  {
    "id": "incident-dna",
    "title": "Incident DNA",
    "summary": "An HTTP monitor that connects failed health checks to log evidence and investigation reports.",
    "role": "Backend, investigation workflow and dashboard",
    "stack": [
      "Python",
      "FastAPI",
      "HTTPX",
      "PostgreSQL",
      "Docker",
      "Agno",
      "Groq"
    ],
    "repo": "https://github.com/abdullahmansoor321/Incident-DNA",
    "decisions": [
      [
        "Recognize a failure",
        "A configurable monitor probes a health endpoint, distinguishing transport errors from an unhealthy HTTP response. Consecutive failures open an incident. Recovery closes it, preserving the failure window."
      ],
      [
        "Separate monitoring from investigation",
        "PostgreSQL stores incidents and investigation jobs. A worker claims pending work and can reclaim stale jobs. This keeps a slow investigation out of the probe loop and gives the dashboard a durable history."
      ],
      [
        "Give the investigator evidence",
        "The worker collects timestamped log entries around the incident and keeps a bounded window so a long-running service doesn’t flood the prompt. An Agno agent uses Groq to suggest a probable cause and corrective steps. A person reviews the report and decides what to change."
      ]
    ]
  },
  {
    "id": "cohesance",
    "title": "Cohesance",
    "summary": "An HR system for managing reporting lines, attendance rules and missing time entries.",
    "role": "Database design, business rules and application",
    "stack": [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Edge Functions"
    ],
    "repo": "https://github.com/abdullahmansoor321/HRMS",
    "decisions": [
      [
        "Model authority separately",
        "The directory connects employees to teams and job titles. Configurable reporting relationships describe who reports to whom, while role assignments control access to administrative actions."
      ],
      [
        "Interpret the clock",
        "Attendance depends on the applicable employee or team policy, core hours and calendar exceptions. Aggregating in Pakistan time keeps records near midnight on the correct workday."
      ],
      [
        "Correct a missed punch",
        "An employee can request a missing entry and follow its status. Approval actions run through Supabase Edge Functions so the decision and its effect on attendance are handled outside the browser."
      ]
    ]
  },
  {
    "id": "actordb",
    "title": "ActorDB",
    "summary": "Search a video by what someone said or what appeared on screen, then jump to the moment.",
    "role": "Collaborative final-year project · Video analysis and model integration",
    "stack": [
      "Python",
      "WhisperX",
      "Sentence Transformers",
      "CLIP",
      "OpenCV",
      "ChromaDB",
      "Streamlit",
      "Docker"
    ],
    "repo": null,
    "decisions": [
      [
        "Give speech a time address",
        "I implemented the video analysis pipeline and helped integrate the models. WhisperX transcribes and aligns speech, then Sentence Transformers converts dialogue into vectors associated with times in the original video."
      ],
      [
        "Search pixels with words",
        "The visual path samples frames with OpenCV and embeds them with CLIP. A written scene description can be compared to those frame vectors even when nobody in the scene speaks."
      ],
      [
        "Return to playback",
        "Separate ChromaDB collections hold speech and scene embeddings. The Streamlit interface uses the timestamp of a match to set the player’s start time. The project also exposes a command-line workflow."
      ]
    ]
  },
  {
    "id": "content-flow",
    "title": "ContentFlow",
    "summary": "A publishing workspace for managing news, blog posts and standalone pages.",
    "role": "Editorial frontend and publishing API",
    "stack": [
      "React",
      "Express",
      "MongoDB",
      "Firebase Auth",
      "Cloudinary"
    ],
    "repo": "https://github.com/abdullahmansoor321/Content-Flow-CMS",
    "decisions": [
      [
        "Draft before publishing",
        "Editors organize articles with categories and tags, prepare drafts and publish into a paginated feed. Standalone pages have a separate editing flow. Cloudinary handles uploads and the server sanitizes post content."
      ],
      [
        "Verify identity at the API",
        "The Express middleware checks Firebase ID tokens against a cached set of public signing keys. Role checks then restrict administrative operations such as managing other users."
      ]
    ]
  },
  {
    "id": "cipher-chat",
    "title": "CipherChat",
    "summary": "One-to-one messaging with online presence, shared images and persistent history.",
    "role": "Chat interface, API and socket lifecycle",
    "stack": [
      "React",
      "Node.js",
      "Express",
      "Socket.IO",
      "MongoDB",
      "JWT",
      "Arcjet",
      "Cloudinary"
    ],
    "repo": "https://github.com/abdullahmansoor321/Cipher-Chat",
    "decisions": [
      [
        "Identify the connection",
        "Socket middleware verifies a JWT from the handshake cookie before associating the connection with a user. Connect and disconnect events update a map that drives the online contacts list."
      ],
      [
        "Keep a durable conversation",
        "The message controller stores text and Cloudinary image references in MongoDB and delivers new messages to connected recipients through Socket.IO. Conversation history remains available after reconnecting. Arcjet adds bot detection, shielding and rate limits to the API."
      ]
    ]
  },
  {
    "id": "task-tracker",
    "title": "Task Tracker Lite",
    "summary": "A focused task manager that keeps priorities, due dates and overdue work in view.",
    "role": "Full-stack application",
    "stack": [
      "React",
      "Vite",
      "Zustand",
      "Express",
      "MongoDB",
      "Mongoose",
      "JWT"
    ],
    "repo": "https://github.com/abdullahmansoor321/Task-Tracker-Lite",
    "decisions": [
      [
        "Scope every list",
        "The API reads the user from an authenticated cookie session. Task queries include the user ID alongside status filters and pagination so each view fetches only the relevant records. Compound indexes pair the owner with status or due date. Tasks also carry a category and priority."
      ],
      [
        "Count beyond the visible page",
        "Zustand holds the current page and summary data separately. A statistics endpoint counts pending, completed and overdue tasks across the account, so changing pages doesn’t change the progress figure."
      ]
    ]
  }
];
