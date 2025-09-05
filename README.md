# URL Translator & Audio Converter

A Flask-based web application that fetches web content from any URL, translates it using Google's Gemini AI, and converts the translated text to audio using Web Speech Synthesis API.

## Features

- 🌐 Fetch content from any URL (including Chinese GitHub repos and other foreign language sites)
- 🤖 AI-powered translation using Google Gemini API
- 🔊 Text-to-speech conversion using Web Speech Synthesis API
- 📱 Responsive design that works on desktop and mobile
- 🎵 Multiple voice options for audio playback
- 📝 View both original and translated content

## Prerequisites

- Python 3.8 or higher
- UV package manager
- Gemini API key (free from Google AI Studio)
- Firecrawl API key (free tier available)

## Setup Instructions

1. **Clone or download this project**

2. **Install dependencies using UV:**
   ```bash
   uv sync
   ```

3. **Set up environment variables:**
   - Copy `.env.example` to `.env`
   - Get your Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Get your Firecrawl API key from [Firecrawl.dev](https://firecrawl.dev/)
   - Update the `.env` file with your API keys

4. **Run the application:**
   ```bash
   uv run python app.py
   ```

5. **Open your browser and go to:**
   ```
   http://localhost:5000
   ```

## Usage

1. Enter any URL in the input field (e.g., a Chinese GitHub repository)
2. Click "Translate" to fetch and translate the content
3. View the translated content in the "Translated Content" tab
4. Use the audio controls to convert the translated text to speech
5. Select different voices from the dropdown menu
6. Switch between "Translated Content" and "Original Content" tabs

## API Keys Setup

### Gemini API Key
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Create a new API key
4. Copy the key to your `.env` file

### Firecrawl API Key
1. Go to [Firecrawl.dev](https://firecrawl.dev/)
2. Sign up for a free account
3. Get your API key from the dashboard
4. Copy the key to your `.env` file

## Project Structure

```
├── app.py                 # Main Flask application
├── templates/
│   └── index.html        # Main HTML template
├── static/
│   ├── style.css         # CSS styles
│   └── script.js         # JavaScript functionality
├── .env.example          # Environment variables template
├── pyproject.toml        # Project dependencies
└── README.md            # This file
```

## Technologies Used

- **Backend:** Flask (Python web framework)
- **AI Translation:** Google Gemini API
- **Web Scraping:** Firecrawl API
- **Frontend:** HTML5, CSS3, JavaScript
- **Audio:** Web Speech Synthesis API
- **Package Management:** UV

## Browser Compatibility

- Chrome/Chromium (recommended for best speech synthesis support)
- Firefox
- Safari
- Edge

Note: Web Speech Synthesis API works best in Chrome-based browsers.

## Troubleshooting

### Common Issues

1. **"Failed to fetch content from URL"**
   - Check if the URL is accessible
   - Some sites may block automated requests
   - Try a different URL

2. **"Translation failed"**
   - Verify your Gemini API key is correct
   - Check if you have API quota remaining

3. **Audio not working**
   - Ensure you're using a supported browser (Chrome recommended)
   - Check browser permissions for audio
   - Try selecting a different voice

4. **CORS errors**
   - The app includes CORS support, but some browsers may still show warnings
   - This is normal and shouldn't affect functionality

## License

This project is open source and available under the MIT License.
