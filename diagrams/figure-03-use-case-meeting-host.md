# Figure 3: Use Case Diagram — Meeting Host

```mermaid
graph TD
    HOST(["👑 Meeting Host\n(Registered User)"])

    subgraph INHERIT ["All Registered User Actions"]
        RALL["(inherits all Registered User use cases)"]
    end

    subgraph HOST_EXCL ["Host-Exclusive Actions"]
        HC1["Create / Start Meeting Room"]
        HC2["Approve Join Request"]
        HC3["Reject Join Request"]
        HC4["Create Poll"]
        HC5["End Meeting for All"]
        HC6["View Live Attendance Feed\n(every 30 seconds)"]
        HC7["Host Reconnect / Rejoin\n(identity-based, skip waiting room)"]
    end

    subgraph GUARD ["Server-Side Host Guards"]
        G1["ownerSocketId check on\napprove-join / reject-join"]
        G2["ownerSocketId check on\nend-meeting"]
        G3["hostIdentity check on\nroom creation"]
        G4["live-attendance emitted\nonly to ownerSocketId"]
    end

    HOST --> INHERIT
    HOST --> HC1
    HOST --> HC2
    HOST --> HC3
    HOST --> HC4
    HOST --> HC5
    HOST --> HC6
    HOST --> HC7

    HC2 -. "guarded by" .-> G1
    HC3 -. "guarded by" .-> G1
    HC5 -. "guarded by" .-> G2
    HC1 -. "guarded by" .-> G3
    HC6 -. "guarded by" .-> G4

    style HOST_EXCL fill:#e8f4fd,stroke:#1a237e
    style GUARD fill:#fff8e1,stroke:#f57f17
```
