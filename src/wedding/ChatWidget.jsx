import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useLanguage } from '../LanguageContext';
import { UI_TEXT, DEFAULT_LANGUAGE } from './translations';
import './ChatWidget.css';

const DEFAULT_WIDTH = 340;
const DEFAULT_HEIGHT = 460;
const MIN_WIDTH = 280;
const MIN_HEIGHT = 320;
const MAX_WIDTH = 640;
const MAX_HEIGHT = 800;
const MARGIN = 20;
const FAB_CLEARANCE = 70; // keeps the default panel from overlapping the FAB button
const RESIZE_BREAKPOINT = 768; // above this width, resizing is allowed; at/below, move-only

// The assistant naturally writes **bold**, *italic*, and occasionally
// "# Heading" markdown; the chat bubbles are plain text, so render just
// those constructs instead of showing the literal asterisks/hashes.
// Headings are folded into bold (there's no bigger-text style in a chat
// bubble anyway) before the bold/italic split below runs.
function renderFormattedText(text) {
  const withoutHeadingMarkers = text.replace(/^#{1,6}\s+(.*)$/gm, '**$1**');
  const parts = withoutHeadingMarkers.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={i}>{part.slice(1, -1)}</em>;
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() => window.innerWidth > RESIZE_BREAKPOINT);
  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth > RESIZE_BREAKPOINT);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return isDesktop;
}

function getDefaultPanel() {
  const width = clamp(DEFAULT_WIDTH, MIN_WIDTH, window.innerWidth - MARGIN * 2);
  const height = clamp(DEFAULT_HEIGHT, MIN_HEIGHT, window.innerHeight - MARGIN * 2 - FAB_CLEARANCE);
  return {
    width,
    height,
    left: window.innerWidth - width - MARGIN,
    top: window.innerHeight - height - MARGIN - FAB_CLEARANCE,
  };
}

export default function ChatWidget() {
  const { language } = useLanguage();
  const t = (key) => UI_TEXT[language][key] ?? UI_TEXT[DEFAULT_LANGUAGE][key];
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [panel, setPanel] = useState(null);
  const listRef = useRef(null);
  const dragRef = useRef(null);
  const isDesktop = useIsDesktop();

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  // Keep the panel on-screen and within size limits if the viewport changes
  // (window resize, device rotation) while it's open.
  useEffect(() => {
    const onResize = () => {
      setPanel((prev) => {
        if (!prev) return prev;
        const width = clamp(prev.width, MIN_WIDTH, window.innerWidth - MARGIN * 2);
        const height = clamp(prev.height, MIN_HEIGHT, window.innerHeight - MARGIN * 2);
        return {
          width,
          height,
          left: clamp(prev.left, 0, Math.max(0, window.innerWidth - width)),
          top: clamp(prev.top, 0, Math.max(0, window.innerHeight - height)),
        };
      });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handlePointerMove = useCallback((e) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;

    if (drag.mode === 'move') {
      setPanel((prev) => ({
        ...prev,
        left: clamp(drag.origLeft + dx, 0, Math.max(0, window.innerWidth - prev.width)),
        top: clamp(drag.origTop + dy, 0, Math.max(0, window.innerHeight - prev.height)),
      }));
    } else if (drag.mode === 'resize') {
      // Resizing from the top-left handle: dragging up/left grows the panel
      // while the bottom-right corner stays put.
      const maxWidth = Math.min(MAX_WIDTH, drag.origLeft + drag.origWidth);
      const maxHeight = Math.min(MAX_HEIGHT, drag.origTop + drag.origHeight);
      const newWidth = clamp(drag.origWidth - dx, MIN_WIDTH, maxWidth);
      const newHeight = clamp(drag.origHeight - dy, MIN_HEIGHT, maxHeight);
      setPanel({
        width: newWidth,
        height: newHeight,
        left: drag.origLeft + (drag.origWidth - newWidth),
        top: drag.origTop + (drag.origHeight - newHeight),
      });
    }
  }, []);

  const handlePointerUp = useCallback(() => {
    dragRef.current = null;
    document.body.classList.remove('rw-chat-dragging');
    window.removeEventListener('pointermove', handlePointerMove);
    window.removeEventListener('pointerup', handlePointerUp);
    window.removeEventListener('pointercancel', handlePointerUp);
  }, [handlePointerMove]);

  const beginDrag = (mode) => (e) => {
    if (!panel) return;
    e.preventDefault();
    dragRef.current = {
      mode,
      startX: e.clientX,
      startY: e.clientY,
      origLeft: panel.left,
      origTop: panel.top,
      origWidth: panel.width,
      origHeight: panel.height,
    };
    document.body.classList.add('rw-chat-dragging');
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
  };

  const handleToggle = () => {
    setOpen((wasOpen) => {
      const next = !wasOpen;
      if (next && !panel) {
        setPanel(getDefaultPanel());
      }
      return next;
    });
  };

  const handleSend = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || sending) return;

    // Captured before appending the new user bubble below — this is
    // everything said so far in the conversation, so the agent actually
    // has memory of earlier turns (e.g. "checkin" → "Kiran") instead of
    // treating every message as a fresh, unrelated request.
    const history = messages.map((m) => ({ role: m.role, content: m.text }));

    setMessages((prev) => [...prev, { role: 'user', text }]);
    setInput('');
    setSending(true);

    try {
      const res = await fetch('/api/wedding/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history }),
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
    <>
      {open && panel ? (
        <div
          className="rw-chat-panel"
          style={{ left: panel.left, top: panel.top, width: panel.width, height: panel.height }}
        >
          {isDesktop ? (
            <div
              className="rw-chat-resize-handle"
              onPointerDown={beginDrag('resize')}
              aria-hidden="true"
            />
          ) : null}
          <div className="rw-chat-header" onPointerDown={beginDrag('move')}>
            <span>{t('chatTitle')}</span>
            <button
              type="button"
              className="rw-chat-close"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => setOpen(false)}
              aria-label={t('chatClose')}
            >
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

      <button type="button" className="rw-chat-fab" onClick={handleToggle}>
        {open ? '×' : t('chatButton')}
      </button>
    </>
  );
}
