    # Figure 2: Use Case Diagram — Guest User

    ```mermaid
    graph TD
        GU(["👤 Guest User"])

        subgraph JOIN ["Join Flow"]
            UC1["Enter Meeting Code"]
            UC2["Provide Display Name"]
            UC3["Wait for Host Approval"]
        end

        subgraph ROOM ["In-Meeting Actions"]
            UC4["Control Mic / Camera"]
            UC5["Share Screen"]
            UC6["Send Chat Message"]
            UC7["Raise / Lower Hand"]
            UC8["Send Emoji Reaction"]
            UC9["Vote on Poll"]
            UC10["View Live Transcript"]
            UC11["Leave Meeting"]
        end

        subgraph EXCL ["❌ Excluded Actions"]
            X1["Enroll Face for Attendance"]
            X2["Approve / Reject Join Requests"]
            X3["Create Polls"]
            X4["End Meeting for All"]
            X5["View Post-Meeting Reports"]
        end

        GU --> UC1 --> UC2 --> UC3
        GU --> UC4
        GU --> UC5
        GU --> UC6
        GU --> UC7
        GU --> UC8
        GU --> UC9
        GU --> UC10
        GU --> UC11

        GU -. "denied by server" .-> X1
        GU -. "denied by server" .-> X2
        GU -. "denied by server" .-> X3
        GU -. "denied by server" .-> X4
        GU -. "denied by server" .-> X5

        style X1 fill:#fdd,stroke:#c00
        style X2 fill:#fdd,stroke:#c00
        style X3 fill:#fdd,stroke:#c00
        style X4 fill:#fdd,stroke:#c00
        style X5 fill:#fdd,stroke:#c00
    ```
