# Environment Configuration Guide

This file explains all environment variables used in the News Aggregator application.

## Backend Environment Variables (.env)

### Database Configuration
```
MONGODB_URI=mongodb://localhost:27017/news-aggregator
```
- **Required**: Yes
- **Description**: MongoDB connection string
- **Examples**:
  - Local: `mongodb://localhost:27017/news-aggregator`
  - MongoDB Atlas: `mongodb+srv://username:password@cluster.mongodb.net/news-aggregator?retryWrites=true&w=majority`

### JWT Authentication
```
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
```
- **Required**: Yes
- **Description**: Secret key for signing JWT tokens
- **Important**: Change this in production to a strong, random string

### Server Port
```
PORT=5000
```
- **Required**: No (defaults to 5000)
- **Description**: Port on which the Express server runs
- **Valid Range**: 1024-65535

### News API
```
NEWS_API_KEY=your_newsapi_key_here
```
- **Required**: Yes
- **Description**: API key from NewsAPI.org
- **How to Get**: Sign up at https://newsapi.org and get your free API key

### Frontend URL
```
FRONTEND_URL=http://localhost:3000
```
- **Required**: No
- **Description**: Frontend URL for CORS configuration
- **Examples**:
  - Development: `http://localhost:3000`
  - Production: `https://your-domain.com`

### Node Environment
```
NODE_ENV=development
```
- **Required**: No (defaults to development)
- **Valid Values**: `development`, `production`
- **Description**: Environment mode

## Frontend Environment Variables (.env)

### API Base URL
```
REACT_APP_API_URL=http://localhost:5000/api
```
- **Required**: No (defaults to `http://localhost:5000/api`)
- **Description**: Backend API endpoint
- **Examples**:
  - Development: `http://localhost:5000/api`
  - Production: `https://api.your-domain.com/api`

## Setup Instructions

### Step 1: Backend Configuration

1. Navigate to backend directory:
```bash
cd backend
```

2. Create .env file:
```bash
cp .env.example .env
```

3. Edit .env and add your credentials:
```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/news-aggregator

# JWT
JWT_SECRET=generate-a-random-string-here-min-32-chars

# Server
PORT=5000
NODE_ENV=development

# News API
NEWS_API_KEY=your_key_from_newsapi.org

# CORS
FRONTEND_URL=http://localhost:3000
```

### Step 2: Frontend Configuration (Optional)

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Create .env file (if needed):
```bash
cp .env.example .env
```

3. Edit .env:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## How to Get Required API Keys

### News API Key
1. Visit https://newsapi.org
2. Click "Get API Key"
3. Sign up with your email
4. Verify your email
5. Copy your API key
6. Add it to backend .env as `NEWS_API_KEY`

### MongoDB Setup

#### Option A: Local MongoDB
1. Install MongoDB Community Edition
2. Start MongoDB service:
   - Windows: `mongod` in terminal
   - Mac: `brew services start mongodb-community`
   - Linux: `sudo systemctl start mongod`
3. Use: `mongodb://localhost:27017/news-aggregator`

#### Option B: MongoDB Atlas (Cloud)
1. Visit https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster
4. Get your connection string
5. Add username and password to connection string
6. Use as `MONGODB_URI`

### JWT Secret Generation

Generate a strong random string for JWT_SECRET:

```javascript
// Run in Node.js console
require('crypto').randomBytes(32).toString('hex')
```

Or use a random string generator online.

## Environment Variables Summary

| Variable | Required | Type | Default | Notes |
|----------|----------|------|---------|-------|
| MONGODB_URI | Yes | String | - | Database connection |
| JWT_SECRET | Yes | String | - | Keep secret in production |
| PORT | No | Number | 5000 | Server port |
| NEWS_API_KEY | Yes | String | - | Get from NewsAPI.org |
| FRONTEND_URL | No | String | http://localhost:3000 | For CORS |
| NODE_ENV | No | String | development | Environment mode |
| REACT_APP_API_URL | No | String | http://localhost:5000/api | Frontend API endpoint |

## Production Deployment Tips

### Before Deploying

1. **Change JWT_SECRET**: Generate a strong random string
2. **Update MONGODB_URI**: Use production MongoDB instance
3. **Update FRONTEND_URL**: Set to your production domain
4. **Update REACT_APP_API_URL**: Set to your production API domain
5. **Set NODE_ENV**: Change to `production`
6. **Secure API Keys**: Use environment variables, never commit to git

### Environment File in Production

Use a secure configuration management system:
- AWS Secrets Manager
- Azure Key Vault
- HashiCorp Vault
- Environment variables in hosting platform (Heroku, Vercel, etc.)

## Troubleshooting

### "Cannot find module 'dotenv'"
```bash
npm install dotenv
```

### "Invalid MongoDB URI"
- Check spelling of MONGODB_URI
- Ensure MongoDB is running
- Verify network access (for cloud databases)

### "News API Error: Invalid API key"
- Generate new key from https://newsapi.org
- Check for typos in NEWS_API_KEY
- Verify API key is active

### "CORS Error"
- Update FRONTEND_URL in backend .env
- Ensure backend is running
- Check if frontend URL matches exactly

## Security Best Practices

✅ **DO:**
- Use strong, random JWT_SECRET
- Store sensitive variables in .env (not in code)
- Use .gitignore to exclude .env files
- Rotate API keys periodically
- Use HTTPS in production
- Restrict News API key usage

❌ **DON'T:**
- Commit .env files to git
- Share API keys
- Use weak JWT secrets
- Expose secrets in error messages
- Use old/deprecated API versions
- Run with debug=true in production

## Quick Start Script

Create a `setup.sh` file to automate setup:

```bash
#!/bin/bash

# Create backend .env
echo "Creating backend .env..."
cp backend/.env.example backend/.env

# Create frontend .env
echo "Creating frontend .env..."
cp frontend/.env.example frontend/.env

echo "✅ Setup complete!"
echo "📝 Edit backend/.env with your credentials"
echo "📝 Edit frontend/.env if needed"
echo "🚀 Run 'npm run dev' in backend and 'npm start' in frontend"
```

---

For more help, check the README.md file or the project documentation.
