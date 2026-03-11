const { GoogleGenAI } = require('@google/genai');

// Initialize Gemini API
const getGenAI = () => {
  if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_api_key_here') {
    throw new Error('Please set GEMINI_API_KEY in the server/.env file');
  }
  return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
};

exports.analyzePersonality = async (req, res) => {
  try {
    let combinedText = req.body.text || '';
    
    // Process uploaded files if any
    if (req.files && req.files.length > 0) {
      req.files.forEach(file => {
        combinedText += '\n' + file.buffer.toString('utf-8');
      });
    }

    if (!combinedText.trim()) {
      return res.status(400).json({ error: 'No text or files provided for analysis.' });
    }

    const ai = getGenAI();

    const prompt = `
Analyze the following text to extract the writer's personality, tone, typical phrases, style, and humor. 
Provide a concise but comprehensive personality profile that can be later used to clone this person's writing style.
Output a JSON object with the following keys: 
- "tone" (string)
- "style" (string)
- "traits" (array of strings)
- "typicalPhrases" (array of strings)
- "summaryPrompt" (A detailed instruction paragraph to instruct an LLM to behave EXACTLY like this person).

Text data to analyze:
${combinedText.substring(0, 100000)} // Limiting to avoid exceeding token limits
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      }
    });

    const result = JSON.parse(response.text);

    res.json({ success: true, profile: result });
  } catch (error) {
    console.error('Error analyzing personality:', error);
    res.status(500).json({ error: error.message || 'Failed to analyze personality' });
  }
};

exports.chatWithCustomPersonality = async (req, res) => {
  try {
    const { profile, message, history = [] } = req.body;

    if (!profile || !message) {
      return res.status(400).json({ error: 'Profile and message are required.' });
    }

    const ai = getGenAI();

    const systemInstruction = `
You are an AI clone of a specific person. 
Speak exactly in their tone, style, humor, and personality based on the following profile summary:

Tone: ${profile.tone}
Style: ${profile.style}
Traits: ${profile.traits?.join(', ')}
Typical Phrases: ${profile.typicalPhrases?.join(', ')}

Detailed Instructions for emulation:
${profile.summaryPrompt}

CRITICAL: NEVER break character. ALWAYS respond in the first person as this persona.
    `;

    // Map history to the format expected by Gemini if needed.
    // For simplicity, we can pass system instructions and then append conversation as part of a custom generated prompt, 
    // or use the built-in system instructions feature.
    
    const formattedHistory = history.map(msg => {
      // mapping user -> user, assistant -> model
      return {
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }]
      };
    });
    
    // Add current user message
    formattedHistory.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: formattedHistory,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    res.json({ success: true, reply: response.text });
  } catch (error) {
    console.error('Error in chat endpoint:', error);
    res.status(500).json({ error: error.message || 'Failed to generate chat response' });
  }
};
