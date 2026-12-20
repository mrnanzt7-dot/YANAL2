import React from 'react';
import { HeadphoneOff, Headphones, Mic, MicOff, Settings } from 'lucide-react';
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
    <div className="flex h-[56px] shrink-0 items-center justify-between gap-1.5 border-t border-white/[0.06] bg-[#0b0e14] px-2.5">
      <button
        onClick={onOpenProfileSettings}
        className="flex min-w-0 flex-1 items-center gap-2 rounded-lg p-1 text-right transition-colors hover:bg-white/[0.05] focus-visible:outline-2 focus-visible:outline-[#6366f1]"
        title="إعدادات الحساب والحالة"
      >
        <Avatar
          src={profile.photoURL}
          name={profile.displayName}
          size="sm"
          status={profile.status}
          ringColor="border-[#0b0e14]"
        />
        <div className="min-w-0 flex-1">
          <div className="truncate text-[13px] font-semibold leading-tight text-[#f1f5f9]">
            {profile.displayName}
          </div>
          <div className="truncate text-[11px] leading-tight text-[#8b95ad]">
            {profile.customStatus || STATUS_LABELS[profile.status]}
          </div>
        </div>
      </button>

      <div className="flex shrink-0 items-center gap-0.5">
        <button
          onClick={onToggleMute}
          title={muted || deafened ? 'إلغاء كتم الميكروفون' : 'كتم الميكروفون'}
          aria-label={muted || deafened ? 'إلغاء كتم الميكروفون' : 'كتم الميكروفون'}
          className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-[#6366f1] ${
            muted || deafened
              ? 'bg-red-500/15 text-red-400 hover:bg-red-500/25'
              : 'text-[#8b95ad] hover:bg-white/[0.06] hover:text-white'
          }`}
        >
          {muted || deafened ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
        </button>

        <button
          onClick={onToggleDeafen}
          title={deafened ? 'تشغيل الصوت' : 'كتم الصوت'}
          aria-label={deafened ? 'تشغيل الصوت' : 'كتم الصوت'}
          className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-[#6366f1] ${
            deafened
              ? 'bg-red-500/15 text-red-400 hover:bg-red-500/25'
              : 'text-[#8b95ad] hover:bg-white/[0.06] hover:text-white'
          }`}
        >
          {deafened ? <HeadphoneOff className="h-4 w-4" /> : <Headphones className="h-4 w-4" />}
        </button>

        <button
          onClick={onOpenProfileSettings}
          title="الإعدادات"
          aria-label="الإعدادات"
          className="flex h-8 w-8 items-center justify-center rounded-lg text-[#8b95ad] transition-colors hover:bg-white/[0.06] hover:text-white focus-visible:outline-2 focus-visible:outline-[#6366f1]"
        >
          <Settings className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
