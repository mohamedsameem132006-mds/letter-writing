import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import Groq from 'groq-sdk';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Initialize Groq API
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

app.get('/', (req, res) => {
  res.send('LetterCraft AI API is running (Groq)');
});

app.post('/api/generate', async (req, res) => {
  try {
    const { 
      situation, tone, language, 
      senderName, senderAddress, senderCityStateZip, date,
      recipientName, recipientTitle, recipientCompany, recipientAddress, recipientCityStateZip
    } = req.body;

    if (!situation) {
      return res.status(400).json({ error: 'Situation is required' });
    }

    let extraInstructions = '';
    if (senderName) extraInstructions += `\n- Sender Name: ${senderName}`;
    if (senderAddress) extraInstructions += `\n- Sender Address: ${senderAddress}`;
    if (senderCityStateZip) extraInstructions += `\n- Sender City, State, ZIP: ${senderCityStateZip}`;
    if (date) extraInstructions += `\n- Date: ${date}`;
    if (recipientName) extraInstructions += `\n- Recipient Name: ${recipientName}`;
    if (recipientTitle) extraInstructions += `\n- Recipient Title: ${recipientTitle}`;
    if (recipientCompany) extraInstructions += `\n- Recipient Company: ${recipientCompany}`;
    if (recipientAddress) extraInstructions += `\n- Recipient Address: ${recipientAddress}`;
    if (recipientCityStateZip) extraInstructions += `\n- Recipient City, State, ZIP: ${recipientCityStateZip}`;

    const prompt = `You are an expert professional letter writer. 
    Write a letter based on the following situation: "${situation}".
    The tone of the letter should be: ${tone}.
    The letter should be written in the following language: ${language}.
    
    Here are the specific details provided by the user to include in the letter header/body:
    ${extraInstructions || '(None provided)'}
    
    CRITICAL INSTRUCTION FOR DETAILS:
    Only include the header sections (like Sender Name, Address, Date, Recipient Company, etc.) IF they are explicitly provided in the list above. 
    If a specific piece of information is missing or not provided, DO NOT include a placeholder (like [Your Address] or [Company Name]). Simply omit that line from the letter entirely. Do not invent details.
    
    Do NOT include any extra conversational text or markdown code blocks. Just return the plain text of the letter itself, properly formatted with newlines.`;

    const response = await groq.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: 'llama-3.3-70b-versatile',
    });

    res.json({ letter: response.choices[0]?.message?.content || '' });
  } catch (error) {
    console.error('AI Generation Error:', error);
    res.status(500).json({ error: 'Failed to generate letter. Please check your API key.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
