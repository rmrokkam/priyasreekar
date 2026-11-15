import React, { useState, useRef, useEffect } from 'react';
import './ChatWidget.css';

// The assistant naturally writes **bold** markdown; the chat bubbles are
// plain text, so render just that one construct instead of showing the
// literal asterisks.
function renderFormattedText(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) =>
    part.startsWith('**') && part.endsWith('**') && part.length > 4 ? (
      <strong key={i}>{part.slice(2, -2)}</strong>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    ),
  );
}

export default function ChatWidget({ t }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  const handleSend = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || sending) return;

    setMessages((prev) => [...prev, { role: 'user', text }]);
    setInput('');
    setSending(true);

    try {
      const res = await fetch('/api/wedding/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      });
      const data = await res.json();
      const replyText = res.ok ? data.reply : data.error || t('chatError');
      setMessages((prev) => [...prev, { role: 'assistant', text: replyText }]);
    } catch {
      setMessages((prev) => [...prev, { role: 'assistant', text: t('chatError') }]);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="rw-chat">
      {open ? (
        <div className="rw-chat-panel">
          <div className="rw-chat-header">
            <span>{t('chatTitle')}</span>
            <button type="button" className="rw-chat-close" onClick={() => setOpen(false)} aria-label={t('chatClose')}>
              ×
            </button>
          </div>
          <div className="rw-chat-messages" ref={listRef}>
            <div className="rw-chat-bubble rw-chat-bubble-assistant">{t('chatGreeting')}</div>
            {messages.map((m, i) => (
              <div
                key={i}
                className={`rw-chat-bubble ${m.role === 'user' ? 'rw-chat-bubble-user' : 'rw-chat-bubble-assistant'}`}
              >
                {m.role === 'assistant' ? renderFormattedText(m.text) : m.text}
              </div>
            ))}
            {sending ? (
              <div className="rw-chat-bubble rw-chat-bubble-assistant rw-chat-typing">
                <span className="rw-chat-dot" />
                <span className="rw-chat-dot" />
                <span className="rw-chat-dot" />
              </div>
            ) : null}
          </div>
          <form className="rw-chat-input-row" onSubmit={handleSend}>
            <input
              type="text"
              className="rw-chat-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('chatPlaceholder')}
              disabled={sending}
            />
            <button type="submit" className="rw-btn rw-btn-primary rw-chat-send" disabled={sending || !input.trim()}>
              {t('chatSend')}
            </button>
          </form>
        </div>
      ) : null}

      <button type="button" className="rw-chat-fab" onClick={() => setOpen((v) => !v)}>
        {open ? '×' : t('chatButton')}
      </button>
    </div>
  );
}
