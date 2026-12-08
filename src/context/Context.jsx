import { createContext, useState } from "react";
import runChat from "../config/gemini";

export const Context = createContext();

const ContextProvider = (props) => {
  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState(""); // storing the recent prompts data
  const [prevPrompts, setPrevPrompts] = useState([]); // storing the history of prompts data
  const [showResult, setShowResult] = useState(false); // displaying the result
  const [loading, setLoading] = useState(false); // for loading
  const [messages, setMessages] = useState([]); // for chat messages

  const onSent = async () => {
    if (input.trim() === "") return;

    setLoading(true);

    // Add user's message to the chat
    setMessages((prevMessages) => [...prevMessages, { type: "user", text: input }]);

    try {
      const response = await runChat(input);
      setMessages((prevMessages) => [
        ...prevMessages,
        { type: "bot", text: response },
      ]);
    } catch (error) {
      console.error("Chat request failed:", error);
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          type: "bot",
          text: "The assistant is temporarily unavailable. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
      setInput("");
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
  };
  

  return (
    <Context.Provider value={contextValue}>{props.children}</Context.Provider>
  );
};

export default ContextProvider;
