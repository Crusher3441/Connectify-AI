# Figure 4: Data Flow Diagram — Level 0 (Context Diagram)

```mermaid
graph LR
    USER(["👤 User\n(Registered / Guest)"])
    HOST(["Meeting Host"])
    OPENAI(["OpenAI API"])
    STUN(["🌐 Google STUN"])

    SYS[["⬛ Connectify AI\nSystem"]]

    USER -- "Login credentials\nMeeting join request\nChat / poll / reaction\nSpeech transcript\nFace descriptor" --> SYS
    SYS -- "Session token\nMeeting room state\nParticipant roster\nTranscript entries\nPost-meeting report" --> USER

    HOST -- "Approve/reject joins\nCreate polls\nEnd meeting" --> SYS
    SYS -- "Join requests queue\nLive attendance feed\nMeeting summary" --> HOST

    SYS -- "Transcript text\n(post-meeting)" --> OPENAI
    OPENAI -- "Structured JSON summary\n(title, keyPoints, actionItems)" --> SYS

    SYS -- "STUN binding request\n(ICE candidate discovery)" --> STUN
    STUN -- "Public IP / port\n(ICE candidate)" --> SYS
```
