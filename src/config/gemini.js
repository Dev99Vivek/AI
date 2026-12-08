export default async function runChat(prompt) {
  const response = await fetch("/api/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ prompt }),
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.error || "Unable to reach the AI service.");
  }

  if (typeof payload.text !== "string" || !payload.text.trim()) {
    throw new Error("The AI service returned an empty response.");
  }

  return payload.text;
}
