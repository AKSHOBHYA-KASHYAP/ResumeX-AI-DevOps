# ResumeX AI – AI Resume Builder & Analyzer with DevOps Integration

ResumeX AI is a futuristic, full-stack, presentation-ready SaaS platform built using React + Vite, Tailwind CSS, Node.js, and DevOps orchestration (Docker, Jenkins, Kubernetes).

## Features

1. **AI Resume Builder**: Create resume specifications with reactive data bindings and export clean, formatted PDFs.
2. **Real Templates**: Choose from Modern, Minimal, or Executive resume formats in real time.
3. **AI Resume Analyzer**: Evaluate resume keyword alignment, grammatical patterns, and formatting metrics.
4. **AI Assistant Career Chatbot**: Ask for suggestions about DevOps cloud keywords, interview preparation tips, and strong action verbs.
5. **Analytics Dashboard**: Review interactive performance metrics built on Area & Radar charts (via Recharts).

## Tech Stack
- **Frontend**: React (Vite), Tailwind CSS 4, Framer Motion, Lucide React, Recharts, HTML2PDF
- **Backend**: Node.js, Express, Mongoose
- **DevOps**: Docker, docker-compose, Kubernetes, Jenkins Pipelines

## Getting Started

### Local Development

1. **Clone the Repository**
2. **Start Backend Engine**
   ```bash
   cd backend
   npm install
   node index.js
   ```
3. **Start Frontend Engine**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

### Docker Compose Orchestration

Spin up both services locally inside isolated containers:
```bash
docker-compose up --build
```
- Frontend will serve on `http://localhost` (port 80)
- Backend engine will serve on `http://localhost:5000`

### Kubernetes Cluster Deployment

Apply manifests to your configured cluster:
```bash
kubectl apply -f k8s/deployment.yaml
```
