const { GoogleGenerativeAI } = require("@google/generative-ai");

const gemini_api_key = "AIzaSyBHjoQ27ixRx3XiNbpXLeqcD8512ZOIa0g";

const googleAI = new GoogleGenerativeAI(gemini_api_key);
  const geminiConfig = {
    temperature: 0.9,
    topP: 1,
    topK: 1,
    maxOutputTokens: 4096,
  };
  const geminiModel = googleAI.getGenerativeModel({
    model: "gemini-pro",
    geminiConfig,
  });

//   const destination = "Sydney, Australia";

//   const prompt = `What is the distance between Melbourne, Australia and ${destination}?`;

  

  async function generateContent(prompt) {
    const result = await geminiModel.generateContent(prompt);
    
    return result.response.text();
  }
   

  module.exports = {generateContent};