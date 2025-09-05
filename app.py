import os
import json
import requests
from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
import google.generativeai as genai
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app)

# Configure Gemini API
genai.configure(api_key=os.getenv('GEMINI_API_KEY'))
model = genai.GenerativeModel('gemini-2.0-flash')

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/translate', methods=['POST'])
def translate_url():
    try:
        data = request.get_json()
        url = data.get('url')
        
        if not url:
            return jsonify({'error': 'URL is required'}), 400
        
        # Fetch content using Firecrawl API directly
        firecrawl_url = "https://api.firecrawl.dev/v2/scrape"
        
        payload = {
            "url": url,
            "onlyMainContent": True,
            "maxAge": 172800000,
            "formats": ["markdown"]
        }
        
        headers = {
            "Authorization": f"Bearer {os.getenv('FIRECRAWL_API_KEY')}",
            "Content-Type": "application/json"
        }
        
        response = requests.post(firecrawl_url, json=payload, headers=headers)
        
        if response.status_code != 200:
            return jsonify({'error': f'Firecrawl API error: {response.status_code}'}), 400
        
        scrape_result = response.json()
        
        if not scrape_result or 'data' not in scrape_result or 'markdown' not in scrape_result['data']:
            return jsonify({'error': 'Failed to fetch content from URL'}), 400
        
        content = scrape_result['data']['markdown']
        
        # Translate using Gemini
        prompt = f"""
        Summarise the github readme markdown content and translate it to English in a human readable format. The content should not contain any special characters.
        Content to Summarise and Translate to English:
        {content}
        """
        
        response = model.generate_content(prompt)
        translated_text = response.text
        
        return jsonify({
            'success': True,
            'original_content': content,
            'translated_content': translated_text,
            'url': url
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
