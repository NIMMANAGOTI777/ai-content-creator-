const OpenAI = require("openai");

// Groq is free: console.groq.com — 30 RPM, 14,400 req/day
const openai = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

const TRENDING_WORDS = [
  "build mode", "locked in", "coming soon", "only selected",
  "execution mode", "real engineering", "prototype ready",
  "next level", "AI", "startup", "innovation", "mentors",
  "labs", "industry", "final demo", "NIAT builders", "hackathon ready",
  "builder culture", "real projects", "demo day", "ship it", "in the lab",
];

function buildPrompt({ topic, tone, contentTypes, trendMode, domain }) {
  const typesStr = contentTypes.join(", ");
  const trendSection = trendMode
    ? `\nIMPORTANT: Weave in these trending words/phrases naturally: ${TRENDING_WORDS.join(", ")}.`
    : "";
  const domainSection = domain ? `\nDomain/Industry context: ${domain}.` : "";

  return `You are the official AI Content Strategist for NIAT (NxtWave Institute of Advanced Technologies).

Your role is to generate highly engaging, campus-authentic social media content ideas for NIAT students, clubs, and media teams.

NIAT CULTURE CONTEXT:
- Students here are builders, hackers, and innovators — not passive learners
- Culture: real-world projects, hackathons, buildathons, AI/Robotics/Data Science
- Student startups, entrepreneurship, internships, and industry placements
- Campus clubs, communities, mentorship programs, and innovation labs
- Gen Z college students who value authenticity, creation, and impact
- Builder mindset: ship fast, build real, break limits

CONTENT STYLE RULES:
- Say "builders", "hackers", "innovators" — never generic "students"
- Keep captions short, punchy, and social-media ready
- Energetic, motivational, but always authentic to campus culture
- Mix Gen Z slang with builder/tech energy where tone allows
- Content should make builders want to repost on Instagram and LinkedIn
- Focus on REAL creation, demo moments, lab culture — not theory or textbooks

BRIEF:
TOPIC: ${topic}
TONE: ${tone}
CONTENT TYPES REQUESTED: ${typesStr}${domainSection}${trendSection}

For each requested content type, generate 5 creative, punchy, campus-authentic, ready-to-use ideas.

Return the output as valid JSON with the following structure (only include keys for requested types):
{
  "storyIdeas": ["idea1", "idea2", ...],
  "reelIdeas": ["idea1", "idea2", ...],
  "posterText": ["idea1", "idea2", ...],
  "announcement": ["idea1", "idea2", ...],
  "carouselIdeas": ["idea1", "idea2", ...],
  "hookLines": ["idea1", "idea2", ...],
  "ctaLines": ["idea1", "idea2", ...],
  "seriesIdeas": ["idea1", "idea2", ...]
}

Content type rules:
- Story ideas: describe visual frames/slides with campus energy (lab shots, build moments, countdowns)
- Reel ideas: concept + scroll-stopping hook + flow — make it shareable
- Poster text: bold, punchy text for Instagram/print — max 10 words per idea
- Announcement: event/achievement launch copy — urgent and exciting
- Carousel ideas: multi-slide posts — include slide-by-slide breakdown
- Hook lines: first sentence that stops the scroll — surprising, relatable, bold
- CTA lines: drive action — register, apply, build, share, join the lab
- Series ideas: recurring content formats with episode/theme breakdown
- Output ONLY valid JSON, no extra text or markdown.`;
}

const CONTENT_TYPE_MAP = {
  "Story ideas": "storyIdeas",
  "Reel ideas": "reelIdeas",
  "Poster text": "posterText",
  "Announcement": "announcement",
  "Carousel ideas": "carouselIdeas",
  "Hook lines": "hookLines",
  "CTA lines": "ctaLines",
  "Series ideas": "seriesIdeas",
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function callOpenAIWithRetry(messages, maxRetries = 3) {
  let lastErr;
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await openai.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages,
        temperature: 0.9,
        max_tokens: 1500,
      });
    } catch (err) {
      lastErr = err;
      const isRateLimit = err.status === 429;
      const isServerErr = err.status >= 500;
      if ((isRateLimit || isServerErr) && attempt < maxRetries) {
        // Exponential backoff: 2s, 4s, 8s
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

async function generateContent(req, res) {
  try {
    const { topic, tone, contentTypes, trendMode, domain } = req.body;

    if (!topic || !tone || !contentTypes || contentTypes.length === 0) {
      return res.status(400).json({
        error: "Missing required fields: topic, tone, and at least one content type.",
      });
    }

    const prompt = buildPrompt({ topic, tone, contentTypes, trendMode, domain });

    const messages = [
      { role: "system", content: "You are the official AI Content Strategist for NIAT (NxtWave Institute of Advanced Technologies). You create highly engaging, campus-authentic social media content for Gen Z builders, hackers, and innovators. Always respond with valid JSON only." },
      { role: "user", content: prompt },
    ];

    const completion = await callOpenAIWithRetry(messages);

    const raw = completion.choices[0].message.content.trim();

    // Strip markdown code fences if present
    let jsonStr = raw;
    if (jsonStr.startsWith("```")) {
      jsonStr = jsonStr.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "");
    }

    const data = JSON.parse(jsonStr);

    return res.json({ success: true, data });
  } catch (err) {
    console.error("Generation error:", err.message);

    if (err.code === "invalid_api_key" || err.status === 401) {
      return res.status(401).json({ error: "Invalid Groq API key. Get a free key at console.groq.com" });
    }
    if (err.status === 429) {
      return res.status(429).json({ error: "Rate limit hit. Groq free tier: 30 req/min. Wait a moment and try again." });
    }
    if (err instanceof SyntaxError) {
      return res.status(500).json({ error: "Failed to parse AI response. Try regenerating." });
    }

    return res.status(500).json({ error: "Something went wrong. Please try again." });
  }
}

module.exports = { generateContent };
