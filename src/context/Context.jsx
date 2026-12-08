import { createContext, useState } from "react";
import runChat from "../config/gemini";

export const Context = createContext();

const ContextProvider = (props) => {
  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [prevPrompts, setPrevPrompts] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([]);

  const newChat = () => {
    setInput("");
    setRecentPrompt("");
    setMessages([]);
    setShowResult(false);
  };

  const onSent = async (promptText = input) => {
    const prompt = typeof promptText === "string" ? promptText.trim() : "";
    if (!prompt || loading) return;

    setLoading(true);
    setInput("");
    setRecentPrompt(prompt);
    setPrevPrompts((previous) =>
      [prompt, ...previous.filter((item) => item !== prompt)].slice(0, 20)
    );
    setShowResult(true);
    setMessages((previous) => [...previous, { type: "user", text: prompt }]);

    try {
      const response = await runChat(prompt);
      setMessages((previous) => [...previous, { type: "bot", text: response }]);
    } catch (error) {
      console.error("Chat request failed:", error);
      setMessages((previous) => [
        ...previous,
        {
          type: "bot",
          text: "The assistant is temporarily unavailable. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const contextValue = {
    input,
    setInput,
    recentPrompt,
    setRecentPrompt,
    prevPrompts,
    setPrevPrompts,
    showResult,
    loading,
    messages,
    onSent,
    newChat,
  };

  return (
    <Context.Provider value={contextValue}>{props.children}</Context.Provider>
  );
};

export default ContextProvider;
