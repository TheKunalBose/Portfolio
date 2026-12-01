"use client";
/* eslint-disable @next/next/no-img-element */

import React, { useState, useEffect, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
} from "framer-motion";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Maximize2,
  X,
} from "lucide-react";
import { certifications, CertificationItem } from "@/data";

const ORBIT_INTERVAL_MS = 4000;

// ─── Microsoft 4-Square Logo SVG ──────────────────────────────────
const MicrosoftLogo = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg
    viewBox="0 0 21 21"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect x="1" y="1" width="9" height="9" fill="#F25022" />
    <rect x="11" y="1" width="9" height="9" fill="#7FBA00" />
    <rect x="1" y="11" width="9" height="9" fill="#00A4EF" />
    <rect x="11" y="11" width="9" height="9" fill="#FFB900" />
  </svg>
);

// ─── Circular Offset Helper for 6-Card 3D Ring ────────────────────
function getCircularOffset(index: number, activeIndex: number, total: number) {
  let diff = index - activeIndex;
  const half = Math.floor(total / 2);
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

// ─── Portal-Mounted Full-Resolution Certificate Lightbox Modal ────
const CertificateModal = ({
  cert,
  onClose,
  onPrev,
  onNext,
  copiedId,
  onCopyId,
}: {
  cert: CertificationItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  copiedId: string | null;
  onCopyId: (id: string) => void;
}) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!cert) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [cert, onClose, onPrev, onNext]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {cert && (
        <motion.div
          key="cert-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[6000] flex items-center justify-center p-3 sm:p-6 md:p-10 bg-black/80 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={cert.title}
        >
          <motion.div
            key={`cert-modal-card-${cert.id}`}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="relative w-full max-w-5xl rounded-2xl overflow-hidden max-h-[92vh] flex flex-col"
            style={{
              background: "rgba(4, 7, 29, 0.98)",
              border: `1px solid ${cert.accent}25`,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top accent bar matching Experience.tsx */}
            <div
              className="h-[2px] w-full flex-shrink-0"
              style={{
                background: `linear-gradient(90deg, ${cert.accent}, ${cert.accent}40, transparent)`,
              }}
            />

            {/* Modal Header */}
            <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-white/[0.08]">
              <div className="flex items-center gap-3 min-w-0">
                <MicrosoftLogo className="w-5 h-5 flex-shrink-0" />
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base lg:text-lg font-bold text-white truncate">
                    {cert.title}
                  </h3>
                  <p
                    className="text-xs sm:text-sm font-medium mt-0.5"
                    style={{ color: cert.accent }}
                  >
                    {cert.issuer} · {cert.code} · {cert.tier}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 flex-shrink-0">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous certificate"
                  className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-white/70 hover:text-white border border-white/[0.08] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next certificate"
                  className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-white/70 hover:text-white border border-white/[0.08] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate preview"
                  className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] text-white/70 hover:text-white border border-white/[0.08] transition-colors ml-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Full-Resolution Certificate Image Viewport */}
            <div className="relative flex-1 overflow-auto p-4 sm:p-6 flex items-center justify-center bg-[#020518]">
              <div className="relative rounded-xl overflow-hidden border border-white/[0.08] max-w-full shadow-2xl">
                <img
                  src={cert.image}
                  alt={`${cert.title} Official Microsoft Certificate`}
                  draggable={false}
                  className="w-full h-auto max-h-[62vh] object-contain block select-none"
                />
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-5 py-4 border-t border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/70">
                <div className="flex items-center gap-1.5">
                  <span className="text-white/40">Credential ID:</span>
                  <span className="font-medium text-white">
                    {cert.credentialId}
                  </span>
                  <button
                    type="button"
                    onClick={() => onCopyId(cert.credentialId)}
                    className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-md bg-white/[0.04] hover:bg-white/[0.08] text-white/75 hover:text-white border border-white/[0.08] transition-colors"
                  >
                    {copiedId === cert.credentialId ? (
                      <>
                        <Check className="w-3 h-3 text-[#4ADE80]" />
                        <span className="text-[#4ADE80]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="text-white/40">Cert #:</span>
                  <span className="text-white/80">
                    {cert.certificationNumber}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="text-white/40">Earned:</span>
                  <span className="text-white/80">{cert.earnedDate}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="text-white/40">Expires:</span>
                  <span className="text-white/80">{cert.expiryDate}</span>
                </div>
              </div>

              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium transition-colors flex-shrink-0"
                style={{
                  color: cert.accent,
                  background: `${cert.accent}12`,
                  border: `1px solid ${cert.accent}30`,
                }}
              >
                <span>Verify on Microsoft Learn</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

// ═══════════════════════════════════════════════════════════════════
// CERTIFICATIONS SECTION (#certifications)
// ═══════════════════════════════════════════════════════════════════

const Certifications = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredCardId, setHoveredCardId] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [modalCert, setModalCert] = useState<CertificationItem | null>(null);

  const orbitProgress = useMotionValue(0);
  const orbitProgressWidth = useTransform(orbitProgress, (v) => `${v}%`);
  const progressAccumRef = useRef(0);
  const total = certifications.length;
  const activeCert = certifications[activeIndex];
  const isHoverPaused = hoveredCardId === activeCert.id;
  const isPaused = isHoverPaused || Boolean(modalCert);

  // ── Navigation helpers ──
  const goToIndex = useCallback(
    (nextIdx: number) => {
      const normalized = ((nextIdx % total) + total) % total;
      progressAccumRef.current = 0;
      orbitProgress.set(0);
      setActiveIndex(normalized);
    },
    [total, orbitProgress]
  );

  const handleNext = useCallback(() => {
    goToIndex(activeIndex + 1);
  }, [activeIndex, goToIndex]);

  const handlePrev = useCallback(() => {
    goToIndex(activeIndex - 1);
  }, [activeIndex, goToIndex]);

  // ── Continuous Autonomous Orbit Clock ──
  useEffect(() => {
    if (isPaused) return;
    let lastTick = performance.now();
    let rafId: number;

    const tick = (now: number) => {
      const delta = Math.min(now - lastTick, 500);
      lastTick = now;

      progressAccumRef.current += delta;
      if (progressAccumRef.current >= ORBIT_INTERVAL_MS) {
        progressAccumRef.current = 0;
        orbitProgress.set(0);
        setActiveIndex((prev) => (prev + 1) % total);
      } else {
        orbitProgress.set(
          Math.min(100, (progressAccumRef.current / ORBIT_INTERVAL_MS) * 100)
        );
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused, total, orbitProgress]);

  // ── Copy Credential ID helper ──
  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const handleCopyCredentialId = useCallback((id: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(id).catch(() => {});
    }
    if (copyTimeoutRef.current) {
      clearTimeout(copyTimeoutRef.current);
    }
    setCopiedId(id);
    copyTimeoutRef.current = setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
      copyTimeoutRef.current = null;
    }, 2000);
  }, []);

  // ── Touch / Pointer Swipe Tracking on 3D Stage ──
  const pointerStartXRef = useRef<number | null>(null);
  const didSwipeRef = useRef(false);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartXRef.current = e.clientX;
    didSwipeRef.current = false;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartXRef.current === null) return;
    const dx = e.clientX - pointerStartXRef.current;
    pointerStartXRef.current = null;
    if (Math.abs(dx) > 48) {
      didSwipeRef.current = true;
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  const handlePointerCancel = () => {
    pointerStartXRef.current = null;
  };

  const handleStageClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (didSwipeRef.current) {
      e.stopPropagation();
      e.preventDefault();
      didSwipeRef.current = false;
    }
  };

  return (
    <section
      id="certifications"
      className="py-20 w-full relative select-none"
      aria-label="Verified Certifications"
    >
      {/* ── Section Heading (Matches Experience.tsx) ── */}
      <h1 className="heading">
        Verified <span className="text-purple">Certifications</span>
      </h1>

      {/* ── Selector Tabs with Subtle Auto-Advance Progress Line ── */}
      <div className="max-w-5xl mx-auto mt-12 px-4 sm:px-5">
        <div
          className="grid grid-cols-3 sm:grid-cols-6 gap-2.5"
          role="tablist"
          aria-label="Certifications"
        >
          {certifications.map((cert, idx) => {
            const isActive = idx === activeIndex;
            const isPast = idx < activeIndex;

            return (
              <button
                key={cert.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => goToIndex(idx)}
                className="group relative rounded-xl p-3 text-left transition-all duration-300 overflow-hidden"
                style={{
                  background: "rgba(4, 7, 29, 0.9)",
                  border: isActive
                    ? `1px solid ${cert.accent}45`
                    : `1px solid ${cert.accent}15`,
                }}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span
                    className="text-xs font-bold truncate transition-colors"
                    style={{
                      color: isActive ? cert.accent : "#FFFFFF",
                    }}
                  >
                    {cert.code}
                  </span>
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{
                      background: isActive
                        ? cert.accent
                        : isPast
                        ? `${cert.accent}60`
                        : "rgba(255,255,255,0.18)",
                    }}
                  />
                </div>

                <p className="mt-1 text-[11px] text-white/40 truncate">
                  {cert.tier}
                </p>

                {/* Subtle progress line */}
                <div className="mt-2.5 h-[2px] w-full rounded-full bg-white/[0.06] overflow-hidden">
                  <motion.div
                    className="h-full rounded-full transition-none"
                    style={{
                      width: isActive
                        ? orbitProgressWidth
                        : isPast
                        ? "100%"
                        : "0%",
                      background: cert.accent,
                    }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Continuously Moving 3D Coverflow Stage ── */}
      <div
        className="relative max-w-6xl mx-auto mt-8 px-2 sm:px-5 overflow-hidden py-4 touch-pan-y"
        style={{ perspective: "1400px" }}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onClickCapture={handleStageClickCapture}
        onMouseLeave={() => setHoveredCardId(null)}
      >
        {/* Left & Right Navigation Arrows */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous certification"
          className="hidden sm:flex items-center justify-center absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-40 w-10 h-10 rounded-full text-white/75 hover:text-white transition-all hover:scale-105 active:scale-95"
          style={{
            background: "rgba(4, 7, 29, 0.9)",
            border: "1px solid rgba(255, 255, 255, 0.12)",
          }}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next certification"
          className="hidden sm:flex items-center justify-center absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-40 w-10 h-10 rounded-full text-white/75 hover:text-white transition-all hover:scale-105 active:scale-95"
          style={{
            background: "rgba(4, 7, 29, 0.9)",
            border: "1px solid rgba(255, 255, 255, 0.12)",
          }}
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* 3D Coverflow Stack */}
        <div
          className="relative grid grid-cols-1 items-center justify-items-center w-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          {certifications.map((cert, index) => {
            const offset = getCircularOffset(index, activeIndex, total);
            const isCenter = offset === 0;
            const isInnerWing = Math.abs(offset) === 1;
            const isOuterWing = Math.abs(offset) === 2;

            const translateX =
              offset === 0
                ? "0%"
                : offset === -1
                ? "-54%"
                : offset === 1
                ? "54%"
                : offset === -2
                ? "-88%"
                : offset === 2
                ? "88%"
                : "0%";

            const translateZ = isCenter
              ? 40
              : isInnerWing
              ? -115
              : isOuterWing
              ? -240
              : -340;

            const rotateY =
              offset === 0
                ? 0
                : offset === -1
                ? 26
                : offset === 1
                ? -26
                : offset === -2
                ? 42
                : offset === 2
                ? -42
                : 0;

            const scale = isCenter
              ? 1
              : isInnerWing
              ? 0.84
              : isOuterWing
              ? 0.68
              : 0.54;

            const opacity = isCenter
              ? 1
              : isInnerWing
              ? 0.55
              : isOuterWing
              ? 0.2
              : 0.04;

            const zIndex = isCenter
              ? 30
              : isInnerWing
              ? 20
              : isOuterWing
              ? 10
              : 5;

            return (
              <motion.div
                key={cert.id}
                data-cert-code={cert.code}
                data-cert-offset={offset}
                data-cert-active={isCenter ? "true" : "false"}
                aria-hidden={!isCenter}
                className="col-start-1 row-start-1 w-full max-w-[880px] px-1 sm:px-2"
                style={{
                  zIndex,
                  transformStyle: "preserve-3d",
                  pointerEvents: Math.abs(offset) <= 2 ? "auto" : "none",
                }}
                animate={{
                  x: translateX,
                  z: translateZ,
                  rotateY,
                  scale,
                  opacity,
                }}
                transition={{
                  type: "spring",
                  stiffness: 115,
                  damping: 22,
                  mass: 0.85,
                }}
                onClick={() => {
                  if (!isCenter) {
                    goToIndex(index);
                  }
                }}
                onMouseEnter={() => {
                  if (isCenter) setHoveredCardId(cert.id);
                }}
                onMouseLeave={() => {
                  setHoveredCardId((prev) => (prev === cert.id ? null : prev));
                }}
              >
                {/* Card matching Experience.tsx exact surface, border, and 2px top accent */}
                <div
                  className={`rounded-2xl overflow-hidden transition-colors duration-300 ${
                    !isCenter ? "cursor-pointer" : ""
                  }`}
                  style={{
                    background: "rgba(4, 7, 29, 0.9)",
                    border: isCenter
                      ? `1px solid ${cert.accent}30`
                      : `1px solid ${cert.accent}15`,
                  }}
                >
                  {/* Signature 2px Top Accent Line from Experience.tsx */}
                  <div
                    className="h-[2px] w-full"
                    style={{
                      background: `linear-gradient(90deg, ${cert.accent}, ${cert.accent}40, transparent)`,
                    }}
                  />

                  <div className="p-5 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center">
                    {/* Left: Clean Certificate Image Preview (7 cols) */}
                    <div className="lg:col-span-7">
                      <div
                        className="group/cert relative rounded-xl overflow-hidden p-2 bg-[#0B0E24]/80 border border-white/[0.08] cursor-pointer"
                        onClick={(e) => {
                          if (!isCenter || didSwipeRef.current) return;
                          e.stopPropagation();
                          setModalCert(cert);
                        }}
                      >
                        <div className="relative rounded-lg overflow-hidden bg-white aspect-[1537/811] flex items-center justify-center">
                          <img
                            src={cert.image}
                            alt={`${cert.title} Certificate`}
                            draggable={false}
                            className="w-full h-full object-contain block select-none transition-transform duration-500 group-hover/cert:scale-[1.02]"
                            loading="eager"
                          />

                          {isCenter && (
                            <div className="absolute inset-0 bg-[#04071D]/55 opacity-0 group-hover/cert:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#04071D]/90 text-white text-xs font-medium border border-white/15">
                                <Maximize2 className="w-3.5 h-3.5 text-purple" />
                                <span>View full certificate</span>
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Right: Clean Metadata Panel matching Experience.tsx Typography (5 cols) */}
                    <div className="lg:col-span-5 flex flex-col gap-4">
                      {/* Header: Microsoft Logo + Title + Issuer/Tier + Date */}
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <MicrosoftLogo className="w-4 h-4 flex-shrink-0" />
                          <span
                            className="text-sm font-medium"
                            style={{ color: cert.accent }}
                          >
                            {cert.issuer} · {cert.code}
                          </span>
                          <span
                            className="text-[10px] font-medium px-2 py-0.5 rounded-md"
                            style={{
                              color: `${cert.accent}cc`,
                              background: `${cert.accent}0a`,
                              border: `1px solid ${cert.accent}15`,
                            }}
                          >
                            {cert.tier}
                          </span>
                        </div>

                        <h3 className="text-base lg:text-lg font-bold text-white leading-snug">
                          {cert.title}
                        </h3>

                        <p className="text-xs text-white/40 mt-1">
                          Earned {cert.earnedDate}
                          {cert.expiryDate !== "No Expiry"
                            ? ` · Valid until ${cert.expiryDate}`
                            : " · No Expiration"}
                        </p>
                      </div>

                      {/* Credential Details (Subtle bullet-style rows like Experience.tsx) */}
                      <div className="flex flex-col gap-2 py-2.5 border-y border-white/[0.06]">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <div
                              className="w-1 h-1 rounded-full flex-shrink-0"
                              style={{ background: cert.accent }}
                            />
                            <span className="text-xs text-white/40">ID:</span>
                            <span className="text-xs text-white/80 font-medium truncate">
                              {cert.credentialId}
                            </span>
                          </div>
                          <button
                            type="button"
                            tabIndex={isCenter ? 0 : -1}
                            onClick={(e) => {
                              if (!isCenter) return;
                              e.stopPropagation();
                              handleCopyCredentialId(cert.credentialId);
                            }}
                            aria-label={`Copy Credential ID ${cert.credentialId}`}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium text-white/60 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] transition-colors flex-shrink-0"
                          >
                            {copiedId === cert.credentialId ? (
                              <>
                                <Check className="w-3 h-3 text-[#4ADE80]" />
                                <span className="text-[#4ADE80]">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>

                        <div className="flex items-center gap-2">
                          <div
                            className="w-1 h-1 rounded-full flex-shrink-0"
                            style={{ background: cert.accent }}
                          />
                          <span className="text-xs text-white/40">Cert #:</span>
                          <span className="text-xs text-white/70 truncate">
                            {cert.certificationNumber}
                          </span>
                        </div>
                      </div>

                      {/* Skill Tags (Identical to Experience.tsx tool tags) */}
                      <div className="flex flex-wrap gap-1.5">
                        {cert.skills.map((skill) => (
                          <span
                            key={skill}
                            className="text-[10px] px-2 py-0.5 rounded-md font-medium"
                            style={{
                              color: `${cert.accent}cc`,
                              background: `${cert.accent}0a`,
                              border: `1px solid ${cert.accent}15`,
                            }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      {/* Understated Action Buttons */}
                      <div className="flex items-center gap-2.5 pt-1">
                        <button
                          type="button"
                          tabIndex={isCenter ? 0 : -1}
                          onClick={(e) => {
                            if (!isCenter) return;
                            e.stopPropagation();
                            setModalCert(cert);
                          }}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-white/80 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] transition-colors"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>View Certificate</span>
                        </button>

                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={isCenter ? 0 : -1}
                          onClick={(e) => {
                            if (!isCenter) {
                              e.preventDefault();
                              return;
                            }
                            e.stopPropagation();
                          }}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-opacity hover:opacity-90"
                          style={{
                            color: cert.accent,
                            background: `${cert.accent}12`,
                            border: `1px solid ${cert.accent}30`,
                          }}
                        >
                          <span>Verify</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile Prev / Next Controls */}
        <div className="mt-4 flex sm:hidden items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous certification"
            className="p-2 rounded-full text-white/75 border border-white/[0.1]"
            style={{ background: "rgba(4, 7, 29, 0.9)" }}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs text-white/50">
            {activeIndex + 1} / {total} · {activeCert.code}
          </span>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next certification"
            className="p-2 rounded-full text-white/75 border border-white/[0.1]"
            style={{ background: "rgba(4, 7, 29, 0.9)" }}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ── Smooth Continuous Gliding Credential Strip ── */}
      <div className="max-w-6xl mx-auto mt-8 px-2 sm:px-5">
        <div
          className="relative w-full overflow-hidden py-2"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, white 8%, white 92%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, white 8%, white 92%, transparent)",
          }}
        >
          <div
            data-marquee-track="true"
            className="flex w-max gap-4 pr-4 animate-marquee-stream"
          >
            {[...certifications, ...certifications].map((cert, streamIdx) => {
              const realIdx = streamIdx % total;
              const isSelected = realIdx === activeIndex;

              return (
                <div
                  key={`${cert.id}-${streamIdx}`}
                  onClick={() => goToIndex(realIdx)}
                  className="relative flex items-center gap-3 w-[280px] sm:w-[310px] p-2.5 rounded-xl cursor-pointer transition-all duration-300 hover:-translate-y-0.5 flex-shrink-0"
                  style={{
                    background: "rgba(4, 7, 29, 0.9)",
                    border: isSelected
                      ? `1px solid ${cert.accent}40`
                      : `1px solid ${cert.accent}15`,
                  }}
                >
                  <div className="relative w-16 h-10 rounded-md overflow-hidden bg-white flex-shrink-0 border border-white/[0.08]">
                    <img
                      src={cert.image}
                      alt={cert.shortTitle}
                      draggable={false}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="text-xs font-semibold"
                        style={{ color: cert.accent }}
                      >
                        {cert.code}
                      </span>
                      <span className="text-[11px] text-white/40">
                        · {cert.tier}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-white truncate">
                      {cert.shortTitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setModalCert(cert);
                    }}
                    aria-label={`Inspect ${cert.title}`}
                    className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-white/60 hover:text-white border border-white/[0.08] transition-colors flex-shrink-0"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Portal-Mounted Full-Resolution Lightbox Modal ── */}
      <CertificateModal
        cert={modalCert}
        onClose={() => setModalCert(null)}
        onPrev={() => {
          if (!modalCert) return;
          const idx = certifications.findIndex((c) => c.id === modalCert.id);
          const prevCert = certifications[(idx - 1 + total) % total];
          setModalCert(prevCert);
          goToIndex((idx - 1 + total) % total);
        }}
        onNext={() => {
          if (!modalCert) return;
          const idx = certifications.findIndex((c) => c.id === modalCert.id);
          const nextCert = certifications[(idx + 1) % total];
          setModalCert(nextCert);
          goToIndex((idx + 1) % total);
        }}
        copiedId={copiedId}
        onCopyId={handleCopyCredentialId}
      />
    </section>
  );
};

export default Certifications;
