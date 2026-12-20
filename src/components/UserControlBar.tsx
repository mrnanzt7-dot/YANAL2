import React from 'react';
import { ChevronDown, HeadphoneOff, Headphones, Mic, MicOff, Settings } from 'lucide-react';
import { STATUS_LABELS, UserPublicProfile } from '../types/chat';
import { Avatar } from './Avatar';

interface UserControlBarProps {
  profile: UserPublicProfile;
  muted: boolean;
  deafened: boolean;
  onToggleMute: () => void;
  onToggleDeafen: () => void;
  onOpenProfileSettings: () => void;
}

export const UserControlBar: React.FC<UserControlBarProps> = ({
  profile,
  muted,
  deafened,
  onToggleMute,
  onToggleDeafen,
  onOpenProfileSettings,
}) => {
  return (
    <div className="shrink-0 p-2 pt-1">
      <div className="flex h-[56px] items-center justify-between gap-1 rounded-xl border border-white/[0.06] bg-[#1f1f23] px-2 shadow-lg">
        <button
          onClick={onOpenProfileSettings}
          className="flex min-w-0 flex-1 items-center gap-2 rounded-lg p-1 text-right transition-colors hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-[#5865f2]"
          title="إعدادات الحساب والحالة"
        >
          <Avatar
            src={profile.photoURL}
            name={profile.displayName}
            size="sm"
            status={profile.status}
            ringColor="border-[#1f1f23]"
          />
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13px] font-semibold leading-tight text-[#f2f3f5]">
              {profile.displayName}
            </div>
            <div className="truncate text-[11px] leading-tight text-[#949ba4]">
              {profile.customStatus || STATUS_LABELS[profile.status]}
            </div>
          </div>
        </button>

        <div className="flex shrink-0 items-center gap-0.5">
          <button
            onClick={onToggleMute}
            title={muted || deafened ? 'إلغاء كتم الميكروفون' : 'كتم الميكروفون'}
            aria-label={muted || deafened ? 'إلغاء كتم الميكروفون' : 'كتم الميكروفون'}
            className={`flex h-8 items-center justify-center gap-0.5 rounded-lg px-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-[#5865f2] ${
              muted || deafened
                ? 'bg-[#da373c]/20 text-[#f23f43] hover:bg-[#da373c]/30'
                : 'text-[#b5bac1] hover:bg-white/[0.08] hover:text-white'
            }`}
          >
            {muted || deafened ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            <ChevronDown className="h-3 w-3 opacity-70" />
          </button>

          <button
            onClick={onToggleDeafen}
            title={deafened ? 'تشغيل الصوت' : 'كتم الصوت'}
            aria-label={deafened ? 'تشغيل الصوت' : 'كتم الصوت'}
            className={`flex h-8 items-center justify-center gap-0.5 rounded-lg px-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-[#5865f2] ${
              deafened
                ? 'bg-[#da373c]/20 text-[#f23f43] hover:bg-[#da373c]/30'
                : 'text-[#b5bac1] hover:bg-white/[0.08] hover:text-white'
            }`}
          >
            {deafened ? <HeadphoneOff className="h-4 w-4" /> : <Headphones className="h-4 w-4" />}
            <ChevronDown className="h-3 w-3 opacity-70" />
          </button>

          <button
            onClick={onOpenProfileSettings}
            title="الإعدادات"
            aria-label="الإعدادات"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#b5bac1] transition-colors hover:bg-white/[0.08] hover:text-white focus-visible:outline-2 focus-visible:outline-[#5865f2]"
          >
            <Settings className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
