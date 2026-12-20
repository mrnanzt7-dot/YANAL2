import React, { useMemo, useState } from 'react';
import { Search, UserPlus } from 'lucide-react';
import { DmThreadDoc, formatShortTime, UserPublicProfile } from '../types/chat';
import { Avatar } from './Avatar';
import { PWAInstallButton } from './PWAInstallButton';
import { UserControlBar } from './UserControlBar';

interface DmSidebarProps {
  profile: UserPublicProfile;
  threads: DmThreadDoc[];
  activeThreadId: string | null;
  muted: boolean;
  deafened: boolean;
  onSelectThread: (threadId: string) => void;
  onToggleMute: () => void;
  onToggleDeafen: () => void;
  onOpenProfileSettings: () => void;
  onOpenFindUser: () => void;
}

export const DmSidebar: React.FC<DmSidebarProps> = ({
  profile,
  threads,
  activeThreadId,
  muted,
  deafened,
  onSelectThread,
  onToggleMute,
  onToggleDeafen,
  onOpenProfileSettings,
  onOpenFindUser,
}) => {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return threads.filter((t) => {
      const otherName = t.userAId === profile.uid ? t.userBName : t.userAName;
      if (!q) return true;
      return otherName.toLowerCase().includes(q) || t.lastMessageText.toLowerCase().includes(q);
    });
  }, [threads, search, profile.uid]);

  return (
    <aside
      aria-label="الرسائل الخاصة"
      className="flex h-full w-[248px] shrink-0 flex-col border-l border-white/[0.06] bg-[#0f1219]"
    >
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-white/[0.06] px-4">
        <h2 className="font-display text-[15px] font-bold text-[#f1f5f9]">الرسائل الخاصة</h2>
        <button
          onClick={onOpenFindUser}
          title="البحث عن شخص بالاسم"
          aria-label="البحث عن شخص بالاسم"
          className="flex h-8 w-8 items-center justify-center rounded-lg text-[#94a3b8] transition-colors hover:bg-[#1b2030] hover:text-white"
        >
          <UserPlus className="h-4 w-4" />
        </button>
      </div>

      <div className="p-3">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-[#64748b]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="بحث في المحادثات..."
            className="w-full rounded-xl border border-white/[0.06] bg-[#090b10] py-2 pr-9 pl-3 text-xs text-[#e2e8f0] placeholder-[#64748b] outline-none transition-colors focus:border-[#6366f1]/60 focus:ring-2 focus:ring-[#6366f1]/20"
          />
        </div>
      </div>

      <div className="custom-scroll flex-1 space-y-1 overflow-y-auto px-2.5 pb-3">
        {filtered.length === 0 ? (
          <div className="px-3 py-8 text-center text-xs leading-6 text-[#64748b]">
            لا توجد محادثات خاصة بعد.
            <br />
            اضغط على أيقونة البحث بالأعلى لبدء محادثة مباشرة.
          </div>
        ) : (
          filtered.map((thread) => {
            const isA = thread.userAId === profile.uid;
            const otherName = isA ? thread.userBName : thread.userAName;
            const otherAvatar = isA ? thread.userBAvatar : thread.userAAvatar;
            const isActive = activeThreadId === thread.id;

            return (
              <button
                key={thread.id}
                onClick={() => onSelectThread(thread.id)}
                className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-right transition-all focus-visible:outline-2 focus-visible:outline-[#6366f1] ${
                  isActive
                    ? 'bg-[#6366f1]/[0.16] text-white ring-1 ring-[#6366f1]/30'
                    : 'text-[#94a3b8] hover:bg-[#1b2030] hover:text-[#e2e8f0]'
                }`}
              >
                <Avatar src={otherAvatar} name={otherName} size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[13px] font-medium text-inherit">{otherName}</span>
                    {thread.lastMessageAt && (
                      <span className="shrink-0 font-mono text-[10px] tabular-nums text-[#64748b]">
                        {formatShortTime(thread.lastMessageAt)}
                      </span>
                    )}
                  </div>
                  <div className="truncate text-[11px] text-[#64748b]">
                    {thread.lastMessageText || 'محادثة جديدة'}
                  </div>
                </div>
              </button>
            );
          })
        )}
      </div>

      <div className="shrink-0 px-2.5 pb-2.5">
        <PWAInstallButton variant="card" />
      </div>

      <UserControlBar
        profile={profile}
        muted={muted}
        deafened={deafened}
        onToggleMute={onToggleMute}
        onToggleDeafen={onToggleDeafen}
        onOpenProfileSettings={onOpenProfileSettings}
      />
    </aside>
  );
};
