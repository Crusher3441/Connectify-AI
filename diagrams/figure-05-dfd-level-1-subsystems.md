# Figure 5: Data Flow Diagram — Level 1 (Subsystems & Data Stores)

```mermaid
graph TD
    USER(["👤 User"])
    HOST(["👑 Host"])
    OPENAI(["🤖 OpenAI API"])

    subgraph DS ["Data Stores (MongoDB)"]
        D1[("D1: Users")]
        D2[("D2: Meetings")]
        D3[("D3: Faces")]
        D4[("D4: Attendances")]
        D5[("D5: Transcripts")]
        D6[("D6: ActionItems")]
    end

    subgraph P1 ["P1: Authentication"]
        P1A["Register / Login\nBcrypt + Token"]
    end

    subgraph P2 ["P2: Meeting Room\nManagement"]
        P2A["Create Room\nWaiting Room\nHost Approval"]
    end

    subgraph P3 ["P3: WebRTC\nSignaling"]
        P3A["Offer / Answer / ICE\nRelay (pure pass-through)"]
    end

    subgraph P4 ["P4: Collaboration"]
        P4A["Chat\nPolls\nReactions\nHand Raise"]
    end

    subgraph P5 ["P5: AI Attendance"]
        P5A["Face Enrollment\nVerification Tally\nLive Feed (30s)"]
    end

    subgraph P6 ["P6: Transcription"]
        P6A["Receive Speech Entries\nBroadcast to Room\nStore in Memory"]
    end

    subgraph P7 ["P7: Meeting Finalizer\n& Summarizer"]
        P7A["Save Attendance\nSummarize Transcript\nExtract Action Items"]
    end

    subgraph P8 ["P8: Reporting\n& Analytics"]
        P8A["Serve Reports\nAccess Control Check"]
    end

    USER -- "credentials" --> P1A --> D1
    D1 -- "user record" --> P1A -- "session token" --> USER

    USER -- "join-call event" --> P2A
    P2A -- "upsert meetingCode" --> D2
    P2A -- "roster / approval" --> HOST
    HOST -- "approve / reject / end" --> P2A

    USER -- "SDP / ICE" --> P3A -- "relayed SDP / ICE" --> USER

    USER -- "chat msg / reaction / poll vote" --> P4A -- "broadcast to room" --> USER

    USER -- "face descriptor (128-dim)" --> P5A --> D3
    USER -- "verified boolean (every 10s)" --> P5A
    P5A -- "live-attendance snapshot" --> HOST

    USER -- "transcript text" --> P6A -- "broadcast entry" --> USER

    P7A -- "triggered on meeting end" --> P7A
    P7A -- "attendance doc" --> D4
    P7A -- "transcript + summary" --> D5
    P7A -- "action items" --> D6
    P7A -- "transcript text" --> OPENAI -- "JSON summary" --> P7A

    USER -- "GET reports" --> P8A
    P8A -- "query" --> D4
    P8A -- "query" --> D5
    P8A -- "query" --> D6
    P8A -- "report data" --> USER
```
