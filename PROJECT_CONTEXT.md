# PROJECT_CONTEXT.md — Connectify AI

## 1. Project Title and Purpose
**Title:** Connectify AI — An AI-Enhanced Video Conferencing Platform  
**Purpose:** A full-stack web application for real-time video conferencing with AI-powered meeting intelligence features including live transcription, automated meeting summarization, face-recognition-based attendance tracking, in-meeting collaboration (chat, polls, reactions), and post-meeting analytics.

## 2. Problem Being Addressed
Existing video conferencing tools lack integrated AI-driven productivity features. Users must rely on separate tools for:
- Attendance tracking (manual registers)
- Meeting transcription (third-party services)
- Summarization and action item extraction (manual notes)
- Post-meeting analytics (no integrated solution)

Connectify AI consolidates these into a single platform, reducing context-switching and manual effort.

## 3. Proposed Solution
A browser-based video conferencing application with:
- Peer-to-peer WebRTC video/audio calls via native browser APIs
- Real-time collaboration (chat, polls, reactions, decisions)
- Browser-based speech-to-text live transcription (Web Speech API)
- AI-powered meeting summary generation (OpenAI GPT-3.5 Turbo with keyword-extraction fallback)
- Face-recognition-based attendance tracking using face-api.js (@vladmandic/face-api)
- Post-meeting reports: transcript summary, action items, attendance records, analytics dashboards

## 4. Target Users
- Remote teams conducting regular meetings
- Educational institutions tracking student attendance in online classes
- Managers needing automated meeting minutes and action item tracking
- Organizations seeking AI-enhanced productivity in virtual meetings

## 5. Major Features and Functionalities (Implemented)

| Feature | Status | Details |
|---|---|---|
| User Registration & Login | ✅ Implemented | Bcrypt password hashing, opaque session tokens (not JWT), 24-hour expiry, token rotation on re-login |
| Video/Audio Calling | ✅ Implemented | WebRTC peer-to-peer via native RTCPeerConnection, Socket.IO signaling |
| Screen Sharing | ✅ Implemented | Browser getDisplayMedia API, presence notification |
| Meeting Rooms | ✅ Implemented | Code-based rooms, host-creates-first model, waiting room with host approval/rejection |
| Guest Access | ✅ Implemented | Guests join with display name only; anti-impersonation checks against host identity |
| In-Meeting Chat | ✅ Implemented | Real-time text chat via Socket.IO, message history (last 200 messages, last 50 on join) |
| Emoji Reactions | ✅ Implemented | Whitelisted emoji set (8 emojis), rate-limited (3/second/socket) |
| Polls & Decisions | ✅ Implemented | Host-only poll creation (2–5 options), single-vote with switching, decision log |
| Hand Raising | ✅ Implemented | Server-side toggle, roster broadcast |
| Mic/Camera Controls | ✅ Implemented | Client media-state announcements, roster-reflected |
| Live Transcription | ✅ Implemented | Web Speech API (browser-side), entries broadcast to room, persisted at meeting end |
| AI Meeting Summary | ✅ Implemented | OpenAI GPT-3.5 Turbo (JSON mode), keyword-extraction fallback when API unavailable |
| Action Item Extraction | ✅ Implemented | AI-extracted from transcript, persisted, user can update status (open/done/dropped) |
| Face-Recognition Attendance | ✅ Implemented | @vladmandic/face-api (128-dim face descriptors), enrollment per meeting, periodic server-side tally (8s cooldown), 30s live feed to host |
| Attendance Reports | ✅ Implemented | Per-meeting report with verified/total checks and percentage |
| Attendance Analytics | ✅ Implemented | Client-side dashboard with Recharts charts |
| Meeting History | ✅ Implemented | User-specific history, 50-item limit |
| Post-Meeting Modal | ✅ Implemented | Displays summary, action items after meeting ends |
| Authorization & Access Control | ✅ Implemented | Token-based auth middleware, owner-or-participant access rules for reports |

