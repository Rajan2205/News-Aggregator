#!/bin/bash
# Railway Deployment Script for Backend

# This script helps you deploy to Railway
# Run this after:
# 1. Creating a Railway account
# 2. Installing Railway CLI: npm i -g @railway/cli

echo "🚀 Deploying to Railway..."
echo "================================================"

# Login to Railway
echo "Step 1: Logging in to Railway..."
railway login

# Initialize Railway project
echo "Step 2: Initializing Railway project..."
railway init

# Add MongoDB Atlas URI variable
echo "Step 3: Setting environment variables..."
railway variables set MONGODB_URI="your-mongodb-atlas-uri"
railway variables set JWT_SECRET="your-jwt-secret"
railway variables set NEWS_API_KEY="your-news-api-key"
railway variables set FRONTEND_URL="your-vercel-url"
railway variables set NODE_ENV="production"

# Deploy
echo "Step 4: Deploying to Railway..."
railway up

echo "✅ Deployment complete!"
echo "Your backend URL will be shown in Railway dashboard"
