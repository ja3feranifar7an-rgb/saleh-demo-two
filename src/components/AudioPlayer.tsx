
"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { 
  Play, 
  Pause, 
  ChevronDown, 
  SkipBack, 
  SkipForward, 
  ListMusic, 
  Trash2, 
  X, 
  Share2,
  ArrowRight,
  ChevronUp,
  ChevronDown as ChevronDownIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface Track {
  id: string;
  title: string;
  album?: string;
  duration: string;
  audioUrl?: string;
}

interface AudioPlayerProps {
  track: Track | null;
  onClose: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
  hasNext?: boolean;
  hasPrevious?: boolean;
  queue?: Track[];
  onRemoveFromQueue?: (id: string) => void;
  onPlayFromQueue?: (track: Track) => void;
  onReorderQueue?: (id: string, direction: 'up' | 'down') => void;
}

export function AudioPlayer({ 
  track, 
  onClose, 
  onNext, 
  onPrevious,
  hasNext = false,
  hasPrevious = false,
  queue = [],
  onRemoveFromQueue,
  onPlayFromQueue,
  onReorderQueue
}: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showQueue, setShowQueue] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const updateMediaSession = useCallback(() => {
    if ('mediaSession' in navigator && track) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: track.title,
        artist: "صالح الدرازي",
        album: track.album || "إصدار خاص",
        artwork: [
          { src: 'https://picsum.photos/seed/12/512/512', sizes: '512x512', type: 'image/png' },
        ]
      });

      navigator.mediaSession.setActionHandler('play', () => setIsPlaying(true));
      navigator.mediaSession.setActionHandler('pause', () => setIsPlaying(false));
      if (onNext) navigator.mediaSession.setActionHandler('nexttrack', onNext);
      if (onPrevious) navigator.mediaSession.setActionHandler('previoustrack', onPrevious);
    }
  }, [track, onNext, onPrevious]);

  useEffect(() => {
    if (track) {
      setIsPlaying(true);
      updateMediaSession();
    }
  }, [track, updateMediaSession]);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, track]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      setDuration(audioRef.current.duration || 0);
    }
  };

  const handleSliderChange = (value: number[]) => {
    if (audioRef.current) {
      audioRef.current.currentTime = value[0];
      setCurrentTime(value[0]);
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const audioUrl = track?.audioUrl || "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";

  if (!track) return null;

  return (
    <>
      {isExpanded && (
        <div 
          className="fixed inset-0 z-[125] bg-black/40 backdrop-blur-md animate-in fade-in duration-500" 
          onClick={() => {
            setIsExpanded(false);
            setShowQueue(false);
          }}
        />
      )}

      <div 
        className={cn(
          "fixed left-1/2 -translate-x-1/2 z-[130] transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]",
          isExpanded 
            ? "bottom-[12vh] w-[90vw] max-w-sm h-auto" 
            : "bottom-24 w-full max-w-sm px-4"
        )}
      >
        <audio 
          ref={audioRef}
          src={audioUrl}
          onTimeUpdate={handleTimeUpdate}
          onEnded={onNext}
        />

        <div className={cn(
          "relative w-full h-full transition-all duration-700 shadow-[0_20px_60px_rgba(0,0,0,0.6)] border border-white/10 overflow-hidden",
          isExpanded 
            ? "rounded-[2.5rem] bg-black/90 backdrop-blur-3xl p-6 flex flex-col" 
            : "rounded-full bg-black/80 backdrop-blur-2xl h-12 flex items-center justify-between px-3 border-primary/20"
        )}>
          
          {!isExpanded ? (
            <div className="flex items-center justify-between w-full animate-in fade-in zoom-in-95 duration-500 cursor-pointer" onClick={() => setIsExpanded(true)}>
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-8 h-8 rounded-full overflow-hidden border border-primary/20 shrink-0">
                  <Image 
                    src="https://picsum.photos/seed/12/200/200" 
                    alt="artwork" 
                    fill 
                    className={cn("object-cover", isPlaying && "animate-spin-slow")}
                  />
                </div>
                <div className="min-w-0 text-right">
                  <p className="text-[10px] font-bold text-white truncate leading-tight">
                    {track.title}
                  </p>
                  <p className="text-[8px] text-primary/70 font-medium truncate">
                    {track.album || "صالح الدرازي"}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-0.5" onClick={(e) => e.stopPropagation()}>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-8 h-8 rounded-full text-white hover:bg-white/10 active:scale-90"
                >
                  {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={onClose}
                  className="w-8 h-8 rounded-full text-white/30 hover:text-destructive"
                >
                  <X className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col h-full animate-in slide-in-from-bottom-8 fade-in duration-700 overflow-hidden">
              <div className="flex justify-between items-center mb-4">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => {
                    if (showQueue) setShowQueue(false);
                    else setIsExpanded(false);
                  }} 
                  className="w-8 h-8 text-white/40 hover:text-white"
                >
                  {showQueue ? <ArrowRight className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </Button>
                <div className="text-center">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-white/40 font-bold mb-0.5">
                    {showQueue ? "قائمة الانتظار" : "صوت الصفاء"}
                  </p>
                  {!showQueue && <p className="text-[10px] font-bold text-primary truncate max-w-[120px]">{track.album}</p>}
                </div>
                <Button variant="ghost" size="icon" onClick={onClose} className="w-8 h-8 text-white/40 hover:text-destructive">
                  <X className="w-4 h-4" />
                </Button>
              </div>

              {!showQueue ? (
                <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="flex flex-col items-center justify-center mb-6">
                    <div className={cn(
                      "relative aspect-square w-full max-w-[160px] rounded-[1.5rem] overflow-hidden shadow-2xl transition-all duration-1000 ease-out",
                      isPlaying ? "scale-100" : "scale-90 opacity-70"
                    )}>
                      <Image 
                        src="https://picsum.photos/seed/12/800/800" 
                        alt="artwork" 
                        fill 
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div className="space-y-4 mb-6 text-right">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5 flex-1 min-w-0">
                        <h2 className="text-base font-bold text-white truncate">{track.title}</h2>
                        <p className="text-xs text-primary/80">صالح الدرازي</p>
                      </div>
                      <Button variant="ghost" size="icon" className="w-8 h-8 text-white/20 hover:text-primary shrink-0">
                        <Share2 className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="space-y-1.5">
                      <Slider 
                        value={[currentTime]} 
                        max={duration || 100} 
                        step={0.1} 
                        onValueChange={handleSliderChange}
                        className="cursor-pointer"
                      />
                      <div className="flex justify-between px-0.5">
                        <span className="text-[8px] font-mono text-white/30">{formatTime(currentTime)}</span>
                        <span className="text-[8px] font-mono text-white/30">-{formatTime(duration - currentTime)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-6 mb-6">
                    <Button variant="ghost" size="icon" disabled={!hasPrevious} onClick={onPrevious} className="w-10 h-10 text-white hover:bg-white/5 active:scale-90 disabled:opacity-10">
                      <SkipForward className="w-5 h-5 fill-current" />
                    </Button>
                    
                    <Button 
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="w-12 h-12 rounded-full bg-white text-black hover:bg-white/90 active:scale-95 shadow-xl flex items-center justify-center"
                    >
                      {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-0.5" />}
                    </Button>

                    <Button variant="ghost" size="icon" disabled={!hasNext} onClick={onNext} className="w-10 h-10 text-white hover:bg-white/5 active:scale-90 disabled:opacity-10">
                      <SkipBack className="w-5 h-5 fill-current" />
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="animate-in fade-in slide-in-from-left-4 duration-500 flex flex-col h-[350px]">
                  <ScrollArea className="flex-1 pr-1">
                    {queue.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-20 text-white/20 text-[10px] italic gap-2">
                        <ListMusic className="w-8 h-8 opacity-10" />
                        <p>لا توجد قصائد قادمة</p>
                      </div>
                    ) : (
                      <div className="space-y-1.5 px-1">
                        {queue.map((qTrack, qIdx) => (
                          <div 
                            key={qTrack.id} 
                            className="flex items-center justify-between p-1.5 rounded-xl bg-white/5 hover:bg-white/10 group transition-all flex-row-reverse border border-transparent hover:border-white/5 gap-2"
                          >
                            <div className="flex flex-col gap-0.5">
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="w-6 h-6 text-white/10 hover:text-primary rounded-md disabled:opacity-0"
                                disabled={qIdx === 0}
                                onClick={() => onReorderQueue?.(qTrack.id, 'up')}
                              >
                                <ChevronUp className="w-3 h-3" />
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="w-6 h-6 text-white/10 hover:text-primary rounded-md disabled:opacity-0"
                                disabled={qIdx === queue.length - 1}
                                onClick={() => onReorderQueue?.(qTrack.id, 'down')}
                              >
                                <ChevronDownIcon className="w-3 h-3" />
                              </Button>
                            </div>

                            <div 
                              className="flex-1 text-right min-w-0 cursor-pointer" 
                              onClick={() => {
                                onPlayFromQueue?.(qTrack);
                                setShowQueue(false);
                              }}
                            >
                              <p className="text-[10px] font-bold text-white truncate group-hover:text-primary transition-colors">{qTrack.title}</p>
                              <p className="text-[8px] text-white/40 truncate">{qTrack.album}</p>
                            </div>
                            
                            <div className="flex items-center gap-0.5">
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="w-7 h-7 text-white/10 hover:text-destructive rounded-lg"
                                onClick={() => onRemoveFromQueue?.(qTrack.id)}
                              >
                                <Trash2 className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </ScrollArea>
                </div>
              )}

              <div className="flex items-center justify-around py-2.5 bg-white/5 rounded-2xl backdrop-blur-lg mt-auto">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setShowQueue(!showQueue)}
                  className={cn(
                    "w-9 h-9 transition-all relative rounded-xl",
                    showQueue ? "bg-primary text-primary-foreground" : "text-white/30 hover:text-primary"
                  )}
                >
                  <ListMusic className="w-4 h-4" />
                  {queue.length > 0 && !showQueue && (
                    <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
                  )}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
