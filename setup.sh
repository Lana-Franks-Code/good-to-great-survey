#!/bin/bash

# Setup script for Good to Great Survey
# This creates the necessary directory structure for Netlify Functions

echo "🚀 Setting up Good to Great Survey project structure..."

# Create netlify functions directory
mkdir -p netlify/functions

echo "📁 Created netlify/functions directory"

# Create placeholder for function files
cat > netlify/functions/README.md << 'EOF'
# Netlify Functions

This directory contains serverless functions for the Good to Great Survey.

## Functions

- `create-survey.js` - Creates a new survey and participant records
- `get-survey.js` - Retrieves survey info by unique link
- `submit-response.js` - Saves participant responses
- `get-results.js` - Gets aggregated results for organizer
- `add-participant.js` - Adds a new participant to existing survey
- `send-invites.js` - Sends email invitations (requires SendGrid)

## Setup

Copy the function code from DEPLOYMENT_GUIDE.md into individual .js files in this directory.

Each function follows this structure:

```javascript
const { createClient } = require('@supabase/supabase-js');

exports.handler = async (event) => {
  const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_KEY
  );
  
  // Function logic here
  
  return {
    statusCode: 200,
    body: JSON.stringify(data)
  };
};
```

## Testing Locally

```bash
netlify dev
```

Then test endpoints at: http://localhost:8888/.netlify/functions/[function-name]
EOF

echo "📝 Created functions README"

# Create sample .env.example file
cat > .env.example << 'EOF'
# Supabase Configuration
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-anon-key-here

# SendGrid Configuration (Optional - for email sending)
SENDGRID_API_KEY=SG.your-api-key-here

# Site URL (for generating survey links)
SITE_URL=https://your-site.netlify.app
EOF

echo "🔐 Created .env.example"

echo ""
echo "✅ Project structure created!"
echo ""
echo "Next steps:"
echo "1. Copy function code from DEPLOYMENT_GUIDE.md to netlify/functions/"
echo "2. Copy .env.example to .env and add your credentials"
echo "3. Run 'npm install' to install dependencies"
echo "4. Run 'netlify dev' to test locally"
echo "5. Deploy with 'netlify deploy --prod'"
echo ""
echo "📖 See DEPLOYMENT_GUIDE.md for detailed instructions"
