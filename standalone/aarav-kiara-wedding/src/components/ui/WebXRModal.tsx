import { Glasses, Smartphone, X, CheckCircle2, AlertCircle } from 'lucide-react';
import { DeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { PortalDestinationId } from '../../config/weddingConfig';

interface WebXRModalProps {
  open: boolean;
  onClose: () => void;
  capabilities: DeviceCapabilities;
  onGoToPalace: (dest: PortalDestinationId) => void;
}

export function WebXRModal({ open, onClose, capabilities, onGoToPalace }: WebXRModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md">
      <div className="glass-panel holo-border relative w-full max-w-lg rounded-3xl p-6 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 rounded-full border border-white/15 p-1.5 text-[#d8e4f8] hover:text-white"
          aria-label="Close WebXR modal"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e5c17b]/15 text-[#e5c17b]">
            <Glasses className="h-5 w-5" />
          </div>
          <div>
            <p className="font-tech text-[10px] tracking-[0.25em] text-[#e5c17b] uppercase">
              WebXR Capability Check
            </p>
            <h3 className="font-display text-xl text-white">Immersive VR &amp; AR</h3>
          </div>
        </div>

        <div className="mt-5 space-y-3 text-xs">
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
            <span className="text-[#f3dfd3]">WebGL 3D Engine</span>
            <span className="flex items-center gap-1.5 font-tech text-[#e5c17b]">
              <CheckCircle2 className="h-4 w-4" />
              {capabilities.webglSupported ? 'Available' : 'Unavailable'}
            </span>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
            <span className="text-[#f3dfd3]">WebXR Immersive VR (`immersive-vr`)</span>
            {capabilities.vrSupported ? (
              <span className="flex items-center gap-1.5 font-tech text-[#e5c17b]">
                <CheckCircle2 className="h-4 w-4" /> Supported
              </span>
            ) : (
              <span className="flex items-center gap-1.5 font-tech text-[#e88424]">
                <AlertCircle className="h-4 w-4" /> Not Detected on This Device
              </span>
            )}
          </div>

          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
            <span className="text-[#f3dfd3]">WebXR Augmented Reality (`immersive-ar`)</span>
            {capabilities.arSupported ? (
              <span className="flex items-center gap-1.5 font-tech text-[#e5c17b]">
                <CheckCircle2 className="h-4 w-4" /> Supported
              </span>
            ) : (
              <span className="flex items-center gap-1.5 font-tech text-[#f3dfd3]/65">
                <Smartphone className="h-4 w-4" /> Fallback Active
              </span>
            )}
          </div>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-[#f3dfd3]/75">
          VR is completely optional. On compatible headsets (e.g., Meta Quest Browser or WebXR-enabled desktop),
          open the <strong>Wedding Destination</strong> portal and click <strong>Enter Immersive VR</strong>.
          Desktop and mobile guests enjoy the full real-time 3D experience without a headset.
        </p>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/15 px-5 py-2 font-tech text-xs tracking-wider text-[#f3dfd3] uppercase"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onGoToPalace('destination');
            }}
            className="rounded-full bg-[#e5c17b] px-5 py-2 font-tech text-xs font-semibold tracking-wider text-[#12060b] uppercase"
          >
            Go to Virtual Palace
          </button>
        </div>
      </div>
    </div>
  );
}
