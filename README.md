# 🤖 Personal AI Assistant

A personal AI assistant that can search the web, manage emails, calendar events, tasks, docs, and track expenses — all through a simple chat interface built with React and Node.js, powered by n8n automation workflows.

---

## 📌 What This Project Does

You type a message in the chat like:

- _"Search for latest AI news"_
- _"Send an email to John about the meeting"_
- _"Create a task: review portfolio tomorrow"_
- _"Add expense: 500 BDT for lunch"_

And the assistant handles it using real integrations with Gmail, Google Calendar, Google Tasks, Google Docs, and Google Sheets.

---

## 🛠️ Tech Stack

| Layer        | Technology                                                       |
| ------------ | ---------------------------------------------------------------- |
| Frontend     | React.js + Vite + Tailwind CSS                                   |
| Backend      | Node.js + Express                                                |
| Automation   | n8n (cloud hosted)                                               |
| AI           | OpenAI / Groq via n8n AI nodes                                   |
| Integrations | Gmail, Google Calendar, Google Tasks, Google Docs, Google Sheets |

---

## 🗂️ Project Structure

```
personal-assistant/
├── personal-ai-assistant/                  # React app(frontend)
│   ├── src/
│   │   └── App.jsx            # Main chat UI
│   ├── .env                   # (not uploaded) environment variables
│   └── package.json
│
├── Backend/                   # Node.js app
│   ├── index.js               # Express server
│   ├── .env                   # (not uploaded) webhook URL
│   └── package.json
│
├── n8n_workflow/      # n8n workflow screenshots
│   └── main-workflow.png
│
└── README.md
```

---

## ⚙️ n8n Workflow

The entire automation logic lives in n8n. One single workflow handles all tasks.

### How it works:

```
Webhook Trigger
      ↓
AI Agent (understands the user message)
      ↓
Routes to the right tool:
  ├── 🔍 Web Search Tool
  ├── 📧 Gmail Tool (read / send emails)
  ├── 📅 Google Calendar Tool (create / update events)
  ├── ✅ Google Tasks Tool (create / update / delete tasks)
  ├── 📄 Google Docs Tool (create / update / delete docs)
  └── 💰 Google Sheets Tool (add expenses)
      ↓
Webhook Response (sends result back)
```

### Tools used inside n8n:

- **Webhook Trigger Node** — receives messages from the Node.js backend
- **AI Agent Node** — understands the user intent using an LLM
- **Google Tools Nodes** — Gmail, Calendar, Tasks, Docs, Sheets
- **Web Search Node** — searches the web for real-time information
- **Webhook Response Node** — sends the result back as JSON

### Workflow Screenshots:

_(See `/workflow-screenshots` folder)_

---

## 🚀 How to Run Locally

### Prerequisites

- Node.js v20+
- n8n account (cloud or self-hosted)
- Google account with API access configured in n8n

---

### 1. Clone the repo

```bash
git clone https://github.com/yourusername/personal-assistant.git
```

---

### 2. Set up the Backend

```bash
cd backend
npm install
```

Create a `.env` file:

```
N8N_WEBHOOK_URL=your_n8n_production_webhook_url_here
```

Start the server:

```bash
node index.js
```

Server runs on `http://localhost:5000`

---

### 3. Set up the Frontend

```bash
cd frontend
npm install
npm run dev
```

App runs on `http://localhost:5173`

---

### 4. Set up n8n

- Create a new workflow in n8n
- Add a **Webhook Trigger** node — copy the production URL to your backend `.env`
- Set up Google credentials (Gmail OAuth2, Google Calendar, etc.)
- Add an AI Agent node with tools connected
- Add a **Webhook Response** node at the end
- **Activate** the workflow

---

## 🔐 Environment Variables

### Backend `.env`

```
N8N_WEBHOOK_URL=https://your-instance.app.n8n.cloud/webhook/your-id
```

> ⚠️ Never upload your `.env` file to GitHub. It is listed in `.gitignore`.

---

## 💬 Example Commands

| What you type                         | What happens                        |
| ------------------------------------- | ----------------------------------- |
| Search for World Cup 2026 news        | Web search runs and returns results |
| Read my latest emails                 | Gmail fetches recent inbox          |
| Send email to X about Y               | Gmail sends the email               |
| Create event: meeting tomorrow at 3pm | Google Calendar event created       |
| Add task: finish portfolio            | Google Tasks updated                |
| Create a doc about project ideas      | Google Docs file created            |
| Add expense: 200 BDT for coffee       | Google Sheets row added             |

---

## 📄 License

This project is for personal use and portfolio purposes.

---
