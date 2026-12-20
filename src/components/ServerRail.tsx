import React from 'react';
import { KeyRound, MessageCircle, Plus, UserPlus } from 'lucide-react';
import { JoinedServerRef } from '../types/chat';
import { Avatar } from './Avatar';
import { PWAInstallButton } from './PWAInstallButton';

interface ServerRailProps {
  servers: JoinedServerRef[];
  activeView: 'dm' | 'server';
  activeServerId: string | null;
  onSelectDm: () => void;
  onSelectServer: (serverId: string) => void;
  onOpenCreateServer: () => void;
  onOpenJoinInvite: () => void;
  onOpenFindUser: () => void;
}

export const ServerRail: React.FC<ServerRailProps> = ({
  servers,
  activeView,
  activeServerId,
  onSelectDm,
  onSelectServer,
  onOpenCreateServer,
  onOpenJoinInvite,
  onOpenFindUser,
}) => {
  return (
    <nav
      aria-label="قائمة المساحات"
      className="flex h-full w-[68px] shrink-0 flex-col items-center gap-2 border-l border-white/[0.06] bg-[#090b10] py-3"
    >
      {/* Direct Messages Home */}
      <div className="group relative flex w-full items-center justify-center">
        <span
          aria-hidden="true"
          className={`absolute right-0 w-[3px] rounded-l-full bg-[#6366f1] transition-all duration-150 ${
            activeView === 'dm' ? 'h-7 opacity-100' : 'h-0 opacity-0 group-hover:h-4 group-hover:opacity-70'
          }`}
        />
        <button
          onClick={onSelectDm}
          title="الرسائل الخاصة"
          aria-label="الرسائل الخاصة"
          className={`flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366f1] ${
            activeView === 'dm'
              ? 'bg-[#6366f1] text-white shadow-md shadow-[#6366f1]/25'
              : 'bg-[#131722] text-[#8b95ad] hover:bg-[#1e2433] hover:text-white'
          }`}
        >
          <MessageCircle className="h-5 w-5" />
        </button>
      </div>

      {/* Find User */}
      <button
        onClick={onOpenFindUser}
        title="البحث عن شخص بالاسم"
        aria-label="البحث عن شخص بالاسم"
        className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#131722] text-[#8b95ad] transition-colors duration-150 hover:bg-[#1e2433] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366f1]"
      >
        <UserPlus className="h-[18px] w-[18px]" />
      </button>

      {servers.length > 0 && (
        <>
          <div className="my-0.5 h-px w-7 bg-white/[0.08]" aria-hidden="true" />
          <div className="custom-scroll flex w-full flex-1 flex-col items-center gap-2 overflow-y-auto px-1">
            {servers.map((srv) => {
              const isActive = activeView === 'server' && activeServerId === srv.serverId;
              return (
                <div key={srv.serverId} className="group relative flex w-full items-center justify-center">
                  <span
                    aria-hidden="true"
                    className={`absolute right-0 w-[3px] rounded-l-full bg-[#6366f1] transition-all duration-150 ${
                      isActive
                        ? 'h-7 opacity-100'
                        : 'h-0 opacity-0 group-hover:h-4 group-hover:opacity-70'
                    }`}
                  />
                  <button
                    onClick={() => onSelectServer(srv.serverId)}
                    title={srv.serverName}
                    aria-label={srv.serverName}
                    className={`overflow-hidden rounded-xl transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366f1] ${
                      isActive ? 'ring-2 ring-[#6366f1]' : 'opacity-80 hover:opacity-100'
                    }`}
                  >
                    <Avatar src={srv.iconURL} name={srv.serverName} size="lg" square className="rounded-xl" />
                  </button>
                </div>
              );
            })}
          </div>
        </>
      )}

      {servers.length === 0 && <div className="flex-1" />}

      <div className="my-0.5 h-px w-7 bg-white/[0.08]" aria-hidden="true" />

      <button
        onClick={onOpenCreateServer}
        title="إنشاء سيرفر جديد"
        aria-label="إنشاء سيرفر جديد"
        className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#131722] text-[#10b981] transition-colors duration-150 hover:bg-[#10b981] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10b981]"
      >
        <Plus className="h-5 w-5" />
      </button>

      <button
        onClick={onOpenJoinInvite}
        title="الانضمام برمز دعوة"
        aria-label="الانضمام برمز دعوة"
        className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#131722] text-[#8b95ad] transition-colors duration-150 hover:bg-[#1e2433] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366f1]"
      >
        <KeyRound className="h-[18px] w-[18px]" />
      </button>

      <PWAInstallButton variant="icon" />
    </nav>
  );
};
