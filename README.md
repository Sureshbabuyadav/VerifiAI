<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0b0f19&height=200&section=header&text=VerifiAI&fontSize=80&fontColor=6366f1&animation=fadeIn" width="100%" />
  
  <br />
  <a href="https://git.io/typing-svg"><img src="https://readme-typing-svg.demolab.com?font=Outfit&weight=600&size=24&pause=1000&color=F1F5F9&center=true&vCenter=true&width=600&lines=Real-Time+Misinformation+Detection;Powered+by+Google+Gemini+2.5;Instant+Fact+Checking+Engine" alt="Typing SVG" /></a>
  <br />

  <p><strong>Verify claims, articles, and URLs at the speed of thought.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js" alt="Next.js" />
    <img src="https://img.shields.io/badge/Google%20Gemini-2.5-4285F4?style=for-the-badge&logo=google" alt="Gemini" />
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
    <img src="https://img.shields.io/badge/Status-Active-success?style=for-the-badge" alt="Status" />
  </p>
</div>

---

## ✨ Features

- ⚡ **Real-Time Fact Checking:** Paste any claim or text and receive an instant analysis.
- 🎯 **Credibility Score:** A visual 0-100% gauge representing the AI's confidence in the claim's accuracy.
- 🚦 **Detailed Verdicts:** Claims are categorized as `[Verified]`, `[Misleading]`, `[False]`, `[Satire]`, or `[Unverifiable]`.
- 🔍 **Transparent Reasoning:** Read a clear, bulleted breakdown of the AI's logic, including identified logical fallacies or missing context.
- 🚩 **Bias Detection:** Automatic flagging of emotive, subjective, or manipulative language.
- 🎨 **Premium Dark Mode UI:** A responsive, glassmorphic design crafted with standard CSS and modern web typography.

## 🛠️ Technology Stack

| Frontend | Backend | AI Integration |
| :--- | :--- | :--- |
| Next.js 15 (App Router) | Next.js API Routes | Google Gen AI SDK |
| React 19 | Serverless Functions | Gemini 2.5 Flash / Pro |
| Vanilla CSS (Glassmorphism) | Node.js | `@google/genai` |

## 🚀 Quick Start

### 1. Prerequisites
- **Node.js** (v18 or higher)
- **Google Gemini API Key** (Get one from [Google AI Studio](https://aistudio.google.com/))

### 2. Environment Setup
Create a `.env` file in the root of your project directory and add your key:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Gemini API Credentials
GEMINI_API_KEY="YOUR_GEMINI_API_KEY_HERE"

# Model Selection Strategy
PRIMARY_FAST_MODEL="gemini-2.5-flash"
SECONDARY_REASONING_MODEL="gemini-2.5-pro"

# API Parameters
MAX_TOKENS=1024
TEMPERATURE=0.1
```

### 3. Install & Run
```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Navigate to `http://localhost:3000` to start verifying!

## 📂 Project Structure
```text
VerifiAI/
├── app/
│   ├── page.js          # Main UI and Dashboard Container
│   ├── globals.css      # Premium Glassmorphic Design System
│   └── api/verify/      # Secure Serverless Backend Endpoint
├── components/          
│   └── CredibilityDashboard.js # Animated Results Component
└── package.json
```

<div align="center">
  <i>Built with ❤️ to combat misinformation.</i>
</div>
