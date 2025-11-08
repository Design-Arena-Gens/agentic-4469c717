## Affiliate Agent Autopilot

This project delivers a full-stack automation cockpit that discovers viral affiliate products, assembles creative assets, and syndicates campaigns across Facebook, Instagram, Pinterest, and YouTube. It is designed to run on Vercel and uses Next.js App Router with serverless APIs.

### ✨ Core Capabilities
- Multi-market product intelligence aggregating Amazon, Flipkart, and Meesho
- Pinterest creative mining plus AI-powered copy & video script generation
- Cross-channel publishing with optional Facebook ad boosting and YouTube uploads
- Rich dashboard for configuring credentials, brand voice, and publishing cadence

### 🛠 Tech Stack
- Next.js 16 (App Router) + TypeScript + Tailwind CSS v4
- Serverless API route orchestrating the automation workflow
- axios, aws4, cheerio, p-queue, openai, zod, date-fns (for integrations & scheduling)

### ⚙️ Environment Variables
Set the following variables in a `.env.local` file (local dev) or Vercel project settings.

```
OPENAI_API_KEY=...
AMAZON_ACCESS_KEY=...
AMAZON_SECRET_KEY=...
AMAZON_ASSOCIATE_TAG=...
FLIPKART_AFFILIATE_ID=...
FLIPKART_TOKEN=...
MEESHO_AFFILIATE_ID=...
FACEBOOK_PAGE_ACCESS_TOKEN=...
FACEBOOK_PAGE_ID=...
FACEBOOK_AD_ACCOUNT_ID=...
INSTAGRAM_BUSINESS_ID=...
PINTEREST_ACCESS_TOKEN=...
PINTEREST_BOARD_ID=...
YOUTUBE_CHANNEL_ID=...
YOUTUBE_OAUTH_ACCESS_TOKEN=...
```

Populate only the platforms you intend to activate; the UI gracefully falls back to mocked data for missing credentials.

### 🚀 Local Development
```bash
npm install
npm run dev
# visit http://localhost:3000
```

### ✅ Testing the Automation API
```
curl -X POST http://localhost:3000/api/run \
  -H "Content-Type: application/json" \
  -d '{
    "categories": ["Gadgets", "Home Decor"],
    "maxProducts": 3,
    "minTrendingScore": 70,
    "affiliate": {},
    "content": {
      "brandVoice": "Upbeat and trustworthy.",
      "callToAction": "Tap to grab the deal!",
      "hashtags": ["Trending", "Deal"],
      "language": "English",
      "videoScriptStyle": "Story-driven reels"
    },
    "scheduling": { "runMode": "single" },
    "targetPlatforms": {
      "facebook": { "enabled": false },
      "instagram": { "enabled": false },
      "pinterest": { "enabled": false },
      "youtube": { "enabled": false }
    }
  }'
```

### 🧭 Deployment
1. Build locally to validate the bundle:
   ```bash
   npm run build
   ```
2. Deploy to Vercel:
   ```bash
   vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-4469c717
   ```
3. Verify production:
   ```bash
   curl https://agentic-4469c717.vercel.app
   ```

### 📄 Notes
- Real publishing requires valid tokens with publishing scopes; otherwise the system simulates posts.
- Background scheduling can be enabled by wiring `/api/run` to a Vercel Cron job.
- Pinterest inspiration powers the creative pipeline; ensure legal use by checking the asset permissions returned by the API.
