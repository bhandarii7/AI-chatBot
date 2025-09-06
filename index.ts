#!/usr/bin/env node
import readline from "readline";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
dotenv.config();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

if (!process.env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY is not set in the environment variables.");
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

function ask(prompt: string) {
  return new Promise((resolve) => rl.question(prompt, resolve));
}

async function prompting(prompt: string) {
  const response: any = await ai.models.generateContent({
    model: "gemini-2.0-flash-lite",
    contents: prompt,
  });
  console.log(`AI: ${response.candidates[0].content.parts[0].text}`);
}

const chat = async () => {
  while (true) {
    const userInput: string = (await ask("You: ")) as string;

    if (userInput.toLowerCase() === "exit") {
      console.log("Exiting...");
      rl.close();
      break;
    }

    try {
      await prompting(userInput);
    } catch (error) {
      console.error("Error:", error);
    }
  }
};

chat();
