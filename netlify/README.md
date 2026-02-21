# Good to Great Diagnostic Survey

A comprehensive organizational assessment tool based on Jim Collins' "Good to Great" framework, with database persistence and email distribution capabilities.

## Features

- 📊 **Multi-participant surveys** with unique links
- 📧 **Email distribution** to participants
- 💾 **Database persistence** (Supabase)
- 📈 **Real-time dashboard** with aggregated results
- 🔒 **Secure** individual survey links
- 📱 **Responsive design** for mobile and desktop

## Quick Start

### 1. Prerequisites

- Node.js 18+ installed
- Netlify account (free tier OK)
- Supabase account (free tier OK)

### 2. Setup Database

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Run the SQL schema from `DEPLOYMENT_GUIDE.md` in SQL Editor
3. Save your Supabase URL and API key

### 3. Deploy to Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize and deploy
netlify init
netlify deploy --prod
```

### 4. Set Environment Variables

In Netlify dashboard, go to: Site settings → Environment variables

Add:
- `SUPABASE_URL`: Your Supabase project URL
- `SUPABASE_KEY`: Your Supabase anon/public key

### 5. Test It Out!

Visit your deployed site and create a test survey.

## Project Structure

```
good-to-great-survey/
├── index.html                      # Main survey interface
├── netlify.toml                    # Netlify configuration
├── package.json                    # Dependencies
├── DEPLOYMENT_GUIDE.md             # Detailed deployment instructions
├── netlify/
│   └── functions/
│       ├── create-survey.js        # Create new survey
│       ├── get-survey.js           # Get survey by link
│       ├── submit-response.js      # Submit participant response
│       ├── get-results.js          # Get aggregated results
│       ├── add-participant.js      # Add participant to existing survey
│       └── send-invites.js         # Send email invitations
└── README.md                       # This file
```

## Usage

### For Organizers

1. Visit your deployed site
2. Click "Create New Survey"
3. Enter your details and add participants
4. Send generated links to participants
5. View results dashboard once responses are submitted

### For Participants

1. Click the unique link received via email
2. Complete the 38-question assessment (~15 minutes)
3. Submit response
4. Confirmation shown

## Database Schema

### Tables

**surveys**
- id (UUID, primary key)
- title, organizer_name, organizer_email
- status (active/closed)
- created_at

**participants**
- id (UUID, primary key)
- survey_id (foreign key)
- name, email, role
- unique_link (for access)
- response_data (JSONB)
- invited_at, completed_at

## Customization

### Branding

Update colors in CSS variables (`:root` section in `index.html`):
```css
:root {
    --primary: #1a1a2e;    /* Dark background */
    --accent: #e94560;      /* Primary accent color */
    --success: #00d9a3;     /* Success color */
    /* ... */
}
```

### Email Templates

Edit email templates in `netlify/functions/send-invites.js`

### Questions

Modify the `categories` object in `index.html` to customize survey questions.

## Security

- Row Level Security enabled in Supabase
- HTTPS enforced via Netlify
- Unique, unguessable participant links
- No authentication required for participants
- Rate limiting on API functions

## Cost Estimate

**Free Tier (Most cases):**
- Netlify: 100GB bandwidth, 300 build minutes/month
- Supabase: 500MB database, 2GB bandwidth
- **Total: $0/month**

**Paid (If scaling):**
- Netlify Pro: $19/month
- Supabase Pro: $25/month
- SendGrid: $15/month (40k emails)

## Support

For detailed deployment instructions, see `DEPLOYMENT_GUIDE.md`

For issues or questions:
1. Check the deployment guide
2. Review Netlify function logs
3. Check Supabase database logs
4. Create an issue on GitHub

## License

MIT

## Credits

Based on "Good to Great" by Jim Collins
Built with Netlify, Supabase, and Chart.js
