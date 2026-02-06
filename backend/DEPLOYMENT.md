# Deployment Guide (Hugging Face Spaces)

This backend is containerized using Docker and configured to run on Hugging Face Spaces.

## Prerequisites
- Docker installed locally
- Hugging Face account

## Local Deployment

### 1. Build the Docker Image
Navigate to the `backend` directory and run:

```bash
docker build -t todo-backend .
```

### 2. Run the Container
Run the container locally, mapping port 7860. You must provide the environment variables:

```bash
docker run -p 7860:7860 \
  -e DATABASE_URL="postgresql://..." \
  -e OPENAI_API_KEY="sk-..." \
  -e JWT_SECRET="your_secret" \
  todo-backend
```

*Note: Replace the values with your actual credentials from `.env`.*

### 3. Verify
Access the API documentation at: [http://localhost:7860/docs](http://localhost:7860/docs)

## Hugging Face Deployment

1. Create a new Space on Hugging Face.
2. Select **Docker** as the SDK.
3. Push the contents of the `backend` directory to the Space's repository.
4. Add your environment variables (DATABASE_URL, OPENAI_API_KEY, etc.) in the Space settings.
