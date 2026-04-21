"use client";

import { Camera, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface CameraInputProps {
  label: string;
  onPhotoCapture: (photo: string | null) => void;
}

export default function CameraInput({
  label,
  onPhotoCapture,
}: CameraInputProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [photo, setPhoto] = useState<string | null>(null);
  const [cameraActive, setCameraActive] = useState(false);

  const streamRef = useRef<MediaStream | null>(null);

  const takePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const imageData = canvas.toDataURL("image/jpeg", 0.9);
    setPhoto(imageData);
    onPhotoCapture(imageData);

    stopStream();
  };

  const seeVideo = () => {
    setCameraActive(true);
  };

  const activateStream = async () => {
    if (streamRef.current) return;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 1280, height: 720 },
      });

      streamRef.current = stream;

      if (videoRef.current) {
        const video = videoRef.current;
        video.srcObject = stream;

        video.onloadedmetadata = () => {
          video.play().catch(() => {});
        };
      }
    } catch (err) {
      console.error("Error al acceder a la cámara:", err);
    }
  };

  const stopStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    setCameraActive(false);
  };

  const retry = () => {
    stopStream();
    setPhoto(null);
    setCameraActive(true);
  };

  const cancel = () => {
    stopStream();
    setPhoto(null);
    setCameraActive(false);
    onPhotoCapture(null);
  };

  useEffect(() => {
    if (!cameraActive) return;

    activateStream();

    return () => {
      stopStream();
    };
  }, [cameraActive]);

  return (
    <div className="space-y-3">
      <label className="text-sm font-semibold text-foreground">{label}</label>

      {/* Vista cámara o preview */}
      <div
        className="w-full max-w-xs aspect-square rounded-xl bg-background border-2 border-muted
        flex items-center justify-center overflow-hidden relative"
      >
        {!cameraActive && !photo && (
          <button
            type="button"
            onClick={seeVideo}
            className="flex flex-col items-center gap-2 p-4 text-center 
            text-muted-foreground hover:text-foreground transition"
          >
            <Camera size={32} />
            <span className="text-xs">Abrir cámara</span>
          </button>
        )}

        {/* VIDEO */}
        {cameraActive && (
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-200"
          />
        )}

        {/* FOTO CAPTURADA */}
        {photo && (
          <img
            src={photo}
            alt="Foto capturada"
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-200"
          />
        )}
      </div>

      {/* BOTONES */}
      <div className="flex gap-2">
        {cameraActive && (
          <button
            type="button"
            onClick={takePhoto}
            className="flex-1 px-4 py-2 rounded-lg bg-primary text-white font-medium 
            hover:bg-primary-hover transition flex items-center justify-center gap-2"
          >
            <Camera size={16} />
            Capturar
          </button>
        )}

        {photo && (
          <>
            <button
              type="button"
              onClick={retry}
              className="flex-1 px-4 py-2 rounded-lg bg-accent text-white font-medium 
              hover:opacity-90 transition flex items-center justify-center gap-2"
            >
              <RotateCcw size={16} />
              Reintentar
            </button>
            <button
              type="button"
              onClick={cancel}
              className="flex-1 px-4 py-2 rounded-lg bg-muted text-foreground font-medium 
              hover:bg-muted-foreground/20 transition"
            >
              Cancelar
            </button>
          </>
        )}

        {!cameraActive && !photo && (
          <button
            type="button"
            onClick={() => setPhoto(null)}
            className="w-full px-4 py-2 rounded-lg bg-muted text-foreground font-medium 
            hover:bg-muted-foreground/20 transition"
          >
            Cerrar
          </button>
        )}
      </div>

      {/* Canvas oculto */}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
