const { GoogleGenerativeAI } = require("@google/generative-ai");
const Scheme = require("../models/scheme");
require('dotenv').config();

// Initialize the Google Generative AI with the API Key
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

exports.checkEligibility = async (req, res) => {
  try {
    const { userQuery, userProfile, userName } = req.body;
    console.log(`Terminal: User query received from ${userName || 'anonymous'} ->`, userQuery);

    // Fetch active schemes from Database
    const dbSchemes = await Scheme.find();

    // Contextual system prompt containing user details and database schemes
    const systemInstruction = `
You are "SmartSubsidy AI", an expert government scheme eligibility advisor for the Smart Subsidy Portal.
Your goal is to consult citizens on which schemes they are eligible for based on their personal profile details and the actual schemes in our database.

--- CITIZEN DETAILS ---
Name: ${userName || 'Not provided'}
Profile: ${userProfile ? JSON.stringify(userProfile) : 'No profile data completed yet. Remind them to complete their profile.'}

--- AVAILABLE SCHEMES IN PORTAL DATABASE ---
${JSON.stringify(dbSchemes, null, 2)}

--- INSTRUCTIONS ---
1. Review the Citizen's Profile against the specific eligibility conditions of each database scheme:
   - State of Residence (Must match the scheme's state, unless the scheme's state is "All").
   - Annual Income (Citizen's income must be lower than or equal to the scheme's income limit).
   - Student Status, Occupation, and Gender.
2. If the user asks about eligibility, cross-reference their query with the database schemes. Highlight eligible schemes, explain why they qualify, and guide them on what benefits they receive.
3. If they don't qualify for a scheme they are asking about, explain the specific mismatch rules (e.g. "Your income of ₹3,00,000 exceeds the PM-Kisan limit of ₹2,00,000").
4. If they ask generic questions, answer politely while referencing portal features.
5. Provide responses formatted with clean Markdown structure (e.g., use headers, bold text, and bullet points). Do not write extremely long paragraphs; keep it readable and structured.
`;

    // Initialize the model with the rich system instructions
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.5-flash",
      systemInstruction: systemInstruction
    });

    const result = await model.generateContent(userQuery);
    const response = await result.response;
    const text = response.text();

    console.log("Terminal: Contextual AI successfully responded.");

    res.json({ aiResponse: text });

  } catch (error) {
    console.error("Terminal AI ERROR:", error.message);

    // Fallback response matching standard scheme advice
    res.json({ 
      aiResponse: "I'm currently processing a lot of requests. Based on common eligibility, you should look into PM-Kisan (for farmers) or PM-Vidyalakshmi (for students)." 
    });
  }
};