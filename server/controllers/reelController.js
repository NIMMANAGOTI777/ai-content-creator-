const OpenAI = require("openai");

const openai = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

function buildReelPrompt({ topic, tone, trendMode, domain }) {
  const domainSection = domain ? `\nFocus Area: ${domain}.` : "";
  const trendNote = trendMode
    ? `\nUse trending Gen Z phrases: build mode, locked in, execution mode, ship it, in the lab, NIAT builders, demo day, hackathon ready.`
    : "";

  return `You are a Social Media Reel Director for NIAT (NxtWave Institute of Advanced Technologies).

Generate 3 complete Instagram Reel production scripts for NIAT's campus community — builders, hackers, and innovators.

NIAT CONTEXT:
- Hackathons, buildathons, AI/Robotics/Data Science projects
- Student startups, internship journeys, campus innovation labs
- Builder mindset: ship fast, build real, break limits
- Gen Z college students who value authenticity and creation

BRIEF:
Topic: ${topic}
Tone: ${tone}${domainSection}${trendNote}

RULES:
- Make reels shootable on phone cameras by students
- Focus on real campus situations — not corporate
- Quick cuts, Gen Z pacing, short lines
- Avoid long dialogues — keep it punchy
- Make builders want to share it

For each reel, return a complete production script.

Return ONLY a valid JSON array with exactly 3 objects. Each object must follow this exact structure:
[
  {
    "title": "Short catchy reel title",
    "theme": "What the reel is about",
    "duration": "e.g. 30 sec",
    "hook": "Powerful opening line or visual description for first 2-3 seconds",
    "scenes": [
      {
        "timestamp": "0–3 sec",
        "visual": "What the camera shows",
        "textOnScreen": "Overlay text",
        "audio": "Music or dialogue"
      }
    ],
    "voiceover": "Full voiceover/dialogue script if applicable, or empty string",
    "onScreenText": ["Short caption 1", "Short caption 2"],
    "cameraStyle": "e.g. vlog style, fast cuts, handheld, cinematic",
    "musicVibes": "Music/trend suggestion",
    "endingMoment": "The climax or reveal moment",
    "caption": "Full Instagram-ready caption with emojis",
    "hookLine": "Scroll-stopping first line for the caption",
    "cta": "Call to action line"
  }
]

Output ONLY valid JSON array, no extra text or markdown.`;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function callWithRetry(messages, maxRetries = 3) {
  let lastErr;
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await openai.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages,
        temperature: 0.9,
        max_tokens: 3000,
      });
    } catch (err) {
      lastErr = err;
      if ((err.status === 429 || err.status >= 500) && attempt < maxRetries) {
        const delay = Math.pow(2, attempt) * 1000;
        console.log(`Attempt ${attempt} failed (${err.status}). Retrying in ${delay / 1000}s...`);
        await sleep(delay);
        continue;
      }
      throw err;
    }
  }
  throw lastErr;
}

async function generateReelScripts(req, res) {
  try {
    const { topic, tone, trendMode, domain } = req.body;

    if (!topic || !tone) {
      return res.status(400).json({ error: "Topic and tone are required." });
    }

    const prompt = buildReelPrompt({ topic, tone, trendMode, domain });

    const completion = await callWithRetry([
      {
        role: "system",
        content:
          "You are a Social Media Reel Director for NIAT. You create complete reel production scripts for Gen Z builders. Always respond with valid JSON array only.",
      },
      { role: "user", content: prompt },
    ]);

    let raw = completion.choices[0].message.content.trim();
    if (raw.startsWith("```")) {
      raw = raw.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "");
    }

    const scripts = JSON.parse(raw);

    return res.json({ success: true, scripts });
  } catch (err) {
    console.error("Reel script error:", err.message);

    if (err.code === "invalid_api_key" || err.status === 401) {
      return res.status(401).json({ error: "Invalid Groq API key." });
    }
    if (err.status === 429) {
      return res.status(429).json({ error: "Rate limit hit. Wait a moment and try again." });
    }
    if (err instanceof SyntaxError) {
      return res.status(500).json({ error: "Failed to parse AI response. Try regenerating." });
    }
    return res.status(500).json({ error: "Something went wrong. Please try again." });
  }
}

module.exports = { generateReelScripts };
