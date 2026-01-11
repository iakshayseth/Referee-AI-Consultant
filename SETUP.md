# Setup Instructions for The Referee AI

## Required: Google Gemini API Key (FREE)

To use The Referee AI, you need a free Google Gemini API key for the AI analysis functionality.

### Steps:

1. **Get a Free Gemini API Key:**
   - Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
   - Sign in with your Google account
   - Click "Create API Key"
   - Copy the key (starts with `AIza`)

2. **Add to Environment Variables:**
   - Open `.env.local` in the project root
   - Replace `your_actual_gemini_api_key_here` with your actual API key
   - Save the file

3. **Example .env.local:**
   ```
   GEMINI_API_KEY=AIzaSyYour-Actual-Key-Here
   NEXTAUTH_SECRET=your_nextauth_secret_here
   NEXTAUTH_URL=http://localhost:3001
   ```

4. **Restart the Development Server:**
   ```bash
   npm run dev
   ```

## Testing

Once configured, you should be able to:
- Fill in Option 1, Option 2, and your constraints
- Click "Consult the Referee" 
- See real AI analysis with penalty flags powered by Google Gemini

## Troubleshooting

- **"API Key is Missing in .env.local"** - Check that your .env.local file exists and has the correct GEMINI_API_KEY
- **401/403 Unauthorized** - Your API key is invalid or expired
- **Connection Error** - Check your internet connection

## Why Gemini?

- **100% FREE** - No credit card required
- **High Quality** - Google's latest AI model (Gemini 2.5 Flash)
- **Fast Response** - Optimized for speed
- **No Rate Limits** - For personal use
- **Stable API** - Uses current production model

## Features

- **Penalty Flag System** - Unique constraint violation detection
- **Professional UI** - Dark mode referee theme
- **Real AI Analysis** - Powered by Google Gemini 2.5 Flash
- **Server Actions** - Fast, reliable backend processing