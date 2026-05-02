'use client';

import { ShieldCheck, Cpu, Zap, HardDrive, Database, X, WifiOff } from 'lucide-react';
import { Button } from './button';

type Props = {
  open: boolean;
  onClose: () => void;
  webgpu: boolean;
  cores: number;
  memoryGb: number;
  model: string;
  modelMemoryMb: number;
};

export function TransparencyPanel({
  open,
  onClose,
  webgpu,
  cores,
  memoryGb,
  model,
  modelMemoryMb,
}: Props) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-start justify-end bg-black/10 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-[380px] max-w-full animate-fade-up overflow-hidden rounded-2xl border border-gray-700 bg-gray-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-gray-800/50 p-4">
          <div className="flex items-center gap-2">
            <ShieldCheck size={18} className="text-green-400" />
            <h2 className="text-sm font-semibold text-gray-100">Transparency</h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-md p-1 text-gray-400 hover:bg-gray-800 hover:text-gray-100"
          >
            <X size={16} />
          </button>
        </div>

        <div className="space-y-3 p-4">
          <div className="flex items-center gap-3 rounded-lg border border-green-500/30 bg-green-500/10 p-3">
            <WifiOff size={18} className="text-green-400" />
            <div>
              <div className="text-sm font-semibold text-gray-100">
                No data leaves your device
              </div>
              <div className="text-xs text-gray-400">
                All inference happens locally in this browser tab.
              </div>
            </div>
          </div>

          <Row
            icon={
              webgpu ? (
                <Zap size={15} className="text-green-400" />
              ) : (
                <Cpu size={15} className="text-yellow-400" />
              )
            }
            label="Compute"
            value={webgpu ? 'WebGPU acceleration' : 'WASM (CPU fallback)'}
          />
          <Row
            icon={<Cpu size={15} className="text-gray-400" />}
            label="CPU cores"
            value={cores ? `${cores} threads` : '—'}
          />
          <Row
            icon={<HardDrive size={15} className="text-gray-400" />}
            label="Device memory"
            value={memoryGb ? `${memoryGb} GB` : 'Unknown'}
          />
          <Row
            icon={<Database size={15} className="text-gray-400" />}
            label="Active model"
            value={model}
          />
          <Row
            icon={<Database size={15} className="text-gray-400" />}
            label="Model memory"
            value={`${modelMemoryMb} MB`}
            mono
          />
        </div>

        <div className="border-t border-gray-800/50 bg-gray-800/40 p-3 font-mono text-[10px] uppercase tracking-wider text-gray-500">
          CipherDev · v0.1 · open inspect ⌘I
        </div>
      </div>
    </div>
  );
}

function Row({
  icon,
  label,
  value,
  mono,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-gray-700 bg-gray-800/50 px-3 py-2.5">
      <div className="flex items-center gap-2">
        {icon}
        <span className="text-sm text-gray-400">{label}</span>
      </div>
      <span
        className={`text-sm font-medium text-gray-100 ${mono ? 'font-mono text-xs' : ''}`}
      >
        {value}
      </span>
    </div>
  );
}

// Made with Bob