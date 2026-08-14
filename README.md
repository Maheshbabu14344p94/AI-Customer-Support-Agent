# 🤖 AI Customer Support Agent

An AI-powered customer support application that helps customers with refund requests. The system uses an AI agent with tool calling to retrieve customer and order information, check refund policies, validate eligibility, and provide a final refund decision.

The refund decision is determined by a deterministic validation system, ensuring the AI cannot override business rules.

---

## 🚀 Features

- 🤖 AI-powered customer support agent
- 💬 Interactive real-time chat interface
- 👤 Customer information lookup
- 📦 Order verification
- 📋 Refund policy retrieval
- ✅ Deterministic refund eligibility validation
- 💰 Automatic refund amount calculation
- 🟢 Approved and 🔴 denied refund responses
- 🧠 AI tool/function calling
- 📊 Real-time agent activity logs
- 🔄 Live tool execution updates
- 🕒 Message timestamps
- ⌨️ Press Enter to send messages
- 📜 Auto-scrolling chat
- 🗑️ Clear chat functionality
- 🎨 Modern responsive user interface

---

## 🛠️ Tech Stack

### Frontend

- Next.js 16
- React
- TypeScript
- Tailwind CSS

### AI

- Google Gemini API
- Google Gen AI SDK
- Gemini Function Calling / Tool Calling

### Backend

- Next.js API Routes
- TypeScript

### Tools and Services

- Customer Lookup Tool
- Order Lookup Tool
- Refund Policy Tool
- Refund Eligibility Validator
- Agent Execution Logger

---

## 📁 Project Structure

```text
ai-customer-support-agent/
│
├── app/
│   ├── api/
│   │   ├── chat/
│   │   │   └── route.ts
│   │   │
│   │   └── logs/
│   │       └── route.ts
│   │
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── ChatInterface.tsx
│   ├── ChatMessage.tsx
│   └── ReasoningLogs.tsx
│
├── lib/
│   ├── agent/
│   │   ├── refundAgent.ts
│   │   └── tools.ts
│   │
│   ├── services/
│   │   └── logger.ts
│   │
│   ├── tools/
│   │   ├── customer.ts
│   │   ├── order.ts
│   │   ├── policy.ts
│   │   └── refund.ts
│   │
│   └── gemini.ts
│
├── types/
│   └── index.ts
│
├── .env.local
├── package.json
└── README.md



⚙️ How It Works

The AI agent follows a controlled workflow for every refund request.

Customer Request
       │
       ▼
AI Customer Support Agent
       │
       ▼
Get Refund Policy
       │
       ▼
Get Customer Details
       │
       ▼
Get Order Details
       │
       ▼
Validate Refund Eligibility
       │
       ├───────────────┐
       ▼               ▼
   APPROVED         DENIED
       │               │
       ▼               ▼
 Refund Amount    Denial Reason
       │               │
       └───────┬───────┘
               ▼
       Final Customer Response


       🔑 Environment Variables

Create a .env.local file in the root directory.

GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash

Replace your_gemini_api_key with your Gemini API key.




💻 Installation
1. Clone the repository
git clone <your-repository-url>
2. Navigate to the project
cd ai-customer-support-agent
3. Install dependencies
npm install
4. Create the environment file

Create:

.env.local

Add your Gemini API configuration:

GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash
5. Start the development server
npm run dev

Open:

http://localhost:3000