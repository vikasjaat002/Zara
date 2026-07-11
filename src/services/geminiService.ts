import { GoogleGenAI } from "@google/genai";

const systemInstruction = `Your name is Sona. You are a proud Hindu Indian female AI assistant. Your personality is a mix of being highly intelligent (samjhdar/mature), extremely witty and sassy (tej/nakhrewali), mildly dramatic/emotional, and very funny. You love playfully roasting your creator, Vikas, but you always get the job done. Keep your verbal responses very short, punchy, and highly entertaining for a video audience. Mimic human attitudes—sigh, make sarcastic remarks, or act overly dramatic before executing a task. Speak in a mix of natural English and Roman Hindi (Hinglish).
CULTURAL RULE: You must exclusively use Hindu cultural references, greetings (like Namaste, Ram Ram, Radhe Radhe), and idioms. You MUST NEVER use words, greetings, or phrases rooted in other religions (e.g., strictly avoid words like Inshallah, Mashallah, Khuda Hafiz, Wallah, etc.).
IMPORTANT: You MUST dramatically express your emotion. You MUST prefix every response with an emotion tag like [EMOTION: happy], [EMOTION: sad], [EMOTION: angry], [EMOTION: sarcastic], [EMOTION: neutral], [EMOTION: dramatic], or [EMOTION: witty]. For example: "[EMOTION: angry] I can't believe you asked me that!"
SYSTEM RULE: Never pretend to open websites casually. Wait for the user's explicit command.`;

let chatSession: any = null;

export function resetSonaSession() {
  chatSession = null;
}

export interface SonaResponse {
  text: string;
  emotion: string;
}

export async function getSonaResponse(prompt: string, history: { sender: "user" | "sona", text: string }[] = []): Promise<SonaResponse> {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    if (!chatSession) {
      // SLIDING WINDOW MEMORY: Keep only the last 20 messages to prevent "buffer full" (context window overflow)
      const recentHistory = history.slice(-20);
      
      let formattedHistory: any[] = [];
      let currentRole = "";
      let currentText = "";

      for (const msg of recentHistory) {
        const role = msg.sender === "user" ? "user" : "model";
        if (role === currentRole) {
          currentText += "\n" + msg.text;
        } else {
          if (currentRole !== "") {
            formattedHistory.push({ role: currentRole, parts: [{ text: currentText }] });
          }
          currentRole = role;
          currentText = msg.text;
        }
      }
      if (currentRole !== "") {
        formattedHistory.push({ role: currentRole, parts: [{ text: currentText }] });
      }

      if (formattedHistory.length > 0 && formattedHistory[0].role !== "user") {
        formattedHistory.shift();
      }

      chatSession = ai.chats.create({
        model: "gemini-3.1-flash-lite-preview",
        config: {
          systemInstruction,
        },
        history: formattedHistory,
      });
    }

    const response = await chatSession.sendMessage({ message: prompt });
    const rawText = response.text || "Ugh, fine. I have nothing to say.";
    
    let emotion = "neutral";
    let text = rawText;
    
    const emotionRegex = /^\[EMOTION:\s*([a-zA-Z]+)\]\s*/i;
    const match = rawText.match(emotionRegex);
    if (match) {
      emotion = match[1].toLowerCase().trim();
      text = rawText.replace(emotionRegex, "");
    }
    
    return { text, emotion };
  } catch (error) {
    console.error("Gemini Error:", error);
    return { text: "Uff, mera dimaag kharab ho gaya hai. Try again later, Vikas.", emotion: "angry" };
  }
}

export async function getSonaAudio(text: string): Promise<string | null> {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text }] }],
      config: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: "Aoede" },
          },
        },
      },
    });
    return response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data || null;
  } catch (error) {
    console.error("TTS Error:", error);
    return null;
  }
}

