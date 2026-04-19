# FinSight

AI-powered credit appraisal engine with a FastAPI backend serving a Vite React frontend.

## Run locally

1. Install backend deps:
   - `python -m pip install -r requirements.txt`
   - full local stack: `python -m pip install -r requirements-full.txt`
2. Configure env (optional but recommended):
   - copy `.env.example` -> `.env`
   - set keys like `OPENAI_API_KEY` / `ANTHROPIC_API_KEY` / `TAVILY_API_KEY` / `AZURE_DI_ENDPOINT` / `AZURE_DI_KEY`
3. Start the backend:
   - `python api.py`
4. Start the frontend:
   - cd `frontend`
   - `npm install`
   - `npm run dev`

## Deploy on Render

This avoids Vercel's ~4.5MB serverless upload limit (so PDF uploads can work without S3/R2).

1. Go to Render → **New** → **Blueprint** and connect this GitHub repo.
2. Render should detect `render.yaml` automatically. Create the service.

## Large uploads (Vercel)

Vercel serverless functions reject request bodies larger than ~4.5MB. To support bigger PDFs on the hosted demo, FinSight can upload directly to S3-compatible object storage (AWS S3 / Cloudflare R2) using a presigned POST, then the backend processes the file from storage.
