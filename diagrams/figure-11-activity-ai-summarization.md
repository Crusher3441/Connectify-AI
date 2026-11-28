# Figure 11: Activity Diagram — AI Summarization Pipeline

```mermaid
flowchart TD
    START([▶ Meeting Ends\n"end-meeting" event or\nhost disconnect or last-out]) --> FINALIZE["meetingFinalizer triggered\n(async, non-blocking)"]

    FINALIZE --> STEP1["Step 1: Save Attendance\nAttendance.findOneAndUpdate\n{ meetingCode, meetingOwner,\n  participants: [...tally] }\n{ upsert: true }\n← always runs first;\nnever blocked by summarization"]

    STEP1 --> TRANS_CHECK{"Transcript entries\n≥ 3?"}
    TRANS_CHECK -- No --> SAVE_EMPTY["Save Transcript doc\n(entries only, no summary)\nSkip summarization"]
    SAVE_EMPTY --> SAVE_AI_SKIP["Skip action item insertion"]
    SAVE_AI_SKIP --> FINISH_SHORT([⏹ Done — no summary])

    TRANS_CHECK -- Yes --> BUILD_TEXT["Build transcript text:\nentries.map(e =>\n  `${e.username}: ${e.text}`)\n.join('\\n')\nSlice to 12,000 chars"]

    BUILD_TEXT --> TRY_GPT["Call OpenAI GPT-3.5 Turbo\n(temperature: 0.2, JSON mode)\nSystem prompt demands:\n{ title, summary, keyPoints,\n  actionItems, decisions }"]

    TRY_GPT --> GPT_OK{"API call\nsucceeded?"}

    GPT_OK -- Yes --> PARSE_JSON["Parse JSON response\nSanitize fields:\n- Ensure arrays are arrays\n- Clip strings > 2000 chars\n- Default missing fields"]
    PARSE_JSON --> SUMMARY_READY["summary object ready"]

    GPT_OK -- No\n"(API error / no key)" --> FALLBACK["Keyword Extraction Fallback:\n1. Tokenize & count word freq\n2. Score sentences by keyword\n   density\n3. Pick top sentences as keyPoints\n4. Extract action items from\n   lines with 'will', 'should',\n   'action:', 'todo:' patterns"]
    FALLBACK --> SUMMARY_READY

    SUMMARY_READY --> IDENTITY_MAP["Build identityMap:\nentries grouped by identity\n(login username)\nfor authorization checks"]

    IDENTITY_MAP --> SAVE_TRANS["Transcript.findOneAndUpdate\n{ meetingCode }\n{ entries, summary, owner,\n  identityMap }\n{ upsert: true }"]

    SAVE_TRANS --> AI_ITEMS{"actionItems in\nsummary > 0?"}
    AI_ITEMS -- No --> FINISH_OK
    AI_ITEMS -- Yes --> INSERT_ITEMS["ActionItem.insertMany\n[\n  { meetingCode, task,\n    assignedTo, status:'open',\n    source:'ai' },\n  ...\n]"]

    INSERT_ITEMS --> FINISH_OK([⏹ Pipeline Complete\nData persisted to MongoDB])

    subgraph CLIENT_SIDE ["📱 Client — PostMeetingModal"]
        CS1["Meeting ends →\nclient receives 'meeting-ended'"]
        CS2["GET /api/transcripts/:code/summary\n(Bearer token auth)"]
        CS3{"User is owner\nor participant?"}
        CS4["access.service.canAccessMeeting\nchecks Attendance + Transcript\ncollections"]
        CS5["Return summary + action items"]
        CS6["Display PostMeetingModal\n(title, keyPoints, actionItems,\ndecisions)"]

        CS1 --> CS2 --> CS3
        CS3 -- "access.service" --> CS4
        CS4 -- allowed --> CS5 --> CS6
        CS4 -- denied --> ERR_403["403 Forbidden"]
    end

    FINISH_OK -. "parallel — client polls\nonce meeting-ended fires" .-> CLIENT_SIDE
```