## 6. Technology Stack

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| React | 19.2.8 | UI library (SPA) |
| React Router DOM | 6.30.6 | Client-side routing |
| MUI (Material UI) | 9.4.0 | UI component library |
| @mui/icons-material | 9.4.0 | Icon set |
| Emotion (@emotion/react, @emotion/styled) | 11.14.x | CSS-in-JS styling engine for MUI |
| Tailwind CSS | 3.4.19 | Utility-first CSS framework |
| Socket.IO Client | 4.8.3 | Real-time WebSocket communication |
| @vladmandic/face-api | 1.7.15 | Client-side face detection and recognition |
| Recharts | 3.10.1 | Data visualization (attendance analytics charts) |
| Axios | 1.20.0 | HTTP client for REST API calls |
| React Scripts (CRA) | 5.0.1 | Build tooling |
| Web Speech API | Browser-native | Live speech-to-text transcription |
| WebRTC (RTCPeerConnection) | Browser-native | Peer-to-peer video/audio |

### Backend
| Technology | Version | Purpose |
|---|---|---|
| Node.js | Runtime | Server runtime |
| Express | 5.2.1 | HTTP framework |
| Socket.IO | 4.8.3 | Real-time bidirectional communication |
| Mongoose | 9.9.4 | MongoDB ODM |
| MongoDB | Database | NoSQL document database |
| bcrypt | 6.0.0 | Password hashing (10 salt rounds) |
| OpenAI SDK | 7.27.0 | GPT-3.5 Turbo API for transcript summarization |
| dotenv | 17.4.2 | Environment variable management |
| cors | 2.8.6 | Cross-origin resource sharing |

