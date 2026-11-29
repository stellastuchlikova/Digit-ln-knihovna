import React, { useEffect, useRef, useState } from 'react';
import { Camera, FileText, Flashlight, SwitchCamera, Loader2, ImagePlus } from 'lucide-react';

interface BarcodeScannerProps {
  onScanSuccess: (isbn: string) => void;
}

type ScanMode = 'barcode' | 'text_ocr';

function cameraErrorMessage(error: unknown): string {
  const errorName = error && typeof error === 'object' && 'name' in error ? String(error.name) : '';
  const errorText = `${errorName} ${error instanceof Error ? error.message : String(error)}`.toLowerCase();
  const isIPhone = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (!window.isSecureContext) {
    return 'Pro přístup ke kameře otevřete aplikaci přes zabezpečený odkaz HTTPS.';
  }
  if (!navigator.mediaDevices?.getUserMedia) {
    return 'Tento prohlížeč nepodporuje přístup ke kameře. Použijte fotku čárového kódu nebo zadejte ISBN ručně.';
  }
  if (['notallowederror', 'permissiondeniederror', 'permission denied', 'permission dismissed'].some(text => errorText.includes(text))) {
    return isIPhone
      ? 'Safari blokuje kameru. V Safari otevřete nabídku stránky vedle adresy → Nastavení webu → Kamera → Povolit. Pak stránku obnovte. Případně zkontrolujte Nastavení iPhonu → Aplikace → Safari → Kamera.'
      : 'Prohlížeč nemá povolený přístup ke kameře. Povolte kameru v nastavení tohoto webu a stránku obnovte.';
  }
  if (['notfounderror', 'devicesnotfounderror'].some(text => errorText.includes(text))) {
    return 'Kamera nebyla nalezena. Můžete načíst fotku kódu nebo zadat ISBN ručně.';
  }
  if (['notreadableerror', 'trackstart', 'could not start video source'].some(text => errorText.includes(text))) {
    return 'Kamera je právě používána jinou aplikací nebo se ji nepodařilo spustit. Zavřete aplikaci Fotoaparát, vraťte se sem a zkuste to znovu.';
  }
  return 'Kameru se nepodařilo spustit. Zkuste ji povolit v prohlížeči, načíst fotku kódu nebo zadat ISBN ručně.';
}

