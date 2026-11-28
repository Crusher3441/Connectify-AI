# Figure 8: Module Structure Diagram

```mermaid
flowchart TD
    subgraph BACKEND ["⚙️ Backend Modules (src/)"]
        APP["app.js\n(Express + Socket.IO bootstrap)"]

        subgraph ROUTES ["routes/"]
            R1["users.routes.js\n(POST /register, /login, /logout)"]
            R2["attendance.routes.js\n(GET /:code/report)"]
            R3["transcript.routes.js\n(GET /:code/summary)"]
            R4["actionItem.routes.js\n(GET/:code, PATCH /:id)"]
        end

        subgraph CTRL ["controllers/"]
            C1["user.controller.js\n(register, login, logout handlers)"]
            C2["meeting.controller.js\n(recordMeeting — history write)"]
        end

        subgraph SOCK ["controllers/socket/"]
            S1["index.js\n(register all handlers)"]
            S2["meetingHandler.js\n(join-call, approve, end-meeting,\ndisconnect, media-state)"]
            S3["signalingHandler.js\n(offer, answer, ice-candidate relay)"]
            S4["chatHandler.js\n(send-message broadcast)"]
            S5["pollHandler.js\n(create-poll, cast-vote, decisions)"]
            S6["reactionHandler.js\n(emoji, rate limiter)"]
            S7["transcriptHandler.js\n(transcript-entry broadcast)"]
            S8["attendanceHandler.js\n(register-face, verified-update,\nlive feed ticker)"]
            S9["roomStore.js\n(in-memory room state)"]
            S10["meetingFinalizer.js\n(finalize pipeline)"]
        end

        subgraph SVC ["services/"]
            SV1["summarizer.js\n(GPT-3.5 Turbo + keyword fallback)"]
            SV2["access.service.js\n(owner-or-participant authz)"]
        end

        subgraph MW ["middleware/"]
            M1["auth.middleware.js\n(requireAuth — token lookup)"]
            M2["asyncHandler.js"]
            M3["errorHandler.js"]
        end

        subgraph MODELS ["models/"]
            DB1["user.model.js"]
            DB2["meeting.model.js"]
            DB3["face.model.js"]
            DB4["attendance.model.js"]
            DB5["transcript.model.js"]
            DB6["actionItem.model.js"]
        end
    end

    subgraph FRONTEND ["🌐 Frontend Modules (src/)"]
        subgraph PAGES ["pages/"]
            PG1["landing.jsx"]
            PG2["authentication.jsx"]
            PG3["home.jsx"]
            PG4["join.jsx"]
            PG5["VideoMeet.jsx\n(main meeting room page)"]
            PG6["history.jsx"]
            PG7["AttendanceHistory.jsx"]
            PG8["AttendanceAnalytics.jsx"]
        end

        subgraph FHOOKS ["hooks/"]
            H1["useWebRTC.js\n(RTCPeerConnection mgmt)"]
            H2["useMeetingSocket.js\n(join, roster, signals)"]
            H3["useMeetingCollab.js\n(chat, polls, reactions)"]
            H4["useFaceAttendance.js\n(10s tick, descriptor match)"]
            H5["useSpeechTranscription.js\n(Web Speech API)"]
            H6["useMediaStream.js\n(getUserMedia)"]
            H7["useScreenShare.js\n(getDisplayMedia)"]
        end

        subgraph FCOMPS ["components/"]
            FC1["VideoGrid.jsx + VideoTile.jsx"]
            FC2["MeetingControls.jsx"]
            FC3["Sidebar.jsx\n(Chat/People/Polls/Transcript tabs)"]
            FC4["EnrollmentModal.jsx"]
            FC5["PostMeetingModal.jsx"]
            FC6["LobbyView.jsx\n(waiting room)"]
            FC7["ApprovalDialog.jsx"]
        end

        subgraph FUTILS ["utils/"]
            FU1["faces/loadModels.js\n(CDN model loader, single-flight)"]
            FU2["faces/frame.js\n(captureFrame + luma check)"]
            FU3["faces/descriptors.js\n(euclideanDistance, MATCH_THRESHOLD)"]
            FU4["apiClient.js\n(Axios instance)"]
            FU5["withAuth.jsx\n(HOC protected route)"]
        end
    end

    APP --> ROUTES
    APP --> SOCK
    ROUTES --> M1 --> CTRL
    ROUTES --> SV2
    S2 --> S9
    S2 --> S10
    S8 --> S9
    S8 --> DB3
    S10 --> SV1
    S10 --> DB4
    S10 --> DB5
    S10 --> DB6

    PG5 --> H1 & H2 & H3 & H4 & H5 & H6 & H7
    PG5 --> FC1 & FC2 & FC3 & FC4 & FC5 & FC6 & FC7
    H4 --> FU1 & FU2 & FU3
```
