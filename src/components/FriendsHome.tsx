import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Headphones,
  MessageCircle,
  MonitorUp,
  Search,
  Sparkles,
  Store,
  Trophy,
  UserPlus,
  Users,
  Volume2,
} from 'lucide-react';
import {
  ChannelDoc,
  DmThreadDoc,
  UserPublicProfile,
  VoiceParticipantDoc,
} from '../types/chat';
import { FoundUserSummary } from '../lib/firestoreActions';
import { Avatar } from './Avatar';
import { HomeSection } from './DmSidebar';
import { PWAInstallButton } from './PWAInstallButton';

interface FriendsHomeProps {
  section: HomeSection;
  profile: UserPublicProfile;
  threads: DmThreadDoc[];
  voiceParticipantsByChannel: Record<string, VoiceParticipantDoc[]>;
  channels: ChannelDoc[];
  hasJoinedServers: boolean;
  onSelectThread: (threadId: string) => void;
  onLookupByUsername: (username: string) => Promise<FoundUserSummary | null>;
  onStartDm: (target: { uid: string; displayName: string; photoURL: string }) => Promise<void>;
  onOpenCreateServer: () => void;
  onOpenProfileSettings: () => void;
}

export const FriendsHome: React.FC<FriendsHomeProps> = ({
  section,
  profile,
  threads,
  voiceParticipantsByChannel,
  channels,
  hasJoinedServers,
  onSelectThread,
  onLookupByUsername,
  onStartDm,
  onOpenCreateServer,
  onOpenProfileSettings,
}) => {
  const [friendTab, setFriendTab] = useState<'all' | 'online' | 'add'>('all');
  const [searchInput, setSearchInput] = useState('');
  const [searching, setSearching] = useState(false);
  const [foundUser, setFoundUser] = useState<FoundUserSummary | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);

  const friendsList = useMemo(() => {
    return threads.map((t) => {
      const isA = t.userAId === profile.uid;
      return {
        threadId: t.id,
        uid: isA ? t.userBId : t.userAId,
        displayName: isA ? t.userBName : t.userAName,
        photoURL: isA ? t.userBAvatar : t.userAAvatar,
        lastMessageText: t.lastMessageText,
      };
    });
  }, [threads, profile.uid]);

  const activeVoiceItems = useMemo(() => {
    const out: Array<{ participant: VoiceParticipantDoc; channelName: string }> = [];
    for (const [chId, list] of Object.entries(voiceParticipantsByChannel)) {
      const chName = channels.find((c) => c.id === chId)?.name || 'غرفة صوتية';
      for (const p of list) {
        if (p.uid !== profile.uid) {
          out.push({ participant: p, channelName: chName });
        }
      }
    }
    return out;
  }, [voiceParticipantsByChannel, channels, profile.uid]);

  const handleAddFriendSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchInput.trim();
    if (!q) return;
    setSearching(true);
    setFoundUser(null);
    setSearchError(null);
    try {
      const res = await onLookupByUsername(q);
      if (!res) {
        setSearchError('لم يتم العثور على مستخدم بهذا الاسم بالضبط. تأكد من الإملاء.');
      } else if (res.uid === profile.uid) {
        setSearchError('هذا اسم المستخدم الخاص بك!');
      } else {
        setFoundUser(res);
      }
    } catch {
      setSearchError('حدث خطأ أثناء البحث. حاول مرة أخرى.');
    } finally {
      setSearching(false);
    }
  };

  if (section === 'nitro') {
    return (
      <div className="flex min-w-0 flex-1 flex-col bg-[#1a1a1e]">
        <header className="flex h-12 shrink-0 items-center gap-2.5 border-b border-white/[0.06] px-5">
          <Sparkles className="h-5 w-5 text-[#e879f9]" />
          <h1 className="font-display text-[15px] font-bold text-[#f2f3f5]">مجلس نيترو</h1>
          <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#121214]">
            جديد
          </span>
        </header>
        <div className="custom-scroll flex-1 overflow-y-auto p-6">
          <div className="mx-auto max-w-2xl rounded-2xl border border-[#a855f7]/30 bg-gradient-to-br from-[#3b1c5a]/60 via-[#202024] to-[#1a1a1e] p-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#5865f2] text-white">
              <Sparkles className="h-7 w-7" />
            </div>
            <h2 className="font-display text-2xl font-bold text-white">كل مزايا مجلس مفتوحة مجاناً</h2>
            <p className="mt-2 text-sm text-[#b5bac1]">
              مشاركة شاشة بجودة عالية، تحكم عن بُعد، قنوات صوتية مباشرة، وتطبيقات ويندوز وأندرويد
              — بدون اشتراكات حالياً.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-3 text-right sm:grid-cols-3">
              <div className="rounded-xl border border-white/[0.06] bg-[#121214]/70 p-4">
                <MonitorUp className="mb-2 h-5 w-5 text-[#5865f2]" />
                <div className="text-sm font-bold text-white">بث 1080p</div>
                <p className="mt-1 text-xs text-[#949ba4]">مشاركة الشاشة والصوت بسرعة 60 إطاراً.</p>
              </div>
              <div className="rounded-xl border border-white/[0.06] bg-[#121214]/70 p-4">
                <Headphones className="mb-2 h-5 w-5 text-[#23a55a]" />
                <div className="text-sm font-bold text-white">صوت مباشر</div>
                <p className="mt-1 text-xs text-[#949ba4]">اتصال WebRTC ثنائي الاتجاه داخل الغرف.</p>
              </div>
              <div className="rounded-xl border border-white/[0.06] bg-[#121214]/70 p-4">
                <Users className="mb-2 h-5 w-5 text-[#e879f9]" />
                <div className="text-sm font-bold text-white">سيرفرات غير محدودة</div>
                <p className="mt-1 text-xs text-[#949ba4]">أنشئ مجموعاتك الخاصة وادعُ أصدقاءك.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (section === 'shop') {
    return (
      <div className="flex min-w-0 flex-1 flex-col bg-[#1a1a1e]">
        <header className="flex h-12 shrink-0 items-center gap-2.5 border-b border-white/[0.06] px-5">
          <Store className="h-5 w-5 text-[#f2f3f5]" />
          <h1 className="font-display text-[15px] font-bold text-[#f2f3f5]">المتجر</h1>
        </header>
        <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#202024] text-[#949ba4] ring-1 ring-white/[0.08]">
            <Store className="h-8 w-8" />
          </div>
          <h2 className="font-display text-xl font-bold text-white">متجر المظاهر قريباً</h2>
          <p className="mt-2 max-w-md text-sm text-[#949ba4]">
            يمكنك حالياً تخصيص اسمك وحالتك الشخصية مجاناً من إعدادات الحساب.
          </p>
          <button
            type="button"
            onClick={onOpenProfileSettings}
            className="mt-5 rounded-lg bg-[#5865f2] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#4752c4]"
          >
            فتح إعدادات الحساب
          </button>
        </div>
      </div>
    );
  }

  if (section === 'quests') {
    const quests = [
      {
        title: 'ابدأ أول محادثة خاصة',
        desc: 'ابحث عن صديق باسم المستخدم وابدأ الدردشة معه مباشرة.',
        done: threads.length > 0,
        action: () => setFriendTab('add'),
      },
      {
        title: 'أنشئ سيرفرك الخاص',
        desc: 'أضف قنوات نصية وصوتية وشارك رابط الدعوة مع أصدقائك.',
        done: hasJoinedServers,
        action: onOpenCreateServer,
      },
      {
        title: 'ثبّت تطبيق مجلس',
        desc: 'حمّل نسخة ويندوز (.exe) أو أندرويد (.apk) للوصول السريع.',
        done: false,
      },
    ];

    return (
      <div className="flex min-w-0 flex-1 flex-col bg-[#1a1a1e]">
        <header className="flex h-12 shrink-0 items-center gap-2.5 border-b border-white/[0.06] px-5">
          <Trophy className="h-5 w-5 text-[#e879f9]" />
          <h1 className="font-display text-[15px] font-bold text-[#f2f3f5]">المهام</h1>
          <span className="rounded-full bg-[#5865f2] px-2 py-0.5 text-[10px] font-bold text-white">
            جديد
          </span>
        </header>
        <div className="custom-scroll flex-1 overflow-y-auto p-6">
          <div className="mx-auto max-w-2xl space-y-3">
            {quests.map((q) => (
              <div
                key={q.title}
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/[0.06] bg-[#202024] p-4"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <CheckCircle2
                    className={`mt-0.5 h-5 w-5 shrink-0 ${
                      q.done ? 'text-[#23a55a]' : 'text-[#72767d]'
                    }`}
                  />
                  <div>
                    <div className="text-sm font-bold text-white">{q.title}</div>
                    <p className="mt-0.5 text-xs text-[#949ba4]">{q.desc}</p>
                  </div>
                </div>
                {q.done ? (
                  <span className="rounded-lg bg-[#23a55a]/15 px-3 py-1 text-xs font-semibold text-[#6ee7b7]">
                    مكتملة
                  </span>
                ) : q.action ? (
                  <button
                    type="button"
                    onClick={q.action}
                    className="rounded-lg bg-[#5865f2] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#4752c4]"
                  >
                    ابدأ الآن
                  </button>
                ) : (
                  <div className="w-full sm:w-56">
                    <PWAInstallButton variant="button" className="w-full py-2 text-xs" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Default: Friends Home (exact match to screenshot)
  return (
    <div className="flex min-w-0 flex-1 flex-col bg-[#1a1a1e]">
      {/* Friends Top Toolbar */}
      <header className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-white/[0.06] px-4">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <div className="flex shrink-0 items-center gap-2 text-sm font-bold text-[#f2f3f5]">
            <Users className="h-5 w-5 text-[#949ba4]" />
            <span>الأصدقاء</span>
          </div>
          <span className="h-1 w-1 rounded-full bg-[#4e5058]" aria-hidden="true" />
          <button
            type="button"
            onClick={() => setFriendTab('online')}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
              friendTab === 'online'
                ? 'bg-[#2a2a2f] text-white'
                : 'text-[#949ba4] hover:bg-[#242429] hover:text-white'
            }`}
          >
            متصل
          </button>
          <button
            type="button"
            onClick={() => setFriendTab('all')}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
              friendTab === 'all'
                ? 'bg-[#2a2a2f] text-white'
                : 'text-[#949ba4] hover:bg-[#242429] hover:text-white'
            }`}
          >
            الكل
          </button>
          <button
            type="button"
            onClick={() => {
              setFriendTab('add');
              setFoundUser(null);
              setSearchError(null);
            }}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              friendTab === 'add'
                ? 'bg-[#4752c4] text-white'
                : 'bg-[#5865f2] text-white hover:bg-[#4752c4]'
            }`}
          >
            إضافة صديق
          </button>
        </div>

        <button
          type="button"
          onClick={() => setFriendTab('add')}
          title="إضافة صديق"
          aria-label="إضافة صديق"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#b5bac1] transition-colors hover:bg-[#242429] hover:text-white"
        >
          <UserPlus className="h-4.5 w-4.5" />
        </button>
      </header>

      {/* Split Content: Friends List + Active Now */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {/* Center Friends Area */}
        <div className="custom-scroll flex flex-1 flex-col overflow-y-auto p-6">
          {friendTab === 'add' ? (
            <div className="max-w-xl">
              <h2 className="font-display text-base font-bold text-[#f2f3f5]">إضافة صديق</h2>
              <p className="mt-1 text-xs text-[#949ba4]">
                يمكنك إضافة صديق والبدء بمحادثته عبر اسم المستخدم الخاص به بالضبط.
              </p>

              <form
                onSubmit={handleAddFriendSearch}
                className="mt-4 flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#121214] p-2 focus-within:border-[#5865f2]"
              >
                <Search className="mr-2 h-4 w-4 shrink-0 text-[#72767d]" />
                <input
                  type="text"
                  autoFocus
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="أدخل اسم المستخدم..."
                  className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder-[#72767d] outline-none"
                />
                <button
                  type="submit"
                  disabled={searching || !searchInput.trim()}
                  className="shrink-0 rounded-lg bg-[#5865f2] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#4752c4] disabled:opacity-50"
                >
                  {searching ? 'جاري البحث...' : 'بحث'}
                </button>
              </form>

              {searchError && (
                <div className="mt-3 rounded-xl border border-[#da373c]/30 bg-[#da373c]/10 px-4 py-2.5 text-xs text-red-300">
                  {searchError}
                </div>
              )}

              {foundUser && (
                <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#202024] p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <Avatar src={foundUser.photoURL} name={foundUser.displayName} size="md" ringColor="border-[#202024]" />
                    <div className="min-w-0">
                      <div className="truncate text-sm font-bold text-white">
                        {foundUser.displayName}
                      </div>
                      <div className="truncate text-xs text-[#949ba4]">@{foundUser.username}</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onStartDm({
                        uid: foundUser.uid,
                        displayName: foundUser.displayName,
                        photoURL: foundUser.photoURL,
                      })
                    }
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#5865f2] px-4 py-2 text-xs font-semibold text-white hover:bg-[#4752c4]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>مراسلة</span>
                  </button>
                </div>
              )}
            </div>
          ) : friendsList.length === 0 ? (
            <div className="flex flex-1 items-center justify-center text-center text-sm text-[#949ba4]">
              لا يوجد أصدقاء متصلون حالياً. عد لاحقاً!
            </div>
          ) : (
            <div className="space-y-1">
              <div className="mb-2 text-[11px] font-semibold tracking-wide text-[#949ba4]">
                {friendTab === 'online' ? 'متصل' : 'جميع الأصدقاء'} — {friendsList.length}
              </div>
              {friendsList.map((f) => (
                <div
                  key={f.threadId}
                  className="flex items-center justify-between gap-3 rounded-xl border-t border-white/[0.05] px-3 py-3 transition-colors hover:bg-[#242429]"
                >
                  <button
                    type="button"
                    onClick={() => onSelectThread(f.threadId)}
                    className="flex min-w-0 flex-1 items-center gap-3 text-right"
                  >
                    <Avatar
                      src={f.photoURL}
                      name={f.displayName}
                      size="md"
                      status="online"
                      ringColor="border-[#1a1a1e]"
                    />
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-[#f2f3f5]">
                        {f.displayName}
                      </div>
                      <div className="truncate text-xs text-[#949ba4]">
                        {f.lastMessageText || 'متصل'}
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectThread(f.threadId)}
                    title="فتح المحادثة"
                    aria-label="فتح المحادثة"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#121214] text-[#b5bac1] transition-colors hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Active Now Panel (exact match to screenshot) */}
        <aside className="custom-scroll hidden w-[340px] shrink-0 overflow-y-auto border-r border-white/[0.06] bg-[#1a1a1e] p-5 lg:block">
          <h2 className="font-display text-lg font-bold text-[#f2f3f5]">نشط الآن</h2>

          {activeVoiceItems.length === 0 ? (
            <div className="mt-4 rounded-xl border border-white/[0.06] bg-[#202024] p-6 text-center">
              <div className="text-sm font-bold text-[#f2f3f5]">الأمور هادئة حالياً...</div>
              <p className="mt-1.5 text-xs leading-5 text-[#949ba4]">
                عندما يبدأ أحد الأصدقاء نشاطاً — مثل التحدث في غرفة صوتية أو مشاركة الشاشة — سيظهر
                هنا!
              </p>
            </div>
          ) : (
            <div className="mt-4 space-y-2.5">
              {activeVoiceItems.map((item) => (
                <div
                  key={item.participant.uid}
                  className="rounded-xl border border-white/[0.06] bg-[#202024] p-3.5"
                >
                  <div className="flex items-center gap-2.5">
                    <Avatar
                      src={item.participant.photoURL}
                      name={item.participant.displayName}
                      size="sm"
                      status="online"
                      ringColor="border-[#202024]"
                    />
                    <div className="min-w-0">
                      <div className="truncate text-sm font-bold text-white">
                        {item.participant.displayName}
                      </div>
                      <div className="flex items-center gap-1 text-[11px] text-[#949ba4]">
                        <Volume2 className="h-3 w-3 text-[#23a55a]" />
                        <span className="truncate">{item.channelName}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};
