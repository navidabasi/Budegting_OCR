# Quanto

Use this progressive web app to scan receipts and track spending against a monthly or pay-cycle budget. The Home receipt shows spending, upcoming bills and the daily amount left to spend. The signed-out preview uses a fixed example.

[Try the live demo](https://budegting-ocr-navidabasis-projects.vercel.app/)

## Features

- 📸 **Receipt Scanning**: Upload images or take photos to extract receipt data using OCR
- ✍️ **Manual Entry**: Add receipts manually without OCR
- 📊 **Analytics Dashboard**: View expense trends, category breakdowns, and top merchants
- 🏷️ **Smart Categorization**: Automatic category suggestions based on merchant names
- 💾 **Hybrid Storage**: Online-first with a local IndexedDB mirror and offline write queue, cloud sync with Supabase
- 📱 **PWA Support**: Installable app with offline capabilities
- 🔐 **User Authentication**: Supabase Auth for secure accounts
- ☁️ **Cloud Sync**: Automatic sync across devices

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- A Supabase project (for cloud sync and auth)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Budgeting_OCR
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file with:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### App icon and logo

The Quanto wordmark uses outlined Bricolage Grotesque lettering. Use the complete logo for [light backgrounds](public/brand/quanto.svg) or [dark backgrounds](public/brand/quanto-dark.svg).

The [app icon](public/brand/icon.svg) combines a receipt and a spending line. Run `node scripts/generate-icons.mjs` after editing it to regenerate the PWA icons, favicon, Apple touch icon, Safari mask and transparent logos for [light](public/brand/mark.svg) and [dark](public/brand/mark-dark.svg) backgrounds.

## Roadmap

See `docs/IMPROVEMENT_PLAN.md` for the approved improvement plan.

## Deployment

### Vercel (Recommended)

1. Connect your GitHub repo to Vercel
2. Add environment variables in Vercel dashboard:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
3. Deploy

### Netlify

1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify
3. The `public/_redirects` file is already included for SPA routing

## Usage

### Creating an Account

1. Click "Sign up" on the login page
2. Enter your email and password
3. Click "Create Account"
4. Verify your email (check spam folder)

### Adding Receipts

1. Tap **+** to open Quick Add.
2. Enter an amount and merchant, or select **Photo** to take a picture or import an image or PDF.
3. Check the category. Quick Add and scan review show three shortcuts based on suggestions and usage. **All categories** searches the full list, including your custom categories. Your choice stays selected if you edit the merchant.
4. Review the details and tap **Save**.

### Managing Receipts

- View all receipts in **Activity**
- Tap a receipt to view details
- Edit or delete receipts from the detail page
- Select the search icon in **Activity** to search receipts. Enter keeps the results and restores the toolbar. Escape clears the search.
- Use the sparkle icon in **Activity** to categorise expenses with AI when uncategorised items are available.
- In **Plan** and **Insights**, tap the date range or calendar in the header to change periods.

### Analytics

The Dashboard shows:
- Total expenses and receipt count
- Monthly spending
- Category breakdown (pie chart)
- Expense trends (line chart)
- Top merchants

### Settings

Access settings via the Settings icon:
- Add OCR API key (optional, for higher limits)
- Set default currency
- Cloud sync controls
- Load demo data
- Logout

## OCR Setup

The app uses OCR.Space for receipt text extraction.

### Without User API Key
- Works only if your deployment sets a server-side `OCR_SPACE_API_KEY`
- Good for shared/team deployments

### With API Key (Optional)
1. Get a free key at [ocr.space/ocrapi](https://ocr.space/ocrapi)
2. Add it in Settings → OCR API Key
3. 25,000 requests/month

See `OCR_SETUP.md` for more details.

## Demo Data

To see the app with sample data:
1. Go to Settings
2. Click "Load Demo Data"
3. This will add 10 sample receipts across different categories

## Technology Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Routing
- **Zustand** - State management
- **Dexie.js** - IndexedDB mirror for offline reads and the write outbox
- **TanStack Query** - data hooks and cache invalidation
- **Supabase** - Auth and cloud database
- **Chart.js** - Data visualization
- **React Hook Form** - Form handling
- **OCR.Space API** - OCR service
- **vite-plugin-pwa** - PWA support

## Project Structure

```
src/
├── components/
│   ├── common/       # Reusable UI components
│   ├── dashboard/    # Dashboard charts and cards
│   ├── layout/       # Navigation and layout components
│   └── receipts/     # Receipt-related components
├── pages/            # Page components
├── services/         # API and storage services
├── store/            # State management
└── utils/            # Helper functions and constants

api/
├── ocr.py            # Vercel serverless OCR endpoint (to be replaced, see plan)
└── extract-receipt.js # Receipt image -> structured JSON (AI extraction)
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
