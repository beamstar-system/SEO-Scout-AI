import { GoogleGenAI } from "@google/genai";
import { Lead, OutreachDraft } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Helper to sanitize JSON from Markdown code blocks
const extractJson = (text: string): string => {
  let cleanText = text.trim();
  // Remove markdown code blocks if present
  if (cleanText.startsWith("```json")) {
    cleanText = cleanText.replace(/^```json/, "").replace(/```$/, "");
  } else if (cleanText.startsWith("```")) {
    cleanText = cleanText.replace(/^```/, "").replace(/```$/, "");
  }
  return cleanText.trim();
};

export const findLeads = async (niche: string, location: string): Promise<Lead[]> => {
  const model = "gemini-2.5-flash";
  
  const prompt = `
    You are an expert SEO Lead Generation Agent.
    Task: Find 5-7 businesses in the niche "${niche}" located in "${location}".
    Focus on businesses that might have weak online presence, bad reviews, or missing websites.
    
    Output Requirement:
    Return a STRICT JSON array. Do not include any conversational text outside the JSON.
    
    Each object in the array must have:
    - id: A unique string id
    - name: Business Name
    - url: Website URL (or "No Website" if not found)
    - location: Address or City
    - seoScore: A number between 1-100 (estimate based on visibility, 100 is perfect, <50 is a lead)
    - painPoints: An array of strings (e.g., "Slow site", "No HTTPS", "Bad reviews", "Generic content")
    - opportunitySummary: A 1-sentence explanation of why they need help.
    - contactPossible: boolean (true if you think they can be contacted)
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        // Note: We cannot use responseMimeType: 'application/json' with googleSearch tool currently
        // so we rely on prompt engineering and parsing.
      },
    });

    const text = response.text || "[]";
    const jsonStr = extractJson(text);
    const leads: Lead[] = JSON.parse(jsonStr);
    
    // Fallback validation to ensure it's an array
    if (!Array.isArray(leads)) {
      throw new Error("Invalid format received from AI");
    }

    return leads;
  } catch (error) {
    console.error("Error finding leads:", error);
    throw new Error("Failed to gather leads. Please try again.");
  }
};

export const generateOutreachEmail = async (lead: Lead): Promise<OutreachDraft> => {
  const model = "gemini-2.5-flash";
  
  const prompt = `
    Write a cold outreach email to "${lead.name}".
    Context: I am an SEO agency.
    Their Problem: ${lead.opportunitySummary}.
    Specific Pain Points: ${lead.painPoints.join(", ")}.
    Their Website: ${lead.url}.
    
    Goal: Get them to book a free audit call.
    Tone: Professional, concise, helpful, not salesy.
    
    Output Format:
    Return a JSON object with "subject" and "body" keys.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text || "{}";
    const draft: OutreachDraft = JSON.parse(text);
    return draft;
  } catch (error) {
    console.error("Error generating email:", error);
    return {
      subject: "Error generating draft",
      body: "Could not generate email draft at this time."
    };
  }
};