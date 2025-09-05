let currentTranslatedText = '';
let speechSynthesis = window.speechSynthesis;
let currentUtterance = null;

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    // Handle Enter key in URL input
    document.getElementById('urlInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            translateUrl();
        }
    });
});

async function translateUrl() {
    const urlInput = document.getElementById('urlInput');
    const translateBtn = document.getElementById('translateBtn');
    const btnText = document.getElementById('btnText');
    const loadingSpinner = document.getElementById('loadingSpinner');
    const resultsSection = document.getElementById('results');
    const errorMessage = document.getElementById('errorMessage');
    
    const url = urlInput.value.trim();
    
    if (!url) {
        showError('Please enter a valid URL');
        return;
    }
    
    // Show loading state
    translateBtn.disabled = true;
    btnText.style.display = 'none';
    loadingSpinner.style.display = 'inline';
    resultsSection.style.display = 'none';
    errorMessage.style.display = 'none';
    
    try {
        const response = await fetch('/translate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ url: url })
        });
        
        const data = await response.json();
        
        if (data.success) {
            displayResults(data);
        } else {
            showError(data.error || 'Translation failed');
        }
    } catch (error) {
        showError('Network error: ' + error.message);
    } finally {
        // Reset button state
        translateBtn.disabled = false;
        btnText.style.display = 'inline';
        loadingSpinner.style.display = 'none';
    }
}

function displayResults(data) {
    const resultsSection = document.getElementById('results');
    const translatedText = document.getElementById('translatedText');
    const originalText = document.getElementById('originalText');
    
    // Store translated text for audio playback 
    // Display content
    //Remove special characters
    const cleanedText = data.translated_content.replace(/[^\x20-\x7E]/g, '');
    currentTranslatedText = cleanedText;
    translatedText.innerHTML = cleanedText;
    originalText.textContent = data.original_content;
    
    // Show results
    resultsSection.style.display = 'block';
    
    // Enable audio controls
    document.getElementById('playBtn').disabled = false;
    
    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

function showTab(tabName) {
    // Hide all panels
    document.querySelectorAll('.content-panel').forEach(panel => {
        panel.classList.remove('active');
    });
    
    // Remove active class from all tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected panel
    document.getElementById(tabName + 'Content').classList.add('active');
    
    // Add active class to clicked tab
    event.target.classList.add('active');
}

function playAudio() {
    if (!currentTranslatedText) {
        showError('No text available for audio playback');
        return;
    }
    
    // Stop any current speech
    stopAudio();
    
    const voiceSelect = document.getElementById('voiceSelect');
    const selectedVoiceIndex = voiceSelect.value;
    
    // Create new utterance
    currentUtterance = new SpeechSynthesisUtterance(currentTranslatedText);
    
    // Set voice if selected
    if (selectedVoiceIndex) {
        const voices = speechSynthesis.getVoices();
        currentUtterance.voice = voices[selectedVoiceIndex];
    }
    
    // Configure speech settings
    currentUtterance.rate = 0.9;
    currentUtterance.pitch = 1;
    currentUtterance.volume = 1;
    
    // Update button states
    document.getElementById('playBtn').disabled = true;
    document.getElementById('stopBtn').disabled = false;
    
    // Handle speech events
    currentUtterance.onend = function() {
        document.getElementById('playBtn').disabled = false;
        document.getElementById('stopBtn').disabled = true;
    };
    
    currentUtterance.onerror = function(event) {
        console.error('Speech synthesis error:', event.error);
        showError('Audio playback failed: ' + event.error);
        document.getElementById('playBtn').disabled = false;
        document.getElementById('stopBtn').disabled = true;
    };
    
    // Start speech
    speechSynthesis.speak(currentUtterance);
}

function stopAudio() {
    if (currentUtterance) {
        speechSynthesis.cancel();
        currentUtterance = null;
    }
    
    document.getElementById('playBtn').disabled = false;
    document.getElementById('stopBtn').disabled = true;
}

function showError(message) {
    const errorMessage = document.getElementById('errorMessage');
    errorMessage.textContent = message;
    //errorMessage.style.display = 'block';
    
    // Hide error after 5 seconds
    setTimeout(() => {
        errorMessage.style.display = 'none';
    }, 5000);
}