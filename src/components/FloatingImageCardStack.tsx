import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type FloatingImageCard = {
  src: string;
  label: string;
  chip: string;
  alt?: string;
};

type ExitCard = {
  index: number;
  direction: 1 | -1;
  key: number;
  startX: number;
  startY: number;
  startRotate: number;
};

type FloatingImageCardStackProps = {
  cards: FloatingImageCard[];
  durationMs?: number;
  className?: string;
};

const DISPLAY_DURATION = 4000;
const EXIT_DURATION = 620;
const STACK_EASE = "cubic-bezier(0.18, 0.82, 0.22, 1)";
const SPRING_EASE = "cubic-bezier(0.18, 1.28, 0.32, 1)";
const EXIT_EASE = "cubic-bezier(0.7, 0, 0.22, 1)";

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);
const lerp = (current: number, target: number, amount: number) => current + (target - current) * amount;

export const FloatingImageCardStack = ({
  cards,
  durationMs = DISPLAY_DURATION,
  className,
}: FloatingImageCardStackProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [settledKey, setSettledKey] = useState(0);
  const [exitCard, setExitCard] = useState<ExitCard | null>(null);
  const [cursor, setCursor] = useState({ visible: false, x: 0, y: 0 });

  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pausedRef = useRef(false);
  const lastFrameRef = useRef<number | null>(null);
  const elapsedRef = useRef(0);
  const enterStartedRef = useRef<number | null>(null);
  const exitingRef = useRef(false);
  const activeRef = useRef(0);
  const targetTiltRef = useRef({ x: 0, y: 0 });
  const tiltRef = useRef({ x: 0, y: 0 });
  const dragRef = useRef({ active: false, startX: 0, startY: 0, x: 0, y: 0, pointerId: -1 });
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const count = cards.length;

  useEffect(() => {
    activeRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    cards.forEach((card) => {
      const img = new Image();
      img.src = card.src;
    });
  }, [cards]);

  const orderedCards = useMemo(() => {
    if (!count) return [];

    return cards.map((card, index) => {
      const rawDepth = (index - activeIndex + count) % count;
      return {
        card,
        index,
        depth: rawDepth,
        isActive: index === activeIndex,
      };
    });
  }, [activeIndex, cards, count]);

  const moveTo = useCallback(
    (direction: 1 | -1) => {
      if (count < 2 || exitingRef.current) return;

      const dragX = dragRef.current.x;
      const dragY = dragRef.current.y;
      exitingRef.current = true;
      setExitCard({
        index: activeRef.current,
        direction,
        key: Date.now(),
        startX: dragX,
        startY: dragY,
        startRotate: clamp(dragX / 16, -14, 14),
      });
      setActiveIndex((current) => (current + direction + count) % count);
      setSettledKey((key) => key + 1);
      elapsedRef.current = 0;
      dragRef.current = { active: false, startX: 0, startY: 0, x: 0, y: 0, pointerId: -1 };
      enterStartedRef.current = null;

      window.setTimeout(() => {
        setExitCard(null);
        exitingRef.current = false;
      }, EXIT_DURATION);
    },
    [count]
  );

  const jumpTo = useCallback(
    (index: number) => {
      if (index === activeRef.current || count < 2 || exitingRef.current) return;
      const forwardDistance = (index - activeRef.current + count) % count;
      const backwardDistance = (activeRef.current - index + count) % count;
      const direction: 1 | -1 = forwardDistance <= backwardDistance ? 1 : -1;

      exitingRef.current = true;
      setExitCard({ index: activeRef.current, direction, key: Date.now(), startX: 0, startY: 0, startRotate: 0 });
      setActiveIndex(index);
      setSettledKey((key) => key + 1);
      elapsedRef.current = 0;
      enterStartedRef.current = null;

      window.setTimeout(() => {
        setExitCard(null);
        exitingRef.current = false;
      }, EXIT_DURATION);
    },
    [count]
  );

  useEffect(() => {
    if (!count) return;

    let frameId = 0;

    const animate = (time: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = time;
        enterStartedRef.current = time;
      }

      const delta = time - lastFrameRef.current;
      lastFrameRef.current = time;

      if (!pausedRef.current && !exitingRef.current && count > 1) {
        elapsedRef.current += delta;

        if (elapsedRef.current >= durationMs) {
          moveTo(1);
        }
      }

      const activeEl = cardRefs.current[activeRef.current];
      const enterElapsed = time - (enterStartedRef.current ?? time);
      const enterProgress = clamp(enterElapsed / 760, 0, 1);
      const enterScale = 0.88 + 0.12 * enterProgress;
      const overshoot = Math.sin(enterProgress * Math.PI) * 0.018;
      const floatY = Math.sin(time * 0.0050265) * 3;
      const dragX = dragRef.current.x;
      const dragY = dragRef.current.y;
      const dragProgress = clamp(Math.abs(dragX) / 150, 0, 1);
      const dragDirection: 1 | -1 = dragX < 0 ? 1 : -1;
      const previewIndex = (activeRef.current + dragDirection + count) % count;
      const previewEl = cardRefs.current[previewIndex];

      tiltRef.current = {
        x: lerp(tiltRef.current.x, targetTiltRef.current.x, 0.12),
        y: lerp(tiltRef.current.y, targetTiltRef.current.y, 0.12),
      };

      if (activeEl) {
        const dragRotate = clamp(dragX / 16, -14, 14);
        const dragLift = dragRef.current.active ? -Math.abs(dragX) * 0.04 : 0;
        activeEl.style.transform = [
          `translate3d(${Math.round(dragX)}px, ${Math.round(dragY * 0.18 + dragLift)}px, 0px)`,
          `translateY(${floatY}px)`,
          `rotateX(${tiltRef.current.x.toFixed(3)}deg)`,
          `rotateY(${tiltRef.current.y.toFixed(3)}deg)`,
          `rotateZ(${dragRotate.toFixed(3)}deg)`,
          `scale(${(enterScale + overshoot).toFixed(4)})`,
        ].join(" ");
      }

      if (previewEl && dragRef.current.active && dragProgress > 0.01) {
        const previewScale = 0.88 + dragProgress * 0.11;
        const previewY = 28 - dragProgress * 27;
        const previewX = (dragDirection === 1 ? 1 : -1) * (8 - dragProgress * 8);
        previewEl.style.transform = [
          `translate3d(${Math.round(previewX)}px, ${Math.round(previewY)}px, 0px)`,
          `rotateZ(${(-dragDirection * dragProgress * 2.5).toFixed(3)}deg)`,
          `scale(${previewScale.toFixed(4)})`,
        ].join(" ");
        previewEl.style.opacity = String(0.5 + dragProgress * 0.45);
        previewEl.style.filter = `saturate(${0.9 + dragProgress * 0.1}) brightness(${0.84 + dragProgress * 0.16})`;
      }

      frameId = window.requestAnimationFrame(animate);
    };

    frameId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frameId);
      lastFrameRef.current = null;
    };
  }, [count, durationMs, moveTo, settledKey]);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage) return;

    const rect = stage.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const nx = (x / rect.width - 0.5) * 2;
    const ny = (y / rect.height - 0.5) * 2;

    targetTiltRef.current = {
      x: clamp(-ny * 5, -5, 5),
      y: clamp(nx * 8, -8, 8),
    };

    if (dragRef.current.active) {
      dragRef.current.x = event.clientX - dragRef.current.startX;
      dragRef.current.y = event.clientY - dragRef.current.startY;
      targetTiltRef.current = {
        x: clamp(-ny * 7, -7, 7),
        y: clamp(nx * 10 + dragRef.current.x / 18, -14, 14),
      };
    }

    setCursor({ visible: true, x, y });
  };

  const finishDrag = () => {
    if (!dragRef.current.active) return;

    const dx = dragRef.current.x;
    dragRef.current.active = false;

    if (Math.abs(dx) > 40) {
      moveTo(dx < 0 ? 1 : -1);
      return;
    }

    dragRef.current = { active: false, startX: 0, startY: 0, x: 0, y: 0, pointerId: -1 };
    elapsedRef.current = 0;
    setSettledKey((key) => key + 1);
  };

  const resetPointer = () => {
    finishDrag();
    pausedRef.current = false;
    targetTiltRef.current = { x: 0, y: 0 };
    setCursor((current) => ({ ...current, visible: false }));
  };

  if (!count) return null;

  return (
    <div className={cn("mx-auto w-full max-w-[900px]", className)}>
      <div
        ref={stageRef}
        className="relative mx-auto aspect-[4024/1784] w-full max-[400px]:max-w-[min(94vw,380px)] [perspective:900px]"
        onPointerEnter={() => {
          pausedRef.current = true;
        }}
        onPointerDown={(event) => {
          if (event.pointerType === "touch") return;
          event.currentTarget.setPointerCapture(event.pointerId);
          pausedRef.current = true;
          dragRef.current = {
            active: true,
            startX: event.clientX,
            startY: event.clientY,
            x: 0,
            y: 0,
            pointerId: event.pointerId,
          };
        }}
        onPointerMove={handlePointerMove}
        onPointerUp={(event) => {
          if (dragRef.current.pointerId === event.pointerId) {
            event.currentTarget.releasePointerCapture(event.pointerId);
          }
          finishDrag();
        }}
        onPointerCancel={finishDrag}
        onPointerLeave={resetPointer}
        onTouchStart={(event) => {
          const touch = event.touches[0];
          touchStartRef.current = { x: touch.clientX, y: touch.clientY };
          dragRef.current = {
            active: true,
            startX: touch.clientX,
            startY: touch.clientY,
            x: 0,
            y: 0,
            pointerId: -2,
          };
          pausedRef.current = true;
        }}
        onTouchMove={(event) => {
          const touch = event.touches[0];
          if (!touchStartRef.current || !dragRef.current.active) return;
          dragRef.current.x = touch.clientX - touchStartRef.current.x;
          dragRef.current.y = touch.clientY - touchStartRef.current.y;
        }}
        onTouchEnd={(event) => {
          const start = touchStartRef.current;
          pausedRef.current = false;
          if (!start) return;

          const touch = event.changedTouches[0];
          const dx = touch.clientX - start.x;
          const dy = touch.clientY - start.y;
          touchStartRef.current = null;

          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
            dragRef.current.x = dx;
            dragRef.current.y = dy;
            moveTo(dx < 0 ? 1 : -1);
            return;
          }

          dragRef.current = { active: false, startX: 0, startY: 0, x: 0, y: 0, pointerId: -1 };
          setSettledKey((key) => key + 1);
        }}
      >
        {orderedCards.map(({ card, index, depth, isActive }) => {
          const visibleDepth = depth > 3 ? 4 : depth;
          const isVisible = depth <= 3;
          const scale = visibleDepth === 0 ? 1 : visibleDepth === 1 ? 0.88 : visibleDepth === 2 ? 0.78 : 0.69;
          const y = visibleDepth === 0 ? 0 : visibleDepth * 28;
          const x = visibleDepth === 0 ? 0 : (visibleDepth % 2 === 0 ? -1 : 1) * visibleDepth * 8;
          const zIndex = 20 - visibleDepth;

          return (
            <button
              key={card.src}
              ref={(node) => {
                cardRefs.current[index] = node;
              }}
              type="button"
              onClick={() => !isActive && jumpTo(index)}
              className={cn(
                "absolute inset-0 overflow-hidden rounded-2xl border border-white/20 bg-primary text-left shadow-[0_28px_80px_rgba(24,36,26,0.28)]",
                "transition-[transform,opacity,filter] duration-700 will-change-[transform,opacity] [backface-visibility:hidden]",
                !isActive && "cursor-pointer",
                !isVisible && "pointer-events-none"
              )}
              style={{
                zIndex,
                opacity: isVisible ? (isActive ? 1 : 0.54 - visibleDepth * 0.08) : 0,
                filter: isActive ? "none" : `saturate(${0.88 - visibleDepth * 0.08}) brightness(${0.82 - visibleDepth * 0.04})`,
                transform: isActive
                  ? "translate3d(0px, 0px, 0px) scale(0.88)"
                  : `translate3d(${x}px, ${y}px, 0px) scale(${scale})`,
                transformOrigin: "center center",
                transitionTimingFunction: isActive ? SPRING_EASE : STACK_EASE,
              }}
              aria-label={isActive ? card.label : `Show ${card.label}`}
            >
              <img
                src={card.src}
                alt={card.alt ?? card.label}
                width={1600}
                height={710}
                loading="eager"
                className="h-full w-full object-cover"
                style={{
                  imageRendering: "auto",
                  transform: "translateZ(0)",
                  backfaceVisibility: "hidden",
                }}
                draggable={false}
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.12)_0%,rgba(0,0,0,0.08)_42%,rgba(0,0,0,0.78)_100%)]" />
              <div
                className={cn(
                  "absolute right-4 top-4 rounded-full border border-white/25 bg-white/16 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-white shadow-soft backdrop-blur-md",
                  "transition-[opacity,transform] duration-500",
                  isActive ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
                )}
                style={{ transitionTimingFunction: STACK_EASE }}
              >
                {card.chip}
              </div>
              <div
                className={cn(
                  "absolute bottom-5 left-5 right-5 text-white",
                  "transition-[opacity,transform] duration-500",
                  isActive ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                )}
                style={{ transitionTimingFunction: STACK_EASE }}
              >
                <p className="font-display text-2xl font-semibold leading-tight">{card.label}</p>
              </div>
            </button>
          );
        })}

        {exitCard && <ExitingCard exitCard={exitCard} card={cards[exitCard.index]} />}

        <span
          className={cn(
            "pointer-events-none absolute z-50 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/70 bg-accent shadow-[0_0_0_8px_rgba(255,255,255,0.13)]",
            "transition-[opacity,transform] duration-300",
            cursor.visible ? "scale-100 opacity-100" : "scale-50 opacity-0"
          )}
          style={{
            left: cursor.x,
            top: cursor.y,
            transitionTimingFunction: STACK_EASE,
          }}
          aria-hidden="true"
        />
      </div>

      <div className="mt-7 flex items-center justify-center gap-2">
        {cards.map((card, index) => (
          <button
            key={`${card.src}-dot`}
            type="button"
            onClick={() => jumpTo(index)}
            className={cn(
              "h-2 rounded-full transition-[width,background-color,opacity] duration-500",
              index === activeIndex ? "w-9 bg-primary opacity-100" : "w-2 bg-primary/35 opacity-80 hover:bg-primary/55"
            )}
            style={{ transitionTimingFunction: STACK_EASE }}
            aria-label={`Show ${card.label}`}
          />
        ))}
      </div>
    </div>
  );
};