export const BarcodeScanner: React.FC<BarcodeScannerProps> = ({ onScanSuccess }) => {
  const [cameraOpen, setCameraOpen] = useState(true);
  const [cameraReady, setCameraReady] = useState(false);
  const [scanMode, setScanMode] = useState<ScanMode>('barcode');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [cameras, setCameras] = useState<MediaDeviceInfo[]>([]);
  const [selectedCamera, setSelectedCamera] = useState('');
  const [activeCamera, setActiveCamera] = useState('');
  const [torchOn, setTorchOn] = useState(false);
  const [hasTorch, setHasTorch] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const trackRef = useRef<MediaStreamTrack | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const scanRef = useRef<AbortController | null>(null);

  useEffect(() => () => scanRef.current?.abort(), []);

  useEffect(() => {
    const video = videoRef.current;
    if (!cameraOpen || !video) return;

    let cancelled = false;
    let stream: MediaStream | undefined;
    setCameraReady(false);
    setTorchOn(false);
    setHasTorch(false);

    const start = async () => {
      try {
        if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
          throw new Error('camera-unavailable');
        }
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            ...(selectedCamera ? { deviceId: { exact: selectedCamera } } : { facingMode: { ideal: facingMode } }),
            width: { ideal: 1920 },
            height: { ideal: 1080 }
          },
          audio: false
        });
        if (cancelled) {
          stream.getTracks().forEach(track => track.stop());
          return;
        }
        const track = stream.getVideoTracks()[0];
        trackRef.current = track;
        video.srcObject = stream;
        await video.play();
        if (cancelled) return;

        const capabilities = track.getCapabilities?.() as (MediaTrackCapabilities & { torch?: boolean }) | undefined;
        setHasTorch(Boolean(capabilities?.torch));
        setActiveCamera(track.getSettings().deviceId ?? '');
        setCameraReady(true);

        const devices = await navigator.mediaDevices.enumerateDevices().catch(() => []);
        if (!cancelled) setCameras(devices.filter(device => device.kind === 'videoinput' && device.deviceId));
      } catch (cause) {
        if (cancelled) return;
        setError(cameraErrorMessage(cause));
        setCameraOpen(false);
      }
    };

    void start();
    return () => {
      cancelled = true;
      stream?.getTracks().forEach(track => track.stop());
      trackRef.current = null;
      video.srcObject = null;
    };
  }, [cameraOpen, facingMode, selectedCamera]);

  const toggleTorch = async () => {
    const track = trackRef.current;
    if (!track) return;
    try {
      const next = !torchOn;
      await track.applyConstraints({ advanced: [{ torch: next } as MediaTrackConstraintSet] });
      if (trackRef.current === track) setTorchOn(next);
    } catch {
      if (trackRef.current === track) setError('Svítilnu se nepodařilo přepnout.');
    }
  };

  const recognizePhoto = async (photo: File | HTMLCanvasElement) => {
    if (scanRef.current) return;
    const scan = new AbortController();
    scanRef.current = scan;
    setError('');
    setStatus(scanMode === 'barcode' ? 'Čtu čárový kód z fotky…' : 'Čtu vytištěné ISBN…');
    let otherCode = '';

    try {
      let isbn: string | undefined;
      if (scanMode === 'barcode') {
        const { readBookBarcode } = await import('../services/bookBarcode');
        const result = await readBookBarcode(photo);
        isbn = result.isbn;
        otherCode = result.otherCode ?? '';
      }
      if (scan.signal.aborted) return;
      if (!isbn) {
        setStatus(otherCode
          ? `Přečtený kód: ${otherCode}. Hledám vytištěné ISBN…`
          : 'Hledám vytištěné ISBN na fotce…');
        const { readPrintedIsbn } = await import('../services/bookIsbnOcr');
        isbn = await readPrintedIsbn(photo, scan.signal);
      }

      if (scan.signal.aborted) return;
      if (isbn) {
        setCameraReady(false);
        setCameraOpen(false);
        onScanSuccess(isbn);
      } else {
        setError(otherCode
          ? `Přečtený kód ${otherCode} neobsahuje ISBN. Vyfoťte vytištěné ISBN nebo vyhledejte knihu podle názvu.`
          : 'Z fotky se nepodařilo přečíst ISBN. Vyfoťte znovu celý kód i číslice pod ním, zblízka, ostře a bez odlesků.');
      }
    } catch {
      if (!scan.signal.aborted) setError(otherCode
        ? `Přečtený kód ${otherCode} neobsahuje ISBN. Vyfoťte vytištěné ISBN nebo vyhledejte knihu podle názvu.`
        : 'Fotku se nepodařilo zpracovat. Zkuste ji pořídit znovu nebo zadejte ISBN ručně.');
    } finally {
      scanRef.current = null;
      if (!scan.signal.aborted) setStatus('');
    }
  };

  const capturePhoto = () => {
    const video = videoRef.current;
    if (!video || !cameraReady || scanRef.current) return;
    if (!video.videoWidth || !video.videoHeight || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) {
      setError('Počkejte, až se zobrazí obraz z kamery, a zkuste to znovu.');
      return;
    }
    const photo = document.createElement('canvas');
    photo.width = video.videoWidth;
    photo.height = video.videoHeight;
    const context = photo.getContext('2d');
    if (!context) {
      setError('Snímek se nepodařilo pořídit. Použijte fotku nebo zadejte ISBN ručně.');
      return;
    }
    context.drawImage(video, 0, 0);
    void recognizePhoto(photo);
  };

  const busy = Boolean(status);
  const barcodeMode = scanMode === 'barcode';

  return (
    <div className="w-full max-w-lg mx-auto bg-white border border-gray-200 rounded-2xl p-4 sm:p-5 shadow-sm text-center">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="sr-only"
        tabIndex={-1}
        aria-label="Vybrat fotku čárového kódu nebo ISBN"
        onChange={event => {
          const photo = event.target.files?.[0];
          event.target.value = '';
          if (photo) void recognizePhoto(photo);
        }}
      />

      <div className="flex bg-gray-100 p-1 rounded-xl mb-4 text-xs font-bold">
        {([
          ['barcode', Camera, 'Čárový kód'],
          ['text_ocr', FileText, 'Vytištěné ISBN']
        ] as const).map(([mode, Icon, label]) => (
          <button
            key={mode}
            type="button"
            aria-pressed={scanMode === mode}
            disabled={busy}
            onClick={() => { setScanMode(mode); setError(''); }}
            className={`flex-1 py-2.5 rounded-lg flex items-center justify-center gap-1.5 ${scanMode === mode ? 'bg-white text-[#800020] shadow-sm' : 'text-gray-600'}`}
          >
            <Icon className="w-4 h-4" />{label}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {cameraOpen && (
          <>
            <div className="flex items-center justify-end gap-2">
              {cameras.length > 1 && (
                <select
                  aria-label="Vyberte kameru"
                  value={activeCamera || selectedCamera}
                  disabled={busy || !cameraReady}
                  onChange={event => { setCameraReady(false); setSelectedCamera(event.target.value); setError(''); }}
                  className="max-w-[140px] rounded-lg border border-gray-200 px-2 py-1.5 text-xs text-gray-700"
                >
                  {cameras.map((camera, index) => (
                    <option key={camera.deviceId} value={camera.deviceId}>{camera.label || `Kamera ${index + 1}`}</option>
                  ))}
                </select>
              )}
              {hasTorch && (
                <button type="button" disabled={busy || !cameraReady} onClick={toggleTorch} aria-pressed={torchOn} aria-label="Svítilna" className="p-2 rounded-lg bg-gray-100 border border-gray-200 text-gray-700">
                  <Flashlight className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                disabled={busy || !cameraReady}
                onClick={() => {
                  setCameraReady(false);
                  setSelectedCamera('');
                  setFacingMode(current => current === 'environment' ? 'user' : 'environment');
                  setError('');
                }}
                aria-label="Přepnout přední/zadní kameru"
                className="p-2 rounded-lg bg-gray-100 border border-gray-200 text-gray-700"
              >
                <SwitchCamera className="w-4 h-4" />
              </button>
              <button type="button" disabled={busy} onClick={() => { setCameraReady(false); setCameraOpen(false); setError(''); }} className="text-xs text-red-700 font-bold px-3 py-2 rounded-lg border border-red-200">
                Vypnout kameru
              </button>
            </div>

            <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-black">
              <video ref={videoRef} playsInline muted className="w-full h-full object-contain" />
              {!cameraReady && <p role="status" className="absolute inset-0 grid place-items-center text-sm text-white">Připojuji kameru…</p>}
            </div>
          </>
        )}

        <p className="text-xs leading-relaxed text-gray-600">
          {barcodeMode
            ? 'Zamiřte na celý čárový kód včetně číslic pod ním a stiskněte Vyfotit čárový kód.'
            : 'Zamiřte na vytištěné číslo ISBN-10 nebo ISBN-13 a vyfoťte ho.'}
        </p>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            disabled={busy || (cameraOpen && !cameraReady)}
            onClick={() => {
              if (cameraOpen) capturePhoto();
              else { setError(''); setCameraOpen(true); }
            }}
            className="py-3 px-2 bg-[#800020] hover:bg-[#660019] disabled:opacity-50 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2"
          >
            <Camera className="w-4 h-4 shrink-0" />
            {cameraOpen ? (barcodeMode ? 'Vyfotit čárový kód' : 'Vyfotit vytištěné ISBN') : 'Spustit kameru'}
          </button>
          <button type="button" disabled={busy} onClick={() => fileInputRef.current?.click()} className="py-3 px-2 border border-gray-300 hover:border-[#800020] disabled:opacity-50 text-gray-700 text-xs font-bold rounded-xl flex items-center justify-center gap-2">
            <ImagePlus className="w-4 h-4 shrink-0" />Použít fotku
          </button>
        </div>
        {busy && <p role="status" className="flex items-center justify-center gap-2 text-sm text-gray-700"><Loader2 className="w-4 h-4 animate-spin" />{status}</p>}
        {error && <p role="alert" className="p-3 bg-amber-50 border border-amber-200 text-amber-900 rounded-xl text-xs text-left">{error}</p>}
      </div>
    </div>
  );
};
