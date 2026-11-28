# Figure 9: Activity Diagram — Meeting Lifecycle

```mermaid
flowchart TD
    START([▶ Start]) --> LAND["User visits Landing Page"]
    LAND --> AUTH{"Logged in?"}
    AUTH -- No --> LOGIN["Login / Register"]
    LOGIN --> HOME
    AUTH -- Yes --> HOME["Home Dashboard"]

    HOME --> ACTION{"User Action"}
    ACTION -- "Create Meeting" --> CREATE["Emit join-call\n(no existing room)"]
    ACTION -- "Join with Code" --> JOIN_CHECK["Emit join-call\n(existing room code)"]

    CREATE --> ADMIT["Server: admitParticipant\n→ isOwner = true\nRecord meeting history"]
    ADMIT --> ROOM_HOST["Host enters Meeting Room"]

    JOIN_CHECK --> HOST_HERE{"Room exists?"}
    HOST_HERE -- No --> WAIT_HOST["Callback: host not started yet\n→ show error"]
    WAIT_HOST --> HOME

    HOST_HERE -- Yes --> IDENTITY{"Is caller the host?"}
    IDENTITY -- Yes --> REJOIN["Host rejoin — direct admit\n(identity-based, skip queue)"]
    REJOIN --> ROOM_HOST

    IDENTITY -- No --> WAITING["Server: addToWaitingRoom\nCallback: pending=true\nClient shows spinner"]
    WAITING --> HOST_DECIDES{"Host decision"}
    HOST_DECIDES -- Approve --> APPROVED["Server: admitFromWaitingRoom\nemit join-approved\nClient enters room"]
    HOST_DECIDES -- Reject --> REJECTED["emit join-rejected\nClient returns home"]
    APPROVED --> ROOM_PART["Participant enters Meeting Room"]

    subgraph ROOM ["🎥 Active Meeting Room"]
        ROOM_HOST & ROOM_PART --> IN_MEET["In-Meeting Activities\n(video, chat, polls,\ntranscript, attendance)"]
        IN_MEET --> END_CHECK{"Meeting End Trigger"}
        END_CHECK -- "Host clicks End Meeting" --> END_HOST["emit meeting-ended\nto all in room\n+ all in waiting room"]
        END_CHECK -- "Host disconnects" --> END_DISC["emit meeting-dissolved\n(wasOwner=true path)"]
        END_CHECK -- "Last person leaves" --> END_LAST["Last-out path\n(participants.size===0)"]
    end

    END_HOST & END_DISC & END_LAST --> FINALIZE["meetingFinalizer\n(async pipeline)"]
    FINALIZE --> SAVE_ATT["Save Attendance to MongoDB"]
    SAVE_ATT --> SUMM_CHECK{"Transcript\n≥ 3 entries?"}
    SUMM_CHECK -- Yes --> SUMMARIZE["Call summarizer\n(OpenAI → JSON)"]
    SUMM_CHECK -- No --> SAVE_TRANS
    SUMMARIZE --> SAVE_TRANS["Save Transcript + Summary"]
    SAVE_TRANS --> SAVE_AI["Save Action Items"]
    SAVE_AI --> ROOMFREE["roomStore.deleteRoom\n(free memory)"]

    FINALIZE --> MODAL["Client: PostMeetingModal\n(show summary + action items)"]
    MODAL --> FINISH([⏹ End])
```
