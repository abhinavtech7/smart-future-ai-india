
import {createRequire as ___nfyCreateRequire} from "module";
import {fileURLToPath as ___nfyFileURLToPath} from "url";
import {dirname as ___nfyPathDirname} from "path";
let __filename=___nfyFileURLToPath(import.meta.url);
let __dirname=___nfyPathDirname(___nfyFileURLToPath(import.meta.url));
let require=___nfyCreateRequire(import.meta.url);


// netlify/functions/chat.mjs
import { GoogleGenAI } from "@google/genai";
var chat_default = async (request) => {
  if (request.method !== "POST") {
    return Response.json(
      { error: "Method not allowed" },
      { status: 405 }
    );
  }
  try {
    const { message } = await request.json();
    if (!message || typeof message !== "string") {
      return Response.json(
        { error: "Please enter a message." },
        { status: 400 }
      );
    }
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return Response.json(
        { error: "API key not configured." },
        { status: 500 }
      );
    }
    const ai = new GoogleGenAI({ apiKey });
    const result = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: message
    });
    return Response.json({
      reply: result.text || "No response received."
    });
  } catch (error) {
    console.error("Gemini error:", error);
    return Response.json(
      { error: "AI request failed. Please try again." },
      { status: 500 }
    );
  }
};
export {
  chat_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsibmV0bGlmeS9mdW5jdGlvbnMvY2hhdC5tanMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIlxyXG5pbXBvcnQgeyBHb29nbGVHZW5BSSB9IGZyb20gXCJAZ29vZ2xlL2dlbmFpXCI7XHJcblxyXG5leHBvcnQgZGVmYXVsdCBhc3luYyAocmVxdWVzdCkgPT4ge1xyXG4gIGlmIChyZXF1ZXN0Lm1ldGhvZCAhPT0gXCJQT1NUXCIpIHtcclxuICAgIHJldHVybiBSZXNwb25zZS5qc29uKFxyXG4gICAgICB7IGVycm9yOiBcIk1ldGhvZCBub3QgYWxsb3dlZFwiIH0sXHJcbiAgICAgIHsgc3RhdHVzOiA0MDUgfVxyXG4gICAgKTtcclxuICB9XHJcblxyXG4gIHRyeSB7XHJcbiAgICBjb25zdCB7IG1lc3NhZ2UgfSA9IGF3YWl0IHJlcXVlc3QuanNvbigpO1xyXG5cclxuICAgIGlmICghbWVzc2FnZSB8fCB0eXBlb2YgbWVzc2FnZSAhPT0gXCJzdHJpbmdcIikge1xyXG4gICAgICByZXR1cm4gUmVzcG9uc2UuanNvbihcclxuICAgICAgICB7IGVycm9yOiBcIlBsZWFzZSBlbnRlciBhIG1lc3NhZ2UuXCIgfSxcclxuICAgICAgICB7IHN0YXR1czogNDAwIH1cclxuICAgICAgKTtcclxuICAgIH1cclxuXHJcbiAgICBjb25zdCBhcGlLZXkgPSBwcm9jZXNzLmVudi5HRU1JTklfQVBJX0tFWTtcclxuXHJcbiAgICBpZiAoIWFwaUtleSkge1xyXG4gICAgICByZXR1cm4gUmVzcG9uc2UuanNvbihcclxuICAgICAgICB7IGVycm9yOiBcIkFQSSBrZXkgbm90IGNvbmZpZ3VyZWQuXCIgfSxcclxuICAgICAgICB7IHN0YXR1czogNTAwIH1cclxuICAgICAgKTtcclxuICAgIH1cclxuXHJcbiAgICBjb25zdCBhaSA9IG5ldyBHb29nbGVHZW5BSSh7IGFwaUtleSB9KTtcclxuXHJcbiAgICBjb25zdCByZXN1bHQgPSBhd2FpdCBhaS5tb2RlbHMuZ2VuZXJhdGVDb250ZW50KHtcclxuICAgICAgbW9kZWw6IFwiZ2VtaW5pLTMuOC1mbGFzaFwiLFxyXG4gICAgICBjb250ZW50czogbWVzc2FnZSxcclxuICAgIH0pO1xyXG5cclxuICAgIHJldHVybiBSZXNwb25zZS5qc29uKHtcclxuICAgICAgcmVwbHk6IHJlc3VsdC50ZXh0IHx8IFwiTm8gcmVzcG9uc2UgcmVjZWl2ZWQuXCJcclxuICAgIH0pO1xyXG5cclxuICB9IGNhdGNoIChlcnJvcikge1xyXG4gICAgY29uc29sZS5lcnJvcihcIkdlbWluaSBlcnJvcjpcIiwgZXJyb3IpO1xyXG5cclxuICAgIHJldHVybiBSZXNwb25zZS5qc29uKFxyXG4gICAgICB7IGVycm9yOiBcIkFJIHJlcXVlc3QgZmFpbGVkLiBQbGVhc2UgdHJ5IGFnYWluLlwiIH0sXHJcbiAgICAgIHsgc3RhdHVzOiA1MDAgfVxyXG4gICAgKTtcclxuICB9XHJcbn07XHJcbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7QUFDQSxTQUFTLG1CQUFtQjtBQUU1QixJQUFPLGVBQVEsT0FBTyxZQUFZO0FBQ2hDLE1BQUksUUFBUSxXQUFXLFFBQVE7QUFDN0IsV0FBTyxTQUFTO0FBQUEsTUFDZCxFQUFFLE9BQU8scUJBQXFCO0FBQUEsTUFDOUIsRUFBRSxRQUFRLElBQUk7QUFBQSxJQUNoQjtBQUFBLEVBQ0Y7QUFFQSxNQUFJO0FBQ0YsVUFBTSxFQUFFLFFBQVEsSUFBSSxNQUFNLFFBQVEsS0FBSztBQUV2QyxRQUFJLENBQUMsV0FBVyxPQUFPLFlBQVksVUFBVTtBQUMzQyxhQUFPLFNBQVM7QUFBQSxRQUNkLEVBQUUsT0FBTywwQkFBMEI7QUFBQSxRQUNuQyxFQUFFLFFBQVEsSUFBSTtBQUFBLE1BQ2hCO0FBQUEsSUFDRjtBQUVBLFVBQU0sU0FBUyxRQUFRLElBQUk7QUFFM0IsUUFBSSxDQUFDLFFBQVE7QUFDWCxhQUFPLFNBQVM7QUFBQSxRQUNkLEVBQUUsT0FBTywwQkFBMEI7QUFBQSxRQUNuQyxFQUFFLFFBQVEsSUFBSTtBQUFBLE1BQ2hCO0FBQUEsSUFDRjtBQUVBLFVBQU0sS0FBSyxJQUFJLFlBQVksRUFBRSxPQUFPLENBQUM7QUFFckMsVUFBTSxTQUFTLE1BQU0sR0FBRyxPQUFPLGdCQUFnQjtBQUFBLE1BQzdDLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxJQUNaLENBQUM7QUFFRCxXQUFPLFNBQVMsS0FBSztBQUFBLE1BQ25CLE9BQU8sT0FBTyxRQUFRO0FBQUEsSUFDeEIsQ0FBQztBQUFBLEVBRUgsU0FBUyxPQUFPO0FBQ2QsWUFBUSxNQUFNLGlCQUFpQixLQUFLO0FBRXBDLFdBQU8sU0FBUztBQUFBLE1BQ2QsRUFBRSxPQUFPLHVDQUF1QztBQUFBLE1BQ2hELEVBQUUsUUFBUSxJQUFJO0FBQUEsSUFDaEI7QUFBQSxFQUNGO0FBQ0Y7IiwKICAibmFtZXMiOiBbXQp9Cg==
