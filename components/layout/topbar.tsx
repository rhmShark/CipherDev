'use client';

import { useState } from 'react';
import { Cpu, Zap, ChevronDown } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { Badge } from '@/components/ui/badge';
import { MODEL_REGISTRY } from '@/features/llm/modelRegistry';
import { TransparencyPanel } from '@/components/ui/transparency-panel';

export function Topbar() {
  const { loadedModelId, deviceProfile } = useAppStore();
  const [showTransparency, setShowTransparency] = useState(false);

  const loadedModel = loadedModelId
    ? MODEL_REGISTRY.find(m => m.id === loadedModelId)
    : null;

  return (
    <>
      <header className="sticky top-0 z-30 w-full border-b border-gray-800/50 bg-gray-900/50 backdrop-blur-sm">
        <div className="flex h-16 items-center justify-between px-6">
          {/* Left side - Model info */}
          <div className="flex items-center gap-4">
            {loadedModel ? (
              <>
                <button
                  onClick={() => setShowTransparency(true)}
                  className="flex items-center gap-2 rounded-md border border-gray-700 bg-gray-800 px-3 py-1.5 text-xs font-medium transition-all hover:shadow-lg hover:border-blue-500/40"
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      deviceProfile?.hasWebGPU ? 'bg-green-400' : 'bg-yellow-400'
                    } animate-pulse`}
                  />
                  <span className="font-mono uppercase tracking-wider text-gray-400">
                    {deviceProfile?.hasWebGPU ? 'WebGPU' : 'WASM'}
                  </span>
                  <span className="text-gray-100">{loadedModel.name}</span>
                  <ChevronDown size={12} className="text-gray-400" />
                </button>
                <Badge variant="success">Loaded</Badge>
              </>
            ) : (
              <span className="text-sm text-gray-400">No model loaded</span>
            )}
          </div>

          {/* Right side - Hardware info */}
          <div className="flex items-center gap-3">
            {deviceProfile && (
              <>
                <div className="hidden items-center gap-1.5 rounded-md bg-gray-800 px-2.5 py-1 text-xs sm:flex">
                  {deviceProfile.hasWebGPU ? (
                    <Zap size={12} className="text-green-400" />
                  ) : (
                    <Cpu size={12} className="text-yellow-400" />
                  )}
                  <span className="font-mono uppercase tracking-wider text-gray-400">
                    {deviceProfile.hasWebGPU ? 'GPU' : 'CPU'}
                  </span>
                </div>
                <Badge
                  variant={
                    deviceProfile.tier === 'high'
                      ? 'success'
                      : deviceProfile.tier === 'mid'
                      ? 'warning'
                      : 'default'
                  }
                >
                  {deviceProfile.tier.toUpperCase()}
                </Badge>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Transparency Panel */}
      {loadedModel && deviceProfile && (
        <TransparencyPanel
          open={showTransparency}
          onClose={() => setShowTransparency(false)}
          webgpu={deviceProfile.hasWebGPU}
          cores={deviceProfile.logicalCores || 0}
          memoryGb={deviceProfile.memoryTier || 0}
          model={loadedModel.name}
          modelMemoryMb={loadedModel.size}
        />
      )}
    </>
  );
}

// Made with Bob
