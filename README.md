# AI Voice Assistant for University Website

An AI voice and chat assistant integrated into a university website clone. It answers questions about courses, fees, admissions, hostels and placements.

## Features
- Voice input and spoken replies (Web Speech API)
- Chat assistant powered by Gemini LLM API
- Multilingual: English, Hindi, Hinglish, Gujarati, Marathi
- Local fallback when the API is unavailable
- Secure API key handling using environment variables

## Tech Stack
HTML, CSS, JavaScript, Node.js, Express.js, Gemini API

## Setup
1. Clone the repo
2. Run `npm install`
3. Copy `.env.example` to `.env` and add your Gemini API key
4. Run `node server.js`
5. Open `http://localhost:3000` in your browser
