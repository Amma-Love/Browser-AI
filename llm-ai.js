const llmBtn = document.getElementById("llmBtn");

llmBtn.onclick = async () => {
  const question = input.value.trim();
  if (!question) return;

  output.textContent = "Loading Advanced AI… Please wait.";

  // Lazy load WebLLM only when requested
  const webllm = await import("https://esm.run/@mlc-ai/web-llm");
  const engine = new webllm.MLCEngine();

  // Use a light model for i3/phones
  await engine.reload("tinyllama-1.1b-chat-q4f16_1");

  output.textContent = "Advanced AI ready. Generating answer…";

  const response = await engine.chat.completions.create({
    messages: [
      { role: "system", content: "Answer briefly in simple terms." },
      { role: "user", content: question }
    ],
    max_tokens: 60
  });

  output.textContent = response.choices[0].message.content;
};
