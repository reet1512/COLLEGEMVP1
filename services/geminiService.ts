import { GoogleGenAI } from "@google/genai";

// Initialize the Google GenAI client
// The API key is injected from the environment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Extracts text from a base64 encoded image using Gemini 2.5 Flash.
 * This replaces the Tesseract.js requirement with a more robust AI solution.
 */
export const extractTextFromImage = async (base64Data: string, mimeType: string = 'image/jpeg'): Promise<string> => {
  try {
    // We strip the data URL prefix if it exists to get just the base64 string
    const base64String = base64Data.includes('base64,')
      ? base64Data.split('base64,')[1]
      : base64Data;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64String
            }
          },
          {
            text: "Please transcribe the text from this image exactly as it appears. If it is handwritten notes, do your best to digitize them into clean Markdown format. Do not add any introductory or concluding remarks, just the extracted text."
          }
        ]
      }
    });

    return response.text || "";
  } catch (error) {
    console.error("Gemini OCR Error:", error);
    throw new Error("Failed to extract text from image. Please try again.");
  }
};

/**
 * Summarizes a note using Gemini AI.
 * Creates a concise, well-structured summary of the note content.
 */
export const summarizeNote = async (noteTitle: string, noteBody: string): Promise<string> => {
  try {
    const prompt = `You are an expert at summarizing educational notes. Please create a concise, well-structured summary of the following note.

Title: ${noteTitle}

Content:
${noteBody}

Instructions:
- Create a clear, concise summary (3-5 bullet points)
- Highlight the key concepts and main ideas
- Use markdown formatting for better readability
- Keep it educational and focused
- If there are important formulas, definitions, or examples, include them
- Make it easy to review and study from

Provide ONLY the summary, no introductory text.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            text: prompt
          }
        ]
      }
    });

    return response.text || "Unable to generate summary.";
  } catch (error) {
    console.error("Gemini Summarization Error:", error);
    throw new Error("Failed to generate summary. Please try again.");
  }
};