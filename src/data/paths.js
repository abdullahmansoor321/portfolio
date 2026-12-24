export const paths = {
    bindery: [
        [
            "Question",
            "A new teammate asks, “Who signs off a release?” They’re inside the engineering workspace.",
        ],
        [
            "MiniLM",
            "The same embedding model used to index the wiki converts that question into a search vector.",
        ],
        [
            "pgvector",
            "The query ranks nearby chunks by cosine distance within the current workspace. Another team’s release guide stays out of the results.",
        ],
        [
            "Generation",
            "Gemini receives the retrieved passages as context. Groq provides a fallback if the primary request fails.",
        ],
        [
            "Citations",
            "The application checks the returned page references against the retrieved sources before presenting links.",
        ],
    ],
    "incident-dna": [
        [
            "Probe",
            "A health check returns HTTP 503. The monitor counts consecutive failures for that endpoint.",
        ],
        [
            "Incident",
            "When the configured threshold is reached, the service records the failure in PostgreSQL.",
        ],
        [
            "Queue",
            "A pending investigation job references the incident. The monitor can continue polling the endpoint.",
        ],
        [
            "Evidence",
            "A worker collects log lines around the detection time, keeping multi-line errors with their timestamp.",
        ],
        [
            "Report",
            "The agent proposes a likely cause and next steps for review. The health probe determines when the incident resolves.",
        ],
    ],
    cohesance: [
        [
            "Employee",
            "An employee notices that a check-out is missing from yesterday’s attendance.",
        ],
        [
            "Request",
            "They submit the missing entry for review rather than editing a recorded punch.",
        ],
        [
            "Manager",
            "Reporting relationships determine which approver can review the request.",
        ],
        [
            "Decision",
            "An Edge Function handles approval or rejection. A rejected request doesn’t become an attendance event.",
        ],
        [
            "Summary",
            "Approved time contributes to the workday summary using Pakistan time.",
        ],
    ],
    actordb: [
        [
            "Video",
            "Imagine looking for a sunset in a long video with no dialogue during the scene.",
        ],
        [
            "OpenCV",
            "The visual path samples video frames and retains their position in the video.",
        ],
        [
            "CLIP",
            "The image encoder converts each sampled frame into a vector. The text encoder can place a scene description in that same space.",
        ],
        [
            "ChromaDB",
            "The scene collection returns visual matches to a query such as “sunset over the water”.",
        ],
        [
            "Playback",
            "Selecting a result uses its timestamp to start playback near the matching scene.",
        ],
    ],
    "content-flow": [
        [
            "Editor",
            "An editor saves a news article as a draft while waiting for its cover image.",
        ],
        [
            "Identity",
            "The Express middleware verifies the Firebase ID token using cached public keys.",
        ],
        [
            "Access",
            "The API checks permissions for protected operations before modifying content.",
        ],
        [
            "Article",
            "The publishing flow associates media and categories with the post. The server sanitizes its content.",
        ],
        [
            "Feed",
            "Publishing makes the article available to readers through the paginated feed.",
        ],
    ],
    "cipher-chat": [
        [
            "Session",
            "Two people sign in. The server verifies the session cookie during each Socket.IO handshake.",
        ],
        [
            "Presence",
            "A connection updates the list of online contacts. The sender can see whether the recipient is connected.",
        ],
        [
            "Message",
            "The sender adds a picture to a message. The server uploads the image to Cloudinary.",
        ],
        [
            "Storage",
            "MongoDB keeps the conversation record with the image reference so the exchange survives a reconnect.",
        ],
        [
            "Delivery",
            "A connected recipient receives the message through Socket.IO. An offline recipient can retrieve the conversation later.",
        ],
    ],
    "task-tracker": [
        [
            "Filter",
            "Someone with several pages of tasks selects Overdue to see what needs attention.",
        ],
        ["User", "The server takes the owner ID from the authenticated session."],
        [
            "Query",
            "The database query combines ownership, due date and completion status so finished tasks stay out of this view.",
        ],
        [
            "Page",
            "The API returns a page of matching records. A separate request supplies totals across the account.",
        ],
        [
            "State",
            "Zustand tracks the visible tasks and pagination separately from summary counts.",
        ],
    ],
};
