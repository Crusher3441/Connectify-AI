# Figure 1: Use Case Diagram — Registered User

```mermaid
graph TD
    RU(["👤 Registered User"])

    subgraph AUTH ["Authentication"]
        UC1["Register Account"]
        UC2["Login"]
        UC3["Logout"]
    end

    subgraph MEET ["Meeting Management"]
        UC4["Create Meeting"]
        UC5["Join Meeting with Code"]
        UC6["View Meeting History"]
    end

    subgraph ROOM ["In-Meeting Actions"]
        UC7["Control Mic / Camera"]
        UC8["Share Screen"]
        UC9["Send Chat Message"]
        UC10["Raise / Lower Hand"]
        UC11["Send Emoji Reaction"]
        UC12["Vote on Poll"]
        UC13["Log Decision"]
        UC14["Enroll Face for Attendance"]
        UC15["View Live Transcript"]
        UC16["Leave Meeting"]
    end

    subgraph REPORT ["Post-Meeting Reports"]
        UC17["View Attendance Report"]
        UC18["View Transcript Summary"]
        UC19["View Analytics Dashboard"]
        UC20["Manage Action Items"]
    end

    RU --> UC1
    RU --> UC2
    RU --> UC3
    RU --> UC4
    RU --> UC5
    RU --> UC6
    RU --> UC7
    RU --> UC8
    RU --> UC9
    RU --> UC10
    RU --> UC11
    RU --> UC12
    RU --> UC13
    RU --> UC14
    RU --> UC15
    RU --> UC16
    RU --> UC17
    RU --> UC18
    RU --> UC19
    RU --> UC20
```
