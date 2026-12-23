import { useEffect, useRef, useState } from "react";
import { useAI } from "../hooks/useAI";
import type { AIToolset } from "../hooks/useAITools";
import type { Settings } from "../hooks/useSettings";
import Icon from "./Icon";
import ToolCard from "./ToolCard";

interface AIPanelProps {
  settings: Settings;
  tools: AIToolset;
  onClose: () => void;
}

export default function AIPanel({ settings, tools, onClose }: AIPanelProps) {
  const { messages, status, send, stop, clear } = useAI(settings, tools);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const wasVisibleRef = useRef(false);

  useEffect(() => {
    const isVisible =
      window.getComputedStyle(
        scrollRef.current?.closest(".nova-ai-sidebar") ?? document.body
      ).width !== "0px";
    if (isVisible && !wasVisibleRef.current) {
      inputRef.current?.focus();
    }
    wasVisibleRef.current = isVisible;
  });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = () => {
    if (status.state === "streaming" || status.state === "connecting") return;
    const text = input.trim();
    if (!text) return;
    setInput("");
    send(text);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const isBusy =
    status.state === "streaming" ||
    status.state === "connecting" ||
    status.state === "tool";

  return (
    <div className="nova-ai">
      <div className="nova-ai-grid" aria-hidden="true" />
      <header className="nova-ai-header">
        <div className="nova-ai-brand">
          <span
            className={`nova-ai-status nova-ai-status--${status.state}`}
            aria-hidden="true"
          />
          <h1 className="nova-ai-title">Assistant</h1>
        </div>
        <div className="nova-ai-header-actions">
          {messages.length > 0 && (
            <button
              className="nova-ai-icon-btn"
              onClick={clear}
              title="Clear conversation"
              aria-label="Clear conversation"
            >
              <Icon name="clear" size={15} />
            </button>
          )}
          <button
            className="nova-ai-icon-btn"
            onClick={onClose}
            title="Close"
            aria-label="Close"
          >
            <Icon name="close" size={14} />
          </button>
        </div>
      </header>

      <div className="nova-ai-body" ref={scrollRef}>
        {messages.length === 0 && (
          <div className="nova-ai-empty">
            <div className="nova-ai-empty-title">How can I help?</div>
            <div className="nova-ai-empty-sub">
              Ask a question, or have me open a site, search the web or
              manage your tabs.
            </div>
          </div>
        )}

        {messages.map((msg, idx) => {
          if (msg.hidden) return null;
          if (msg.role === "user") {
            return (
              <div key={idx} className="nova-ai-msg nova-ai-msg--user">
                <div className="nova-ai-msg-role">You</div>
                <div className="nova-ai-msg-content">{msg.content}</div>
              </div>
            );
          }
          if (msg.role === "assistant") {
            return (
              <div key={idx} className="nova-ai-msg nova-ai-msg--assistant">
                <div className="nova-ai-msg-role">Assistant</div>
                {(msg.content || !msg.toolCalls?.length) && (
                  <div className="nova-ai-msg-content">
                    {msg.content || (
                      <span className="nova-ai-cursor-blink">▋</span>
                    )}
                  </div>
                )}
                {msg.toolCalls && msg.toolCalls.length > 0 && (
                  <div className="nova-tool-stack">
                    {msg.toolCalls.map((tc) => (
                      <ToolCard key={tc.id} record={tc} />
                    ))}
                  </div>
                )}
              </div>
            );
          }
          return null;
        })}

        {status.state === "connecting" && (
          <div className="nova-ai-thinking">
            <span className="nova-ai-thinking-dot" />
            <span className="nova-ai-thinking-dot" />
            <span className="nova-ai-thinking-dot" />
            <span className="nova-ai-thinking-text">Connecting…</span>
          </div>
        )}

        {status.state === "error" && status.error && (
          <div className="nova-ai-error">
            <div className="nova-ai-error-title">Couldn’t reach the assistant</div>
            <div className="nova-ai-error-body">{status.error}</div>
            <div className="nova-ai-error-hint">
              Make sure llama.cpp is running at {settings.aiServerUrl}
            </div>
          </div>
        )}
      </div>

      <footer className="nova-ai-footer">
        <textarea
          ref={inputRef}
          className="nova-ai-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={isBusy ? "Working…" : "Message the assistant"}
          disabled={isBusy}
          rows={1}
        />
        {isBusy ? (
          <button
            className="nova-ai-send nova-ai-send--stop"
            onClick={stop}
            title="Stop generation"
            aria-label="Stop generation"
          >
            <Icon name="stop" size={14} />
          </button>
        ) : (
          <button
            className="nova-ai-send"
            onClick={handleSubmit}
            disabled={!input.trim()}
            title="Send"
            aria-label="Send"
          >
            <Icon name="send" size={15} />
          </button>
        )}
      </footer>
    </div>
  );
}