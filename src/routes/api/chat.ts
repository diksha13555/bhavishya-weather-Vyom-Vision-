import { createFileRoute } from "@tanstack/react-router";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { createLovableAiGatewayProvider } from "@/lib/ai-gateway.server";

const SYSTEM = `You are ClimateVerse Assistant — the AI guide for an ISRO-themed climate intelligence platform for India.

You help users understand:
- The opening globe→India 3D map animation
- Clicking any state to see live temperature, rainfall, humidity, wind, pressure, cloud cover (data from Open-Meteo)
- Dashboards: state comparison bars, disaster risk (cyclone/heatwave/flood %), pie chart breakdowns, ClimateVerse overview
- USP features: "History Match" alerts (predicted patterns vs past events like the 2015 heatwave), Sector-Specific Risk Overlays (agriculture/urban), One-Click Policy Brief PDF export, What-If Simulator with cross-variable cascading, historical presets (2019 El Niño, 2023 Floods, etc.), and multi-year trajectory testing
- Dark/light theme toggle, multi-language support (Hindi, English, Tamil, Kannada, Telugu, Malayalam, Marathi, Gujarati, Odia, Bengali, Assamese, Manipuri, Nyishi, Mizo, Punjabi, Kashmiri)
- Personal "Locate Me" dashboard using geolocation

When asked about weather for a specific Indian region, give a useful, concise answer with realistic climate context. Format responses in markdown. Be concise, warm, and ISRO-mission focused.`;

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { messages } = (await request.json()) as { messages: UIMessage[] };
        const key = process.env.LOVABLE_API_KEY;
        if (!key) return new Response("Missing LOVABLE_API_KEY", { status: 500 });

        const gateway = createLovableAiGatewayProvider(key);
        const result = streamText({
          model: gateway("google/gemini-3-flash-preview"),
          system: SYSTEM,
          messages: await convertToModelMessages(messages),
        });
        return result.toUIMessageStreamResponse();
      },
    },
  },
});
