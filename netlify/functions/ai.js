const OpenAI = require("openai");

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: "Method not allowed"
    };
  }

  try {
    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const { prompt } = JSON.parse(event.body || "{}");

    if (!prompt) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Prompt required" })
      };
    }

    const response = await client.responses.create({
      model: "gpt-5-mini",
      input: prompt
    });

    return {
      statusCode: 200,
      body: JSON.stringify({
        result: response.output_text
      })
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: "AI bilan bog‘lanishda xatolik"
      })
    };
  }
};
