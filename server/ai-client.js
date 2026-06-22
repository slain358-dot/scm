function createAiClient(config) {
  function getAiProvider() {
    if (config.geminiApiKey) {
      return "gemini";
    }
    if (config.groqApiKey) {
      return "groq";
    }
    if (config.openAiApiKey) {
      return "openai";
    }
    return null;
  }

  async function callGemini(systemPrompt, userPrompt) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${config.geminiModel}:generateContent?key=${config.geminiApiKey}`;
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: [{ role: "user", parts: [{ text: userPrompt }] }],
        generationConfig: { maxOutputTokens: 1200, temperature: 0.7 },
      }),
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(payload.error?.message || `Gemini HTTP ${response.status}`);
    }
    const analysis = (payload.candidates?.[0]?.content?.parts || [])
      .map((part) => part.text || "")
      .join("")
      .trim();
    return { analysis, modelUsed: `gemini/${config.geminiModel}` };
  }

  async function callOpenAiCompatible(url, apiKey, model, systemPrompt, userPrompt) {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        max_tokens: 1200,
        temperature: 0.7,
      }),
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(payload.error?.message || `HTTP ${response.status}`);
    }
    return {
      analysis: payload.choices?.[0]?.message?.content?.trim() || "",
      modelUsed: model,
    };
  }

  async function callAiProvider(provider, systemPrompt, userPrompt) {
    if (provider === "gemini") {
      return callGemini(systemPrompt, userPrompt);
    }
    if (provider === "groq") {
      return callOpenAiCompatible(
        "https://api.groq.com/openai/v1/chat/completions",
        config.groqApiKey,
        config.groqModel,
        systemPrompt,
        userPrompt
      );
    }
    return callOpenAiCompatible(
      "https://api.openai.com/v1/chat/completions",
      config.openAiApiKey,
      config.openAiModel,
      systemPrompt,
      userPrompt
    );
  }

  return { callAiProvider, getAiProvider };
}

module.exports = { createAiClient };