### Deployment
- Backend deployed on **Render** (https://connectify-ai-rn3t.onrender.com)
- Frontend built as static SPA (Create React App production build)

## 7. System Architecture
- **Architecture Type:** Client-Server with P2P media
- **Frontend:** React SPA (single-page application) communicating via REST (Axios) and WebSocket (Socket.IO)
- **Backend:** Node.js/Express HTTP server + Socket.IO server on same HTTP instance
- **Database:** MongoDB (Mongoose ODM) with 6 collections
- **Media:** Peer-to-peer WebRTC — media never traverses the server; signaling only
- **AI Pipeline:** Backend-side; triggered at meeting finalization (post-meeting)

## 8. Frontend Architecture
- **Entry Point:** `index.js` → `App.js`
- **Routing:** React Router DOM with pages: Landing, Authentication, Home, Join, VideoMeet, History, AttendanceHistory, AttendanceAnalytics, NotFound
- **State Management:** React Context (AuthContext for auth state) + component-local state
- **Custom Hooks:**
  - `useMeetingSocket` — Socket.IO connection and meeting events
  - `useWebRTC` — Peer connection management
  - `useMediaStream` — Camera/microphone access
  - `useScreenShare` — Screen sharing lifecycle
  - `useMeetingCollab` — Chat, polls, decisions, reactions
  - `useFaceAttendance` — Face enrollment and verification
  - `useSpeechTranscription` — Web Speech API integration
  - `useAutoScroll` — UI scroll behavior
- **Key Components:**
  - `LobbyView` — Pre-join lobby with meeting code entry
  - `VideoGrid` + `VideoTile` — WebRTC video display
  - `MeetingControls` — Toolbar (mic, cam, screen share, hand raise, end)
  - `Sidebar` with panels: ChatPanel, ParticipantsPanel, PollsPanel, TranscriptPanel, AttendancePanel
  - `EnrollmentModal` — Face registration workflow
  - `ApprovalDialog` — Host approves/rejects join requests
  - `PostMeetingModal` — Summary display after meeting ends
  - `ReactionsOverlay` — Floating emoji animations
  - `ErrorBoundary` — React error boundary
  - `PageHeader` — Navigation header
- **Styling:** Combination of MUI components + Tailwind CSS utilities + Emotion CSS-in-JS
- **API Client:** Centralized Axios instance (`utils/apiClient.js`) with Bearer token injection
- **Auth Guard:** `withAuth` HOC wrapping protected routes

## 9. Backend Architecture
- **Entry Point:** `src/app.js`
- **Configuration:** `src/config.js` (environment variables, fail-fast on missing MONGO_URI)
- **REST Routes (Express):**
  - `POST /api/v1/users/register` — User registration
  - `POST /api/v1/users/login` — Login, returns session token
  - `GET /api/v1/users/me/history` — Authenticated user's meeting history
  - `POST /api/v1/users/me/history` — Record meeting in history
  - `GET /api/v1/transcripts/me/:meetingCode` — Get meeting summary + action items
  - `GET /api/v1/attendance/me` — Get hosted meetings' attendance
  - `GET /api/v1/action-items/me` — Get action items (filterable by status)
  - `PATCH /api/v1/action-items/:id` — Update action item status
  - `GET /api/health` — Health check
- **Socket.IO Events (real-time):**
  - Meeting: `join-call`, `approve-join`, `reject-join`, `end-meeting`, `media-state`, `toggle-hand`, `screen-share-started/stopped`, `disconnect`
  - Signaling: `signal` (SDP offers/answers, ICE candidates)
  - Chat: `chat-message` → `chat-received`
  - Reactions: `send-reaction` → `reaction-received`
  - Polls: `create-poll`, `vote-poll`, `add-decision`
  - Attendance: `register-face`, `verified-update`; server emits `live-attendance` every 30s
  - Transcript: `transcript-entry` → `transcript-received`
- **Middleware:** `requireAuth` (token gate), `asyncHandler` (promise error catching), `notFound`, `errorHandler`
- **Services:** `summarizer.js` (GPT + keyword fallback), `access.service.js` (authorization queries)

## 10. Database Design (MongoDB / Mongoose)

### Collections & Schemas

**User**
- `name` (String, required, trimmed)
- `username` (String, required, unique, lowercase, trimmed)
- `password` (String, bcrypt hash)
- `token` (String, indexed, nullable — session token)
- `tokenExpiresAt` (Date, nullable)
- Timestamps: `createdAt`, `updatedAt`

**Meeting**
- `user_id` (String, required — last joiner's username)
- `meetingCode` (String, required, indexed)
- `meetingOwner` (String, required — first creator's username, set on insert only)
- `date` (Date)
- Timestamps

**Transcript**
- `meetingCode` (String, required, unique)
- `owner` (String — meeting owner's login username)
- `ownerDisplayName` (String)
- `entries` (Array of { username, displayName, text, at })
- `summary` (Mixed — AI summary payload)
- Timestamps

**Attendance**
- `meetingCode` (String, required, unique)
- `meetingOwner` (String, required — login identity)
- `meetingOwnerDisplayName` (String)
- `startedAt` (Date)
- `endedAt` (Date)
- `participants` (Array of { username, displayName, totalChecks, verifiedChecks, percentage })
- Timestamps

**ActionItem**
- `meetingCode` (String, required, indexed)
- `task` (String, required)
- `assignedTo` (String, nullable)
- `status` (Enum: open/done/dropped, default: open)
- `dueDate` (Date, nullable)
- Timestamps

**Face**
- `username` (String, required, indexed)
- `meetingCode` (String, required)
- `descriptor` ([Number], 128-dimensional face descriptor)
- Compound unique index: `{ username, meetingCode }`
- Timestamps

## 11. Important APIs and Integrations
- **OpenAI GPT-3.5 Turbo:** Transcript summarization with structured JSON output. System prompt extracts title, summary, key points, action items, decisions. Falls back to keyword extraction if API key absent or call fails.
- **Web Speech API:** Browser-native speech recognition for live transcription.
- **WebRTC (native):** Peer-to-peer media connections.
- **@vladmandic/face-api:** TensorFlow.js-based face detection and 128-dimensional descriptor extraction for attendance.

## 12. Authentication and Security
- **Password Storage:** bcrypt with 10 salt rounds
- **Session Tokens:** 64-character hex (crypto.randomBytes(32)), stored in User document, 24-hour expiry
- **Token Rotation:** Re-login replaces previous token (single-session enforcement)
- **Auth Middleware:** Bearer token in Authorization header → DB lookup → attach user to request
- **Authorization:** Owner-or-participant access checks for transcripts, attendance, action items
- **Input Validation:** Server-side validation on all endpoints (R5 pattern) — client validation is UX only
- **CORS:** Origin whitelist from environment variable
- **Guest Anti-Impersonation:** Triple comparison preventing guests from using host's identity or display name
- **Rate Limiting:** Reaction rate limiting (3/second/socket), attendance cooldown (8 seconds)
- **Error Hygiene:** Never log passwords or face descriptors; never leak stack traces to client

## 13. Major Modules and Responsibilities

| Module | Responsibility |
|---|---|
| User Module | Registration, login, session management, meeting history |
| Meeting Module | Room lifecycle, host/guest management, waiting room, join/leave/end |
| Signaling Module | WebRTC SDP and ICE relay (opaque pass-through) |
| Chat Module | Real-time text messaging with history |
| Poll & Decision Module | Host-created polls with voting, decision logging |
| Reaction Module | Rate-limited emoji reactions broadcast |
| Transcript Module | Live speech-to-text collection and persistence |
| Attendance Module | Face enrollment, periodic verification tally, live feed to host |
| Summarizer Module | AI (GPT) and keyword-based transcript summarization |
| Access Service | Cross-collection authorization queries |
| Meeting Finalizer | End-of-meeting persistence pipeline (attendance → transcript → summary → action items) |
| Room Store | In-memory room state management (participants, messages, polls, transcripts, attendance) |

## 14. Data Flow and Application Workflow

1. **Registration/Login:** User registers → bcrypt hash stored → login returns session token
2. **Meeting Creation:** Host enters code on Join page → `join-call` event → server creates room (or room already exists) → host admitted → history recorded
3. **Participant Joining:** Participant enters code → waiting room → host sees `join-request` → approves/rejects → admitted participant receives room state (participants, messages, polls, transcripts)
4. **WebRTC Connection:** After admission, peers exchange SDP offers/answers and ICE candidates via `signal` events → direct P2P media flows
5. **In-Meeting Collaboration:** Chat messages, polls, reactions, hand raises — all through Socket.IO, server stores in room memory
6. **Live Transcription:** Browser Speech API → `transcript-entry` → server stores and broadcasts to others
7. **Face Attendance:** Enrollment modal → face descriptor to server → stored in Face collection → periodic verification checks tallied server-side
8. **Meeting End:** Host ends or all leave → `finalizeMeeting` runs → attendance saved → transcript saved → AI summary generated → action items extracted and saved → room deleted from memory
9. **Post-Meeting Access:** REST endpoints serve summary, action items, attendance to authorized users → analytics dashboard visualizes data

## 15. Testing Approach
- **No formal test suite** — the `package.json` test script outputs "Error: no test specified"
- Testing was done manually during development
- The codebase demonstrates defensive programming with server-side validation and error handling throughout

## 16. Deployment Architecture
- **Backend:** Deployed on Render (cloud hosting platform) at https://connectify-ai-rn3t.onrender.com
- **Frontend:** Static build (Create React App production build), served from any static hosting
- **Database:** MongoDB (cloud-hosted, MongoDB Atlas connection string visible in config)
- **Environment Variables:** PORT, MONGO_URI, ALLOWED_ORIGINS, NODE_ENV, OPENAI_API_KEY

## 17. Limitations and Future Improvements

### Actual Limitations
1. **No TURN/STUN server configuration** — WebRTC connections may fail behind restrictive NATs/firewalls
2. **In-memory room state** — All active meeting data is in server memory; server restart loses all active meetings
3. **No formal test suite** — No unit/integration/e2e tests
4. **Single-server architecture** — Cannot horizontally scale (Socket.IO rooms and room store are process-local)
5. **No file/media sharing** in chat
6. **Speech API browser dependency** — Web Speech API is Chrome-centric, limited cross-browser support
7. **No meeting recording** — No audio/video recording capability
8. **Face attendance requires camera** — Cannot work with camera-off participants
9. **GPT dependency for quality summaries** — Keyword fallback is significantly less useful
10. **No email notifications** — No email-based invites or reminders
11. **Frontend source code** not available in repository (only build output)

### Possible Future Improvements
1. Add TURN server (e.g., Twilio or self-hosted coturn) for NAT traversal
2. Implement Redis adapter for Socket.IO horizontal scaling
3. Add meeting recording with cloud storage
4. Implement comprehensive test suite (Jest + React Testing Library + Supertest)
5. Add file sharing in chat
6. Integrate alternative speech-to-text APIs (Google Cloud Speech, Whisper) for cross-browser support
7. Add email notifications and calendar integration
8. Implement meeting scheduling
9. Add breakout rooms
10. Add whiteboard/collaborative editing
11. Implement end-to-end encryption for media streams
