# Figure 10: Activity Diagram — Face Attendance Workflow

```mermaid
flowchart TD
    START([▶ User joins Meeting Room]) --> GUEST_CHECK{"Is Guest?"}
    GUEST_CHECK -- Yes --> SKIP["Skip enrollment\n(guests excluded by design)\nServer enforces this too"]
    SKIP --> FINISH_GUEST([⏹ No attendance tracked])

    GUEST_CHECK -- No --> LOAD_MODELS["loadFaceModels()\n(TinyFaceDetector +\nFaceLandmark68Net +\nFaceRecognitionNet)\n~6 MB from CDN — single-flight cache"]

    LOAD_MODELS --> ENROLL_MODAL["EnrollmentModal appears\n(live webcam preview)"]

    ENROLL_MODAL --> USER_CHOICE{"User choice"}
    USER_CHOICE -- "Skip" --> SKIP2["No attendance for this session"]
    SKIP2 --> FINISH_SKIP([⏹ Not tracked])

    USER_CHOICE -- "Capture my face" --> CAPTURE["captureFrame(video)\n→ drawImage to canvas\nCheck luma ≥ 8\n(reject dark/blank frames)"]
    CAPTURE --> DETECT_ENROLL["faceapi.detectSingleFace\n→ withFaceLandmarks\n→ withFaceDescriptor\n→ Float32Array[128]"]
    DETECT_ENROLL --> FACE_FOUND{"Face detected?"}
    FACE_FOUND -- No --> RETRY["Show error\nAsk user to retry"]
    RETRY --> ENROLL_MODAL

    FACE_FOUND -- Yes --> EMIT_REG["emit register-face\n{ descriptor: Array[128] }"]
    EMIT_REG --> SERVER_VALIDATE{"Server validates:\n- Not guest\n- Array length = 128\n- All values finite"}
    SERVER_VALIDATE -- Invalid --> ERR["callback: { ok: false }"]
    ERR --> RETRY

    SERVER_VALIDATE -- Valid --> UPSERT["Face.findOneAndUpdate\n{ username, meetingCode }\n{ descriptor }\n{ upsert: true }"]
    UPSERT --> ENROLLED["Enrolled ✅\nenrolledDescriptor stored\nin React state"]

    ENROLLED --> TICK_LOOP["useFaceAttendance hook:\nsetInterval(tick, 10000)\n← runs every 10 seconds"]

    subgraph TICK ["🔄 10-Second Verification Tick"]
        T1["captureFrame(videoRef, streamRef)\nCheck luma ≥ 8"]
        T2["faceapi.detectSingleFace\n→ withFaceLandmarks\n→ withFaceDescriptor"]
        T3{"Face detected?"}
        T4["euclideanDistance(\n  detection.descriptor,\n  enrolledDescriptor\n)"]
        T5{"distance ≤ 0.6\n(MATCH_THRESHOLD)?"}
        T6["verified = true"]
        T7["verified = false"]
        T8["emit verified-update\n{ verified: boolean }"]
        T9["setMatchState\n('verified' | 'unverified')"]

        T1 --> T2 --> T3
        T3 -- No --> T7
        T3 -- Yes --> T4 --> T5
        T5 -- Yes --> T6
        T5 -- No --> T7
        T6 & T7 --> T8 --> T9
    end

    TICK_LOOP --> TICK

    subgraph SERVER_TALLY ["⚙️ Server-Side Tally (attendanceHandler)"]
        ST1["Receive verified-update event"]
        ST2{"Is Guest?\nor last update < 8s ago?"}
        ST3["Discard (cooldown / guest)"]
        ST4["tallyAttendance:\ntotalChecks++\nif verified: verifiedChecks++\nlastUpdate = now"]
        ST5{"Every 30 seconds:\nfor each active room"}
        ST6["emit live-attendance\nto ownerSocketId only"]

        ST1 --> ST2
        ST2 -- Yes --> ST3
        ST2 -- No --> ST4
        ST4 --> ST5 --> ST6
    end

    T8 --> SERVER_TALLY

    SERVER_TALLY --> MEETING_END["Meeting Ends"]
    MEETING_END --> SAVE_REPORT["meetingFinalizer:\nSave Attendance doc\n{ meetingCode, participants:\n  [{ username, totalChecks,\n    verifiedChecks, percentage }] }"]
    SAVE_REPORT --> FINISH([⏹ Attendance saved to MongoDB])
```
