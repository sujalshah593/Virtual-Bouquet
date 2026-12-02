"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  BookmarkPlus,
  Check,
  Copy,
  Download,
  ExternalLink,
  Flower2,
  Image as ImageIcon,
  Link2,
  Loader2,
  Mail,
  PlusCircle,
  Share2,
  Sparkles,
} from "lucide-react";
import { ProgressSteps } from "@/components/bouquet/ProgressSteps";
import { FinalCreationPreview } from "@/components/share/FinalCreationPreview";
import { SavedCreations } from "@/components/share/SavedCreations";
import { BOUQUET_SHAPES } from "@/data/bouquetShapes";
import {
  downloadBlob,
  exportBouquetToPng,
  exportCompleteCreationToPng,
  exportGreetingCardToPng,
} from "@/lib/export/exportCreation";
import { buildShareUrl, encodeSharePayload } from "@/lib/share/shareCodec";
import { useBouquetStore } from "@/store/useBouquetStore";

const DEFAULT_SHARE_MESSAGE =
  "I created a beautiful digital bouquet with Petal & Stem. Take a look at my creation!";

type ExportKind = "bouquet" | "card" | "complete" | "share" | null;

export function ShareCreationView() {
  const hasHydrated = useBouquetStore((s) => s.hasHydrated);
  const selectedFlowers = useBouquetStore((s) => s.selectedFlowers);
  const selectedGreenery = useBouquetStore((s) => s.selectedGreenery);
  const selectedShape = useBouquetStore((s) => s.selectedShape);
  const compositionSeed = useBouquetStore((s) => s.compositionSeed);
  const wrapColor = useBouquetStore((s) => s.wrapColor);
  const greetingCard = useBouquetStore((s) => s.greetingCard);
  const cardSkipped = useBouquetStore((s) => s.cardSkipped);
  const savedCreations = useBouquetStore((s) => s.savedCreations);
  const activeSavedCreationId = useBouquetStore(
    (s) => s.activeSavedCreationId
  );

  const setCurrentStep = useBouquetStore((s) => s.setCurrentStep);
  const saveCurrentCreation = useBouquetStore((s) => s.saveCurrentCreation);
  const loadSavedCreation = useBouquetStore((s) => s.loadSavedCreation);
  const deleteSavedCreation = useBouquetStore((s) => s.deleteSavedCreation);
  const startNewCreation = useBouquetStore((s) => s.startNewCreation);

  const bouquetSvgRef = useRef<SVGSVGElement | null>(null);
  const cardContainerRef = useRef<HTMLDivElement | null>(null);

  const [creationName, setCreationName] = useState("");
  const [saveFeedback, setSaveFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [activeExport, setActiveExport] = useState<ExportKind>(null);
  const [exportFeedback, setExportFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [shareMessage, setShareMessage] = useState(DEFAULT_SHARE_MESSAGE);
  const [shareFeedback, setShareFeedback] = useState<{
    type: "success" | "error" | "info";
    text: string;
  } | null>(null);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const activeFlowers = useMemo(
    () => (hasHydrated ? selectedFlowers : []),
    [hasHydrated, selectedFlowers]
  );
  const activeGreenery = useMemo(
    () => (hasHydrated ? selectedGreenery : []),
    [hasHydrated, selectedGreenery]
  );
  const activeShape = hasHydrated ? selectedShape : "round";
  const activeSeed = hasHydrated ? compositionSeed : 1;
  const activeWrap = hasHydrated ? wrapColor : "linen";
  const activeCard = greetingCard;
  const isCardSkipped = hasHydrated ? cardSkipped : false;
  const activeSaved = hasHydrated ? savedCreations : [];

  const sharePath = useMemo(() => {
    if (activeFlowers.length === 0) return "";
    const token = encodeSharePayload({
      flowers: activeFlowers,
      greenery: activeGreenery,
      shape: activeShape,
      wrapColor: activeWrap,
      compositionSeed: activeSeed,
      greetingCard: activeCard,
      cardSkipped: isCardSkipped,
    });
    return `/share?d=${token}`;
  }, [
    activeFlowers,
    activeGreenery,
    activeShape,
    activeWrap,
    activeSeed,
    activeCard,
    isCardSkipped,
  ]);

  const getAbsoluteShareUrl = () => {
    if (typeof window === "undefined" || activeFlowers.length === 0) return "";
    return buildShareUrl(window.location.origin, {
      flowers: activeFlowers,
      greenery: activeGreenery,
      shape: activeShape,
      wrapColor: activeWrap,
      compositionSeed: activeSeed,
      greetingCard: activeCard,
      cardSkipped: isCardSkipped,
    });
  };

  const totalFlowers = activeFlowers.reduce((s, f) => s + f.quantity, 0);
  const totalGreenery = activeGreenery.reduce((s, g) => s + g.quantity, 0);
  const shapeMeta =
    BOUQUET_SHAPES.find((s) => s.id === activeShape) ?? BOUQUET_SHAPES[0];

  const getCardArtworkSvg = (): SVGSVGElement | null => {
    if (!cardContainerRef.current) return null;
    return cardContainerRef.current.querySelector(
      '[data-card-artwork-wrapper="true"] svg'
    );
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const res = saveCurrentCreation(creationName);
    if (res.ok && res.creation) {
      setCreationName("");
      setSaveFeedback({
        type: "success",
        text: `Saved "${res.creation.name}" to your browser keepsakes.`,
      });
    } else {
      setSaveFeedback({
        type: "error",
        text: res.error ?? "Unable to save creation.",
      });
    }
  };

  const handleDownloadBouquet = async () => {
    if (activeExport || !bouquetSvgRef.current) return;
    setActiveExport("bouquet");
    setExportFeedback(null);
    try {
      const result = await exportBouquetToPng(
        bouquetSvgRef.current,
        shapeMeta.name
      );
      downloadBlob(result.blob, result.filename);
      setExportFeedback({
        type: "success",
        text: `Downloaded bouquet PNG (${result.width}×${result.height}px).`,
      });
    } catch (err) {
      setExportFeedback({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Could not export bouquet image.",
      });
    } finally {
      setActiveExport(null);
    }
  };

  const handleDownloadCard = async () => {
    if (activeExport || isCardSkipped) return;
    setActiveExport("card");
    setExportFeedback(null);
    try {
      const result = await exportGreetingCardToPng(
        activeCard,
        getCardArtworkSvg()
      );
      downloadBlob(result.blob, result.filename);
      setExportFeedback({
        type: "success",
        text: `Downloaded greeting card PNG (${result.width}×${result.height}px).`,
      });
    } catch (err) {
      setExportFeedback({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Could not export greeting card image.",
      });
    } finally {
      setActiveExport(null);
    }
  };

  const handleDownloadComplete = async () => {
    if (activeExport || !bouquetSvgRef.current) return;
    setActiveExport("complete");
    setExportFeedback(null);
    try {
      const result = await exportCompleteCreationToPng({
        bouquetSvg: bouquetSvgRef.current,
        cardArtworkSvg: isCardSkipped ? null : getCardArtworkSvg(),
        greetingCard: activeCard,
        cardSkipped: isCardSkipped,
        shapeId: activeShape,
        wrapColor: activeWrap,
        totalFlowers,
        totalGreenery,
      });
      downloadBlob(result.blob, result.filename);
      setExportFeedback({
        type: "success",
        text: `Downloaded complete keepsake PNG (${result.width}×${result.height}px).`,
      });
    } catch (err) {
      setExportFeedback({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Could not export complete creation image.",
      });
    } finally {
      setActiveExport(null);
    }
  };

  const handleNativeShare = async () => {
    if (activeExport) return;
    const shareUrl = getAbsoluteShareUrl();

    if (typeof navigator === "undefined" || typeof navigator.share !== "function") {
      setShareFeedback({
        type: "info",
        text: "Native browser sharing isn't supported here. Use Copy Share Link or Copy Message below.",
      });
      return;
    }

    setActiveExport("share");
    setShareFeedback(null);

    try {
      const trimmedMessage = shareMessage.trim() || DEFAULT_SHARE_MESSAGE;

      if (bouquetSvgRef.current) {
        const result = await exportCompleteCreationToPng({
          bouquetSvg: bouquetSvgRef.current,
          cardArtworkSvg: isCardSkipped ? null : getCardArtworkSvg(),
          greetingCard: activeCard,
          cardSkipped: isCardSkipped,
          shapeId: activeShape,
          wrapColor: activeWrap,
          totalFlowers,
          totalGreenery,
        });

        const file = new File([result.blob], result.filename, {
          type: "image/png",
        });

        if (
          typeof navigator.canShare === "function" &&
          navigator.canShare({ files: [file] })
        ) {
          await navigator.share({
            title: "Petal & Stem Digital Bouquet",
            text: trimmedMessage,
            url: shareUrl || undefined,
            files: [file],
          });
          setShareFeedback({
            type: "success",
            text: "Shared your bouquet link and image!",
          });
          return;
        }
      }

      // Fallback to URL + text Web Share when file sharing is unsupported
      await navigator.share({
        title: "Petal & Stem Digital Bouquet",
        text: trimmedMessage,
        url: shareUrl || undefined,
      });
      setShareFeedback({
        type: "success",
        text: "Shared your bouquet link and message!",
      });
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        setShareFeedback({
          type: "info",
          text: "Share cancelled.",
        });
      } else {
        setShareFeedback({
          type: "error",
          text: "Could not open native share sheet. Try Copy Share Link or Copy Message instead.",
        });
      }
    } finally {
      setActiveExport(null);
    }
  };

  const copyTextToClipboard = async (text: string) => {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
  };

  const handleCopyLink = async () => {
    const shareUrl = getAbsoluteShareUrl();
    if (!shareUrl) return;
    try {
      await copyTextToClipboard(shareUrl);
      setCopiedLink(true);
      setShareFeedback({
        type: "success",
        text: "Live bouquet link copied! Recipients can click the envelope at the bottom to open your card.",
      });
      window.setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      setShareFeedback({
        type: "error",
        text: "Could not copy link automatically.",
      });
    }
  };

  const handleCopyMessage = async () => {
    const shareUrl = getAbsoluteShareUrl();
    const baseMessage = shareMessage.trim() || DEFAULT_SHARE_MESSAGE;
    const textToCopy = shareUrl ? `${baseMessage}\n${shareUrl}` : baseMessage;
    try {
      await copyTextToClipboard(textToCopy);
      setCopiedMessage(true);
      setShareFeedback({
        type: "success",
        text: "Sharing message and link copied to clipboard.",
      });
      window.setTimeout(() => setCopiedMessage(false), 2200);
    } catch {
      setShareFeedback({
        type: "error",
        text: "Could not copy message automatically. Please select and copy it manually.",
      });
    }
  };

  return (
    <div className="space-y-8">
      {/* Stepper Header + Quick Create Another Bouquet */}
      <div className="flex flex-col gap-3 rounded-3xl border border-[#E6DDD5] bg-[#FBF8F3] p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-6">
        <div className="min-w-0 flex-1">
          <ProgressSteps />
        </div>
        <button
          type="button"
          onClick={startNewCreation}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[#D8CDC3] bg-[#F5EEE8] px-4 py-2.5 text-xs font-semibold text-[#342B2A] transition-colors hover:border-[#B86F78] hover:bg-[#F2DADA]/40 cursor-pointer"
        >
          <PlusCircle className="h-3.5 w-3.5 text-[#B86F78]" aria-hidden="true" />
          <span>Create Another Bouquet</span>
        </button>
      </div>

      {/* SECTION A — FINAL PREVIEW */}
      <FinalCreationPreview
        selectedFlowers={activeFlowers}
        selectedGreenery={activeGreenery}
        selectedShape={activeShape}
        compositionSeed={activeSeed}
        wrapColor={activeWrap}
        greetingCard={activeCard}
        cardSkipped={isCardSkipped}
        bouquetSvgRef={bouquetSvgRef}
        cardContainerRef={cardContainerRef}
      />

      {/* SECTIONS C & D — DOWNLOAD & SHARE */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* SECTION C — DOWNLOAD */}
        <section
          aria-labelledby="download-section-title"
          className="flex flex-col justify-between rounded-3xl border border-[#E6DDD5] bg-[#FBF8F3] p-6 sm:p-7"
        >
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#8B7D78]">
              <Download className="h-3.5 w-3.5 text-[#B86F78]" aria-hidden="true" />
              <span>Export High-Resolution PNG</span>
            </div>
            <h3
              id="download-section-title"
              className="mt-2 font-serif text-2xl font-semibold text-[#342B2A]"
            >
              Download your keepsake
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#8B7D78]">
              Save crisp, print-ready images of your bouquet, greeting card, or
              the complete digital gift presentation.
            </p>

            <div className="mt-5 space-y-2.5">
              <button
                type="button"
                disabled={activeExport !== null || totalFlowers === 0}
                onClick={handleDownloadComplete}
                className="flex w-full items-center justify-between rounded-2xl bg-[#342B2A] px-5 py-3.5 text-sm font-medium text-[#FBF8F3] transition-colors hover:bg-[#B86F78] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  {activeExport === "complete" ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>Download Complete Creation</span>
                </span>
                <span className="text-xs opacity-75">PNG</span>
              </button>

              <div className="grid gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  disabled={activeExport !== null || totalFlowers === 0}
                  onClick={handleDownloadBouquet}
                  className="flex items-center justify-center gap-2 rounded-2xl border border-[#D8CDC3] bg-[#F5EEE8]/70 px-4 py-3 text-xs font-semibold text-[#342B2A] transition-colors hover:border-[#B86F78] hover:bg-[#F5EEE8] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                >
                  {activeExport === "bouquet" ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  ) : (
                    <ImageIcon className="h-3.5 w-3.5 text-[#71866E]" aria-hidden="true" />
                  )}
                  <span>Download Bouquet</span>
                </button>

                {!isCardSkipped && (
                  <button
                    type="button"
                    disabled={activeExport !== null}
                    onClick={handleDownloadCard}
                    className="flex items-center justify-center gap-2 rounded-2xl border border-[#D8CDC3] bg-[#F5EEE8]/70 px-4 py-3 text-xs font-semibold text-[#342B2A] transition-colors hover:border-[#B86F78] hover:bg-[#F5EEE8] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                  >
                    {activeExport === "card" ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    ) : (
                      <Mail className="h-3.5 w-3.5 text-[#B86F78]" aria-hidden="true" />
                    )}
                    <span>Download Greeting Card</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {exportFeedback && (
            <p
              role="status"
              className={`mt-4 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
                exportFeedback.type === "success"
                  ? "border-[#71866E]/35 bg-[#71866E]/10 text-[#2A3529]"
                  : "border-[#B86F78]/40 bg-[#F2DADA]/40 text-[#9E4E58]"
              }`}
            >
              {exportFeedback.text}
            </p>
          )}
        </section>

        {/* SECTION D — SHARE */}
        <section
          aria-labelledby="share-section-title"
          className="flex flex-col justify-between rounded-3xl border border-[#E6DDD5] bg-[#FBF8F3] p-6 sm:p-7"
        >
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#8B7D78]">
              <Share2 className="h-3.5 w-3.5 text-[#71866E]" aria-hidden="true" />
              <span>Send to Someone Special</span>
            </div>
            <h3
              id="share-section-title"
              className="mt-2 font-serif text-2xl font-semibold text-[#342B2A]"
            >
              Share your creation
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#8B7D78]">
              Personalize your note below and share via your device&apos;s share
              sheet, or copy the message and attach your downloaded PNG.
            </p>

            <label
              htmlFor="share-message-input"
              className="mt-4 block text-xs font-semibold uppercase tracking-[0.12em] text-[#8B7D78]"
            >
              Sharing Message
            </label>
            <textarea
              id="share-message-input"
              rows={3}
              value={shareMessage}
              onChange={(e) => setShareMessage(e.target.value)}
              className="mt-1.5 w-full resize-none rounded-2xl border border-[#D8CDC3] bg-[#F5EEE8]/55 px-3.5 py-2.5 text-sm text-[#342B2A] focus:border-[#B86F78] focus:outline-none focus:ring-2 focus:ring-[#B86F78]/20"
            />

            <div className="mt-4 flex flex-wrap gap-2.5">
              <button
                type="button"
                disabled={activeExport !== null || totalFlowers === 0}
                onClick={handleNativeShare}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#71866E] px-5 py-3 text-sm font-medium text-[#FBF8F3] transition-colors hover:bg-[#5E725B] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
              >
                {activeExport === "share" ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Share2 className="h-4 w-4" aria-hidden="true" />
                )}
                <span>Share My Creation</span>
              </button>

              <button
                type="button"
                disabled={totalFlowers === 0}
                onClick={handleCopyLink}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#342B2A] px-5 py-3 text-sm font-medium text-[#FBF8F3] transition-colors hover:bg-[#B86F78] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
              >
                {copiedLink ? (
                  <Check className="h-4 w-4 text-[#B6C9B3]" aria-hidden="true" />
                ) : (
                  <Link2 className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{copiedLink ? "Link Copied" : "Copy Share Link"}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D8CDC3] bg-[#F5EEE8]/75 px-4 py-3 text-sm font-medium text-[#342B2A] transition-colors hover:border-[#B86F78] hover:bg-[#F5EEE8] cursor-pointer"
              >
                {copiedMessage ? (
                  <Check className="h-4 w-4 text-[#71866E]" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{copiedMessage ? "Copied" : "Copy Message"}</span>
              </button>
            </div>

            {sharePath && (
              <div className="mt-3 flex items-center justify-between gap-2 rounded-2xl border border-[#E6DDD5] bg-[#F5EEE8]/65 px-3.5 py-2 text-xs">
                <span className="truncate font-mono text-[11px] text-[#8B7D78]">
                  {sharePath}
                </span>
                <a
                  href={sharePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#B86F78] hover:underline"
                >
                  <span>Preview Link</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>

          <div className="mt-4 space-y-2">
            {shareFeedback && (
              <p
                role="status"
                className={`rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
                  shareFeedback.type === "success"
                    ? "border-[#71866E]/35 bg-[#71866E]/10 text-[#2A3529]"
                    : shareFeedback.type === "error"
                      ? "border-[#B86F78]/40 bg-[#F2DADA]/40 text-[#9E4E58]"
                      : "border-[#E6DDD5] bg-[#F5EEE8] text-[#342B2A]"
                }`}
              >
                {shareFeedback.text}
              </p>
            )}
            <p className="text-[11px] leading-relaxed text-[#8B7D78]">
              Anyone who opens your share link will see your bouquet with the
              sealed envelope underneath — clicking the envelope opens your
              card.
            </p>
          </div>
        </section>
      </div>

      {/* SECTION B — SAVE & SAVED CREATIONS */}
      <section
        aria-labelledby="save-section-title"
        className="rounded-3xl border border-[#E6DDD5] bg-[#FBF8F3] p-6 sm:p-8"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-[#E6DDD5] pb-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#8B7D78]">
              <BookmarkPlus className="h-3.5 w-3.5 text-[#B86F78]" aria-hidden="true" />
              <span>Local Keepsake Box</span>
            </div>
            <h3
              id="save-section-title"
              className="mt-2 font-serif text-2xl font-semibold text-[#342B2A]"
            >
              Save &amp; revisit creations
            </h3>
            <p className="mt-1 text-sm text-[#8B7D78]">
              Store this exact bouquet arrangement and card in your browser so
              you can reopen or edit it anytime.
            </p>
          </div>

          <form
            onSubmit={handleSave}
            className="flex w-full flex-col gap-2 sm:flex-row md:w-auto"
          >
            <label htmlFor="creation-name-input" className="sr-only">
              Creation name
            </label>
            <input
              id="creation-name-input"
              type="text"
              maxLength={60}
              value={creationName}
              onChange={(e) => setCreationName(e.target.value)}
              placeholder={
                activeCard.recipientName.trim()
                  ? `Bouquet for ${activeCard.recipientName.trim()}`
                  : "Name this keepsake (optional)"
              }
              className="w-full rounded-full border border-[#D8CDC3] bg-[#F5EEE8]/60 px-4 py-2.5 text-sm text-[#342B2A] placeholder:text-[#8B7D78]/75 focus:border-[#B86F78] focus:outline-none focus:ring-2 focus:ring-[#B86F78]/20 sm:w-64"
            />
            <button
              type="submit"
              disabled={totalFlowers === 0}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#342B2A] px-5 py-2.5 text-sm font-medium text-[#FBF8F3] transition-colors hover:bg-[#B86F78] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
            >
              <BookmarkPlus className="h-4 w-4" aria-hidden="true" />
              <span>Save My Creation</span>
            </button>
          </form>
        </div>

        {saveFeedback && (
          <p
            role="status"
            className={`mt-4 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
              saveFeedback.type === "success"
                ? "border-[#71866E]/35 bg-[#71866E]/10 text-[#2A3529]"
                : "border-[#B86F78]/40 bg-[#F2DADA]/40 text-[#9E4E58]"
            }`}
          >
            {saveFeedback.text}
          </p>
        )}

        <div className="mt-6">
          <SavedCreations
            creations={activeSaved}
            activeCreationId={activeSavedCreationId}
            onOpen={(id) => {
              loadSavedCreation(id, "share");
              setSaveFeedback({
                type: "success",
                text: "Opened saved creation.",
              });
            }}
            onEdit={(id) => {
              loadSavedCreation(id, "flowers");
            }}
            onDelete={(id) => {
              const res = deleteSavedCreation(id);
              if (!res.ok) {
                setSaveFeedback({
                  type: "error",
                  text: res.error ?? "Could not delete creation.",
                });
              }
            }}
          />
        </div>
      </section>

      {/* SECTION E — NAVIGATION */}
      <nav
        aria-label="Creation step navigation"
        className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-[#E6DDD5] bg-[#FBF8F3] px-6 py-5"
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setCurrentStep("flowers")}
            className="inline-flex items-center gap-2 rounded-full border border-[#D8CDC3] bg-[#FBF8F3] px-5 py-2.5 text-sm font-medium text-[#342B2A] transition-colors hover:border-[#B86F78] hover:bg-[#F5EEE8] cursor-pointer"
          >
            <Flower2 className="h-4 w-4 text-[#71866E]" aria-hidden="true" />
            <span>Edit Bouquet</span>
          </button>

          <button
            type="button"
            onClick={() => setCurrentStep("card")}
            className="inline-flex items-center gap-2 rounded-full border border-[#D8CDC3] bg-[#FBF8F3] px-5 py-2.5 text-sm font-medium text-[#342B2A] transition-colors hover:border-[#B86F78] hover:bg-[#F5EEE8] cursor-pointer"
          >
            <Mail className="h-4 w-4 text-[#B86F78]" aria-hidden="true" />
            <span>Edit Greeting Card</span>
          </button>
        </div>

        <button
          type="button"
          onClick={startNewCreation}
          className="inline-flex items-center gap-2 rounded-full bg-[#F5EEE8] border border-[#D8CDC3] px-5 py-2.5 text-sm font-medium text-[#342B2A] transition-colors hover:border-[#342B2A] hover:bg-[#EDE4DA] cursor-pointer"
        >
          <PlusCircle className="h-4 w-4" aria-hidden="true" />
          <span>Create Another Bouquet</span>
        </button>
      </nav>
    </div>
  );
}
