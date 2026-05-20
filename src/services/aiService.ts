// REAL Gemini API integration logic
const GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY';
const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

export const getAIResponse = async (prompt: string, context: string = '') => {
  try {
    const response = await fetch(`${API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `You are a helpful, emotionally intelligent relationship assistant for a couple's app called "Love Link".
                   Your tone is warm, supportive, and wise.
                   Context: ${context}

                   User request: ${prompt}`
          }]
        }]
      })
    });

    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error('AI Service Error:', error);
    return "I'm here for you, but I'm having a little trouble connecting right now. Let's try again in a moment.";
  }
};

export const getRelationshipSuggestions = async () => {
  const prompt = "Give me 3 quick, romantic ideas for a couple to connect today. Keep them short and sweet.";
  return getAIResponse(prompt);
};

export const getMoodAwareResponse = async (mood: string) => {
  const prompt = `My partner/we are feeling ${mood}. Give me some emotional support and a small suggestion.`;
  return getAIResponse(prompt);
};
