import React, { useEffect, useRef, useState } from 'react';
import { MessageCircle, SendHorizontal } from 'lucide-react';
import { DmMessageDoc, DmThreadDoc, formatMessageTime, LIMITS } from '../types/chat';
import { Avatar } from './Avatar';

interface DmChatAreaProps {
  thread: DmThreadDoc | null;
  messages: DmMessageDoc[];
  currentUserId: string;
  onSendMessage: (content: string) => Promise<void>;
}

export const DmChatArea: React.FC<DmChatAreaProps> = ({
  thread,
  messages,
  currentUserId,
  onSendMessage,
}) => {
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, thread?.id]);

  if (!thread) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center bg-[#131722] p-8 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#6366f1]/15 text-[#a5b4fc] ring-1 ring-[#6366f1]/25">
          <MessageCircle className="h-8 w-8" />
        </div>
        <h2 className="font-display text-xl font-bold text-[#f1f5f9]">الرسائل الخاصة</h2>
        <p className="mt-2 max-w-sm text-sm leading-6 text-[#8b96ad]">
          اختر محادثة من القائمة اليمنى، أو اضغط على أيقونة البحث عن شخص لبدء محادثة جديدة.
        </p>
      </div>
    );
  }

  const isA = thread.userAId === currentUserId;
  const otherName = isA ? thread.userBName : thread.userAName;
  const otherAvatar = isA ? thread.userBAvatar : thread.userAAvatar;

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const clean = draft.trim();
    if (!clean || sending) return;
    setSending(true);
    try {
      await onSendMessage(clean);
      setDraft('');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="flex min-w-0 flex-1 flex-col bg-[#131722]">
      <header className="flex h-14 shrink-0 items-center gap-2.5 border-b border-white/[0.06] bg-[#131722]/90 px-5 backdrop-blur-sm">
        <Avatar src={otherAvatar} name={otherName} size="xs" />
        <h1 className="font-display text-[15px] font-bold text-[#f1f5f9]">{otherName}</h1>
      </header>

      <div className="custom-scroll flex-1 overflow-y-auto px-5 py-5">
        <div className="mb-6 border-b border-white/[0.06] pb-5">
          <Avatar src={otherAvatar} name={otherName} size="xl" />
          <h2 className="mt-3 font-display text-2xl font-bold text-[#f1f5f9]">{otherName}</h2>
          <p className="mt-1 text-sm text-[#8b96ad]">
            هذه بداية محادثتك الخاصة مع {otherName}.
          </p>
        </div>

        <div className="space-y-3">
          {messages.map((msg) => (
            <div key={msg.id} className="animate-message-in flex items-start gap-3 rounded-xl px-2 py-1 hover:bg-[#181d2a]">
              <Avatar src={msg.authorAvatar} name={msg.authorName} size="md" className="mt-0.5" />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-[14px] font-semibold text-[#f1f5f9]">{msg.authorName}</span>
                  <span className="font-mono text-[11px] tabular-nums text-[#64748b]">
                    {formatMessageTime(msg.createdAt)}
                  </span>
                </div>
                <p className="whitespace-pre-wrap break-words text-[14.5px] leading-[1.6] text-[#e2e8f0]">
                  {msg.content}
                </p>
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>
      </div>

      <div className="shrink-0 px-5 pt-1 pb-5">
        <form
          onSubmit={handleSubmit}
          className="flex items-end gap-2 rounded-2xl border border-white/[0.08] bg-[#0c0f16] px-4 py-2 transition-colors focus-within:border-[#6366f1]/50"
        >
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            maxLength={LIMITS.messageContentMax}
            rows={1}
            placeholder={`مراسلة @${otherName}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit();
              }
            }}
            className="max-h-32 flex-1 resize-none bg-transparent py-1.5 text-[14.5px] leading-relaxed text-[#f1f5f9] placeholder-[#64748b] outline-none"
          />
          <button
            type="submit"
            disabled={!draft.trim() || sending}
            aria-label="إرسال الرسالة"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#6366f1] text-white transition-colors hover:bg-[#5457e6] disabled:cursor-not-allowed disabled:bg-[#181d2b] disabled:text-[#475569]"
          >
            <SendHorizontal className="h-4 w-4 rotate-180" />
          </button>
        </form>
      </div>
    </div>
  );
};
