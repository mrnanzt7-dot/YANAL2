import React, { useState } from 'react';
import { Download, MonitorDown } from 'lucide-react';
import { DownloadAppModal } from './DownloadAppModal';

interface PWAInstallButtonProps {
  variant?: 'icon' | 'button' | 'subtle';
  className?: string;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'button',
  className = '',
}) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {variant === 'icon' ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          title="تحميل تطبيق مجلس (كمبيوتر / أندرويد)"
          aria-label="تحميل تطبيق مجلس"
          className={`flex h-11 w-11 items-center justify-center rounded-xl bg-[#131722] text-[#a5b4fc] transition-colors duration-150 hover:bg-[#6366f1] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366f1] ${className}`}
        >
          <Download className="h-[18px] w-[18px]" />
        </button>
      ) : variant === 'subtle' ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={`inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-[#131722] px-4 py-2 text-xs font-medium text-[#cbd5e1] transition-colors hover:border-[#6366f1]/40 hover:bg-[#1e2433] hover:text-white ${className}`}
        >
          <MonitorDown className="h-3.5 w-3.5 text-[#818cf8]" />
          <span>تحميل التطبيق للكمبيوتر والهاتف</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#181d2b] px-4 py-2.5 text-xs font-semibold text-white ring-1 ring-[#6366f1]/40 transition-colors hover:bg-[#6366f1] ${className}`}
        >
          <Download className="h-4 w-4 text-[#a5b4fc]" />
          <span>تحميل التطبيق</span>
        </button>
      )}

      {open && <DownloadAppModal onClose={() => setOpen(false)} />}
    </>
  );
};
