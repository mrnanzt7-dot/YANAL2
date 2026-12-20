import React from 'react';
import { Compass, KeyRound, MessageCircle, Plus } from 'lucide-react';
import { JoinedServerRef } from '../types/chat';
import { Avatar } from './Avatar';

interface ServerRailProps {
  servers: JoinedServerRef[];
  activeView: 'dm' | 'server';
  activeServerId: string | null;
  onSelectDm: () => void;
  onSelectServer: (serverId: string) => void;
  onOpenCreateServer: () => void;
  onOpenDiscover: () => void;
  onOpenJoinInvite: () => void;
}

export const ServerRail: React.FC<ServerRailProps> = ({
  servers,
  activeView,
  activeServerId,
  onSelectDm,
  onSelectServer,
  onOpenCreateServer,
  onOpenDiscover,
  onOpenJoinInvite,
}) => {
  return (
    <nav
      aria-label="قائمة المساحات"
      className="flex h-full w-[72px] shrink-0 flex-col items-center gap-2 bg-[#121214] py-2.5"
    >
      {/* Discord-style Blurple Home Button */}
      <div className="group relative flex w-full items-center justify-center">
        <span
          aria-hidden="true"
          className={`absolute right-0 w-[4px] rounded-l-full bg-white transition-all duration-150 ${
            activeView === 'dm'
              ? 'h-9 opacity-100'
              : 'h-0 opacity-0 group-hover:h-5 group-hover:opacity-100'
          }`}
        />
        <button
          onClick={onSelectDm}
          title="الرئيسية والأصدقاء"
          aria-label="الرئيسية والأصدقاء"
          className={`flex h-12 w-12 items-center justify-center transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5865f2] ${
            activeView === 'dm'
              ? 'rounded-[16px] bg-[#5865f2] text-white'
              : 'rounded-[24px] bg-[#222226] text-[#dbdee1] hover:rounded-[16px] hover:bg-[#5865f2] hover:text-white'
          }`}
        >
          <MessageCircle className="h-6 w-6" />
        </button>
      </div>

      <div className="my-0.5 h-[2px] w-8 rounded-full bg-white/[0.06]" aria-hidden="true" />

      {/* Joined Servers */}
      <div className="custom-scroll flex w-full flex-1 flex-col items-center gap-2 overflow-y-auto px-1">
        {servers.map((srv) => {
          const isActive = activeView === 'server' && activeServerId === srv.serverId;
          return (
            <div key={srv.serverId} className="group relative flex w-full items-center justify-center">
              <span
                aria-hidden="true"
                className={`absolute right-0 w-[4px] rounded-l-full bg-white transition-all duration-150 ${
                  isActive
                    ? 'h-9 opacity-100'
                    : 'h-0 opacity-0 group-hover:h-5 group-hover:opacity-100'
                }`}
              />
              <button
                onClick={() => onSelectServer(srv.serverId)}
                title={srv.serverName}
                aria-label={srv.serverName}
                className={`overflow-hidden transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5865f2] ${
                  isActive
                    ? 'rounded-[16px] ring-2 ring-[#5865f2]'
                    : 'rounded-[24px] opacity-90 hover:rounded-[16px] hover:opacity-100'
                }`}
              >
                <Avatar
                  src={srv.iconURL}
                  name={srv.serverName}
                  size="lg"
                  square
                  className={isActive ? 'rounded-[16px]' : 'rounded-[24px]'}
                />
              </button>
            </div>
          );
        })}

        {/* Create Server (+) */}
        <button
          onClick={onOpenCreateServer}
          title="إنشاء سيرفر جديد"
          aria-label="إنشاء سيرفر جديد"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[24px] bg-[#222226] text-[#dbdee1] transition-all duration-150 hover:rounded-[16px] hover:bg-[#23a55a] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#23a55a]"
        >
          <Plus className="h-5 w-5" />
        </button>

        {/* Discover / Explore (Compass) */}
        <button
          onClick={onOpenDiscover}
          title="استكشاف السيرفرات العامة"
          aria-label="استكشاف السيرفرات العامة"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[24px] bg-[#222226] text-[#dbdee1] transition-all duration-150 hover:rounded-[16px] hover:bg-[#23a55a] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#23a55a]"
        >
          <Compass className="h-5 w-5" />
        </button>

        {/* Join by Invite */}
        <button
          onClick={onOpenJoinInvite}
          title="الانضمام برمز دعوة"
          aria-label="الانضمام برمز دعوة"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[24px] bg-[#222226] text-[#dbdee1] transition-all duration-150 hover:rounded-[16px] hover:bg-[#5865f2] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5865f2]"
        >
          <KeyRound className="h-4.5 w-4.5" />
        </button>
      </div>
    </nav>
  );
};