const ExitingCard = ({ exitCard, card }: { exitCard: ExitCard; card: FloatingImageCard }) => {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setLeaving(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      key={exitCard.key}
      className="absolute inset-0 z-30 overflow-hidden rounded-2xl border border-white/20 bg-primary shadow-[0_28px_80px_rgba(24,36,26,0.3)] will-change-[transform,opacity] [backface-visibility:hidden]"
      style={{
        opacity: leaving ? 0 : 1,
        transform: leaving
          ? `translate3d(${-exitCard.direction * 190}px, -18px, 0px) rotate(${-exitCard.direction * 16}deg) rotateY(${exitCard.direction * 12}deg) scale(0.92)`
          : `translate3d(${Math.round(exitCard.startX)}px, ${Math.round(exitCard.startY * 0.18)}px, 0px) rotate(${exitCard.startRotate}deg) rotateY(${exitCard.startRotate * 0.45}deg) scale(1)`,
        transition: `transform ${EXIT_DURATION}ms ${EXIT_EASE}, opacity ${EXIT_DURATION}ms ${EXIT_EASE}`,
      }}
    >
      <img
        src={card.src}
        alt={card.alt ?? card.label}
        width={1600}
        height={710}
        loading="eager"
        className="h-full w-full object-cover"
        style={{
          imageRendering: "auto",
          transform: "translateZ(0)",
          backfaceVisibility: "hidden",
        }}
        draggable={false}
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.1)_0%,rgba(0,0,0,0.75)_100%)]" />
    </div>
  );
};
