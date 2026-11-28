# Figure 12: ER Diagram — Database Entity Relationships

```mermaid
erDiagram

    USER {
        ObjectId _id PK
        string username UK "lowercase, unique"
        string password "bcrypt hash (10 rounds)"
        string token "64-char hex, indexed"
        Date tokenExpiresAt "24-hour expiry"
    }

    MEETING {
        ObjectId _id PK
        string meetingCode "indexed"
        string meetingOwner "login username"
        ObjectId user_id FK "ref: User"
        Date date
    }

    FACE {
        ObjectId _id PK
        string username FK "ref: User.username"
        string meetingCode FK "ref: Meeting.meetingCode"
        number[] descriptor "Float32Array[128] — face embedding"
    }

    ATTENDANCE {
        ObjectId _id PK
        string meetingCode UK "ref: Meeting.meetingCode"
        string meetingOwner "login username"
        object[] participants "embedded array"
        Date createdAt
    }

    ATTENDANCE_PARTICIPANT {
        string username "login identity"
        number totalChecks "server-counted"
        number verifiedChecks "server-counted"
        number percentage "computed on save"
    }

    TRANSCRIPT {
        ObjectId _id PK
        string meetingCode UK "ref: Meeting.meetingCode"
        string owner "login username"
        object[] entries "embedded array"
        Mixed summary "AI or fallback JSON"
        Date createdAt
    }

    TRANSCRIPT_ENTRY {
        string username "display name"
        string identity "login identity"
        string text "capped at 400 chars"
        string at "ISO timestamp"
    }

    ACTIONITEM {
        ObjectId _id PK
        string meetingCode FK "ref: Meeting.meetingCode"
        string task "action item text"
        string assignedTo "optional"
        string status "open | done | dropped"
        string source "ai | manual"
        Date dueDate "optional"
        Date createdAt
    }

    %% Relationships
    USER ||--o{ MEETING     : "creates/joins (meetingOwner)"
    USER ||--o{ FACE        : "has descriptor per meeting"
    MEETING ||--o| ATTENDANCE  : "has one (via meetingCode)"
    MEETING ||--o| TRANSCRIPT  : "has one (via meetingCode)"
    MEETING ||--o{ ACTIONITEM  : "has many (via meetingCode)"
    FACE }o--|| MEETING     : "per meeting (compound unique)"
    ATTENDANCE ||--|{ ATTENDANCE_PARTICIPANT : "embeds"
    TRANSCRIPT ||--|{ TRANSCRIPT_ENTRY       : "embeds"
```
