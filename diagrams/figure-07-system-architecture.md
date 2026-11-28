# Figure 7: System Architecture Diagram

```mermaid
flowchart TD
    subgraph CLIENT ["🌐 Client Browser"]
        subgraph UI ["React SPA"]
            PAGES["Pages\n(landing, home, VideoMeet,\nhistory, analytics)"]
            HOOKS["Hooks\n(useWebRTC, useFaceAttendance,\nuseSpeechTranscription, useMeetingSocket)"]
            COMPS["Components\n(VideoGrid, Sidebar, EnrollmentModal,\nMeetingControls, PostMeetingModal)"]
        end

        FACEAPI["@vladmandic/face-api\n(TinyFaceDetector + FaceRecognitionNet)\n100% in-browser ML"]
        SPEECH["Browser SpeechRecognition API\n(live speech → text chunks)"]
        WEBRTC["RTCPeerConnection\n(P2P media — audio/video/screen)"]
        SOCKIO_C["Socket.IO Client"]
        AXIOS["Axios HTTP Client"]
    end

    subgraph SERVER ["⚙️ Node.js / Express Server"]
        REST["REST API\n(auth, meetings, attendance,\ntranscripts, actionItems)"]
        SOCKIO_S["Socket.IO Server\n(signaling, collab, attendance,\ntranscript handlers)"]
        ROOMSTORE["roomStore\n(in-memory: rooms,\nparticipants, transcripts,\nattendance tally)"]
        FINALIZER["meetingFinalizer\n(triggered on meeting end)"]
        SUMMARIZER["summarizer service\n(GPT-3.5 Turbo + keyword fallback)"]
        AUTH_MW["requireAuth middleware\n(token → user lookup)"]
        ACCESS_SVC["access.service\n(owner-or-participant authz)"]
    end

    subgraph EXTERNAL ["☁️ External Services"]
        MONGODB[("MongoDB Atlas\n6 Collections:\nUsers, Meetings, Faces,\nAttendances, Transcripts,\nActionItems")]
        OPENAI["OpenAI GPT-3.5 Turbo\n(JSON mode summarization)"]
        STUN["Google STUN Servers\n(ICE candidate discovery)"]
    end

    %% Client ↔ Server REST
    AXIOS -- "HTTP REST\n(Bearer token)" --> AUTH_MW --> REST
    REST -- "JSON responses" --> AXIOS

    %% Client ↔ Server WebSocket
    SOCKIO_C -- "WebSocket\n(Socket.IO events)" --> SOCKIO_S
    SOCKIO_S -- "emit events\n(roster, transcript, attendance)" --> SOCKIO_C

    %% Server internal
    SOCKIO_S --> ROOMSTORE
    SOCKIO_S --> FINALIZER
    FINALIZER --> SUMMARIZER
    REST --> ACCESS_SVC

    %% Server ↔ DB
    REST --> MONGODB
    FINALIZER --> MONGODB
    ACCESS_SVC --> MONGODB

    %% Server ↔ OpenAI
    SUMMARIZER -- "transcript text" --> OPENAI
    OPENAI -- "JSON summary" --> SUMMARIZER

    %% P2P (never touches server)
    WEBRTC -- "P2P Audio/Video/Screen\n(media bypasses server)" --> WEBRTC

    %% Client ↔ STUN
    WEBRTC -- "STUN binding request" --> STUN
    STUN -- "public IP/port" --> WEBRTC

    %% In-browser ML
    FACEAPI --> HOOKS
    SPEECH --> HOOKS
    HOOKS --> SOCKIO_C

    style CLIENT fill:#e8f4fd,stroke:#1a237e
    style SERVER fill:#e8f5e9,stroke:#1b5e20
    style EXTERNAL fill:#fff8e1,stroke:#f57f17
```
