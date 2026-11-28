# Figure 6: Work Breakdown Structure

```mermaid
flowchart TD
    ROOT["🏗️ Connectify AI\nMinor Project"]

    ROOT --> WP1["WP1\nProject Setup &\nInfrastructure"]
    ROOT --> WP2["WP2\nAuthentication &\nUser Management"]
    ROOT --> WP3["WP3\nVideo Calling\n(WebRTC)"]
    ROOT --> WP4["WP4\nIn-Meeting\nCollaboration"]
    ROOT --> WP5["WP5\nAI Attendance\n(Face Recognition)"]
    ROOT --> WP6["WP6\nAI Transcription &\nSummarization"]
    ROOT --> WP7["WP7\nReporting &\nAnalytics"]
    ROOT --> WP8["WP8\nTesting &\nDeployment"]

    WP1 --> T1_1["Monorepo scaffold\n(backend / frontend)"]
    WP1 --> T1_2["Express + Socket.IO\nserver setup"]
    WP1 --> T1_3["MongoDB Atlas\nconnection + Mongoose"]
    WP1 --> T1_4["CORS + health probe\nendpoint"]
    WP1 --> T1_5["React SPA setup\n(CRA + MUI + Router)"]

    WP2 --> T2_1["User model\n(bcrypt, token, expiry)"]
    WP2 --> T2_2["Register / Login\nREST endpoints"]
    WP2 --> T2_3["requireAuth\nmiddleware"]
    WP2 --> T2_4["AuthContext\n(React)"]
    WP2 --> T2_5["Protected route\nwrapper"]

    WP3 --> T3_1["Socket.IO signaling\n(offer/answer/ICE)"]
    WP3 --> T3_2["useWebRTC hook\n(RTCPeerConnection)"]
    WP3 --> T3_3["Lobby / waiting\nroom UI"]
    WP3 --> T3_4["VideoGrid &\nVideoTile components"]
    WP3 --> T3_5["Screen sharing\n(getDisplayMedia)"]

    WP4 --> T4_1["Chat module\n(Socket.IO + history)"]
    WP4 --> T4_2["Polls & Decisions\nmodule"]
    WP4 --> T4_3["Emoji reactions\n(rate-limited)"]
    WP4 --> T4_4["Hand raise\n(server-side toggle)"]
    WP4 --> T4_5["Participant roster\nbroadcast"]

    WP5 --> T5_1["face-api model\nloading (CDN)"]
    WP5 --> T5_2["EnrollmentModal\n(capture descriptor)"]
    WP5 --> T5_3["useFaceAttendance\nhook (10s tick)"]
    WP5 --> T5_4["Server tally\n(8s cooldown)"]
    WP5 --> T5_5["Live feed to host\n(30s ticker)"]

    WP6 --> T6_1["useSpeechTranscription\nhook (Web Speech API)"]
    WP6 --> T6_2["transcriptHandler\n(Socket.IO)"]
    WP6 --> T6_3["summarizer service\n(OpenAI + fallback)"]
    WP6 --> T6_4["meetingFinalizer\npipeline"]
    WP6 --> T6_5["ActionItem model\n& PATCH routes"]

    WP7 --> T7_1["access.service\n(owner-or-participant)"]
    WP7 --> T7_2["Attendance report\nREST endpoint"]
    WP7 --> T7_3["Transcript/Summary\nREST endpoint"]
    WP7 --> T7_4["Analytics dashboard\n(Recharts)"]
    WP7 --> T7_5["Meeting history\npage"]

    WP8 --> T8_1["Unit tests\n(auth, roomStore)"]
    WP8 --> T8_2["Integration tests\n(Socket.IO flows)"]
    WP8 --> T8_3["Render deployment\n(single web service)"]
    WP8 --> T8_4["SPA fallback\n(catch-all route)"]
    WP8 --> T8_5["Environment config\n(.env, dotenv)"]
```
