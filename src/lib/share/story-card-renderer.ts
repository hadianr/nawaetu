/**
 * Nawaetu - Islamic Habit Tracker
 * Copyright (C) 2026 Hadian Rahmat
 *
 * High-Performance HTML5 Canvas Story Card Renderer (9:16 Ratio)
 * Features:
 * - Perfectly Centered Content Layout (Mathematical Vertical & Horizontal Alignment)
 * - Optional Arabic Text Display (Can hide Arabic to show translation only)
 * - Consistent Quote Symbol Formatting ("...")
 * - Palettes built from the app themes (any of the 8), plus the original Dark Emerald & Light Ceramic defaults
 * - Nawaetu Signature Islamic Geometric Watermark Pattern (Vector Canvas)
 * - Dynamic Adaptive Layout & Manual Font Size Controls (Normal / Besar / Extra Besar)
 * - Obligatory nawaetu.com Branding Watermark
 * - High-Efficiency WebP Image Compression (~150KB - 250KB)
 */

import { DARK_PALETTE, LIGHT_PALETTE, type StoryPalette, type StoryTheme } from "./story-palette";

export type { StoryPalette, StoryTheme } from "./story-palette";
export type FontSizeScale = "normal" | "large" | "xlarge";

export interface ShareableCardData {
    kind?: "content" | "achievement";
    id: string;
    title: string;
    arabic: string;
    latin?: string;
    translation: string;
    explanation?: string;
    sourceText: string; // e.g. "HR. Bukhari No. 6094 (Sahih)"
    displayName?: string;
}

export interface StoryRenderOptions {
    theme: StoryTheme;
    /** Overrides the built-in dark/light look, e.g. from buildStoryPalette(). */
    palette?: StoryPalette;
    fontSizeScale?: FontSizeScale;
    showArabic?: boolean;
    showLatin?: boolean;
    showExplanation?: boolean;
}

/**
 * Draws Nawaetu's signature Islamic geometric star/rosette pattern watermark on Canvas
 */
function drawIslamicPattern(ctx: CanvasRenderingContext2D, width: number, height: number, color: string, opacity = 0.08) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.globalAlpha = opacity;

    const tileSize = 120;
    const cols = Math.ceil(width / tileSize) + 1;
    const rows = Math.ceil(height / tileSize) + 1;

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const cx = c * tileSize;
            const cy = r * tileSize;
            const radius = tileSize * 0.38;

            ctx.beginPath();
            // Draw 8-point Islamic star rosette
            for (let i = 0; i < 8; i++) {
                const angle = (i * Math.PI) / 4;
                const outerX = cx + Math.cos(angle) * radius;
                const outerY = cy + Math.sin(angle) * radius;
                const innerAngle = angle + Math.PI / 8;
                const innerX = cx + Math.cos(innerAngle) * (radius * 0.55);
                const innerY = cy + Math.sin(innerAngle) * (radius * 0.55);

                if (i === 0) {
                    ctx.moveTo(outerX, outerY);
                } else {
                    ctx.lineTo(outerX, outerY);
                }
                ctx.lineTo(innerX, innerY);
            }
            ctx.closePath();
            ctx.stroke();

            // Inner connecting circle
            ctx.beginPath();
            ctx.arc(cx, cy, radius * 0.25, 0, Math.PI * 2);
            ctx.stroke();
        }
    }

    ctx.restore();
}

function drawFlame(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string, accent: string) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y + size);
    ctx.bezierCurveTo(x - size * 0.7, y + size * 0.7, x - size * 0.55, y + size * 0.1, x - size * 0.1, y - size * 0.25);
    ctx.bezierCurveTo(x - size * 0.15, y + size * 0.25, x + size * 0.2, y + size * 0.3, x + size * 0.05, y - size * 0.7);
    ctx.bezierCurveTo(x + size * 0.75, y - size * 0.05, x + size * 0.65, y + size * 0.65, x, y + size);
    ctx.fill();
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.moveTo(x, y + size * 0.55);
    ctx.bezierCurveTo(x - size * 0.25, y + size * 0.35, x - size * 0.15, y + size * 0.05, x + size * 0.08, y - size * 0.12);
    ctx.bezierCurveTo(x + size * 0.32, y + size * 0.2, x + size * 0.25, y + size * 0.42, x, y + size * 0.55);
    ctx.fill();
    ctx.restore();
}

/**
 * Measures line count for text with word wrapping
 */
function measureWrappedTextLines(
    ctx: CanvasRenderingContext2D,
    text: string,
    maxWidth: number
): number {
    if (!text.trim()) return 0;
    const words = text.split(" ");
    let line = "";
    let count = 0;
    for (let n = 0; n < words.length; n++) {
        const testLine = line + words[n] + " ";
        const metrics = ctx.measureText(testLine);
        if (metrics.width > maxWidth && n > 0) {
            count++;
            line = words[n] + " ";
        } else {
            line = testLine;
        }
    }
    count++;
    return count;
}

/**
 * Renders text with word wrapping and returns drawn total height
 */
function drawWrappedText(
    ctx: CanvasRenderingContext2D,
    text: string,
    x: number,
    y: number,
    maxWidth: number,
    lineHeight: number,
    align: "left" | "center" | "right" = "center"
): number {
    const words = text.split(" ");
    let line = "";
    let currentY = y;
    const lines: string[] = [];

    for (let n = 0; n < words.length; n++) {
        const testLine = line + words[n] + " ";
        const metrics = ctx.measureText(testLine);
        const testWidth = metrics.width;

        if (testWidth > maxWidth && n > 0) {
            lines.push(line.trim());
            line = words[n] + " ";
        } else {
            line = testLine;
        }
    }
    lines.push(line.trim());

    ctx.textAlign = align;
    for (let i = 0; i < lines.length; i++) {
        ctx.fillText(lines[i], x, currentY);
        currentY += lineHeight;
    }

    return lines.length * lineHeight;
}

/**
 * Pure Canvas 9:16 High-Performance Exporter
 */
/**
 * The app's fonts for canvas drawing. next/font serves them under generated family
 * names, so read them from the theme variables, and load them first: a canvas never
 * triggers a font download on its own.
 */
async function loadCardFonts(): Promise<{ ui: string; display: string; arabic: string }> {
    const css = getComputedStyle(document.documentElement);
    const family = (name: string, fallback: string) => css.getPropertyValue(name).trim() || fallback;
    const fonts = {
        ui: family("--font-ui", "sans-serif"),
        display: family("--font-editorial", "Georgia, serif"),
        arabic: family("--font-reading", "serif"),
    };
    if (document.fonts) {
        // A font that fails to load falls back to the next family in the list.
        await Promise.all(
            [`500 16px ${fonts.ui}`, `bold 16px ${fonts.ui}`, `italic 16px ${fonts.display}`, `16px ${fonts.arabic}`]
                .map((font) => document.fonts.load(font).catch(() => [])),
        );
    }
    return fonts;
}

export async function renderStoryCardToCanvas(
    data: ShareableCardData,
    options: StoryRenderOptions
): Promise<HTMLCanvasElement> {
    const W = 1080;
    const H = 1920;

    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;

    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas 2D context not available");
    const fonts = await loadCardFonts();

    const palette = options.palette ?? (options.theme === "dark" ? DARK_PALETTE : LIGHT_PALETTE);
    const isDark = palette.mode === "dark";
    const isAchievement = data.kind === "achievement";
    const isEnglish = isAchievement && data.translation.includes("daily worship");
    const showArabic = options.showArabic !== false && !isAchievement; // Achievements use their own milestone layout

    // 1. Background: a vertical gradient from the palette, a soft glow behind the content, then the signature pattern
    const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0, palette.bg[0]);
    bgGrad.addColorStop(0.5, palette.bg[1]);
    bgGrad.addColorStop(1, palette.bg[2]);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    if (palette.glow) {
        const glow = ctx.createRadialGradient(W / 2, H * 0.4, 0, W / 2, H * 0.4, 900);
        glow.addColorStop(0, palette.glow);
        glow.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, W, H);
    }
    drawIslamicPattern(ctx, W, H, palette.pattern, palette.patternAlpha);

    // 2. Subtle Inner Frame Border
    const padding = 60;
    ctx.strokeStyle = palette.frame;
    ctx.lineWidth = 2;
    ctx.strokeRect(padding, padding, W - padding * 2, H - padding * 2);

    // 3. Source Pill Badge at Top
    const badgeY = 160;
    ctx.font = `bold 26px ${fonts.ui}`;
    ctx.textAlign = "center";
    const badgeText = data.sourceText.toUpperCase();
    const textWidth = ctx.measureText(badgeText).width;
    const badgeW = textWidth + 60;
    const badgeH = 56;
    const badgeX = (W - badgeW) / 2;

    // Pill background
    ctx.fillStyle = palette.pillBg;
    ctx.strokeStyle = palette.pillBorder;
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.roundRect(badgeX, badgeY - 38, badgeW, badgeH, 28);
    ctx.fill();
    ctx.stroke();

    // Pill text
    ctx.fillStyle = palette.pillText;
    ctx.fillText(badgeText, W / 2, badgeY);

    // 4. Content Analysis & Dynamic Adaptive Sizing (Enlarged for Maximum Readability)
    const arabicLength = data.arabic.length;
    const transLength = data.translation.length;
    const isShort = (!showArabic || arabicLength < 100) && transLength < 180;

    // Font size scaling multiplier (Enlarged per user preference)
    const scaleMultiplier = options.fontSizeScale === "xlarge" ? 1.58 : options.fontSizeScale === "large" ? 1.38 : 1.15;

    const baseArabicSize = isShort ? 50 : arabicLength > 250 ? 34 : 42;
    let arabicFontSize = Math.round(baseArabicSize * scaleMultiplier);
    let arabicLineHeight = Math.round(arabicFontSize * 2.0);

    const baseTransSize = isShort ? (showArabic ? 32 : 38) : transLength > 300 ? 23 : 28;
    let transFontSize = Math.round(baseTransSize * scaleMultiplier);
    let transLineHeight = Math.round(transFontSize * 1.6);

    const baseLatinSize = isShort ? 26 : 22;
    let latinFontSize = Math.round(baseLatinSize * scaleMultiplier);
    let latinLineHeight = Math.round(latinFontSize * 1.5);

    const contentWidth = W - 200;

    // Consistency: Clean translation string wrapped in uniform quotes ("...")
    const cleanTranslation = data.translation.trim().replace(/^["“'\s]+|["”'\s]+$/g, "");
    const transTextFormatted = isAchievement ? cleanTranslation : `"${cleanTranslation}"`;

    // 5. Pre-Calculation Measurement Pass for Perfect Mathematical Vertical Centering
    let arabicBlockHeight = 0;
    let achievementBlockHeight = 0;
    let achievementProgressBlockHeight = 0;
    if (isAchievement) {
        achievementBlockHeight = 390;
        achievementProgressBlockHeight = 190;
    }
    if (showArabic) {
        ctx.font = `${arabicFontSize}px ${fonts.arabic}`;
        const arabicLinesCount = measureWrappedTextLines(ctx, data.arabic, contentWidth);
        arabicBlockHeight = arabicLinesCount * arabicLineHeight + (isShort ? 50 : 35);
    }

    let latinBlockHeight = 0;
    if (options.showLatin && data.latin) {
        ctx.font = `italic ${latinFontSize}px ${fonts.display}`;
        const latinLines = measureWrappedTextLines(ctx, data.latin, contentWidth);
        latinBlockHeight = latinLines * latinLineHeight + 35;
    }

    ctx.font = `500 ${transFontSize}px ${fonts.ui}`;
    const transLinesCount = measureWrappedTextLines(ctx, transTextFormatted, contentWidth);
    let transBlockHeight = isAchievement ? 0 : transLinesCount * transLineHeight;

    let expBlockHeight = 0;
    if (options.showExplanation && data.explanation) {
        if (!isAchievement) {
            ctx.font = `20px ${fonts.ui}`;
            const expLines = measureWrappedTextLines(ctx, data.explanation, contentWidth - 40);
            expBlockHeight = expLines * 32 + 50;
        }
    }

    let totalContentHeight =
        arabicBlockHeight +
        achievementBlockHeight +
        latinBlockHeight +
        transBlockHeight +
        achievementProgressBlockHeight +
        (expBlockHeight ? expBlockHeight + 40 : 0);

    // Mathematical Centering between Badge (Y=250) and Footer (Y=1770)
    const topBoundary = 250;
    const bottomBoundary = H - 250;
    const availableArea = bottomBoundary - topBoundary;

    // Dynamic auto-scale adjustment if content exceeds available height area
    if (totalContentHeight > availableArea) {
        const autoScale = Math.max(0.55, availableArea / totalContentHeight);
        arabicFontSize = Math.max(20, Math.round(arabicFontSize * autoScale));
        arabicLineHeight = Math.round(arabicFontSize * 1.9);
        transFontSize = Math.max(16, Math.round(transFontSize * autoScale));
        transLineHeight = Math.round(transFontSize * 1.5);
        latinFontSize = Math.max(14, Math.round(latinFontSize * autoScale));
        latinLineHeight = Math.round(latinFontSize * 1.4);

        // Recalculate component heights with updated auto-scaled sizes
        if (showArabic) {
            ctx.font = `${arabicFontSize}px ${fonts.arabic}`;
            const arabicLinesCount = measureWrappedTextLines(ctx, data.arabic, contentWidth);
            arabicBlockHeight = arabicLinesCount * arabicLineHeight + 25;
        }

        if (options.showLatin && data.latin) {
            ctx.font = `italic ${latinFontSize}px ${fonts.display}`;
            const latinLines = measureWrappedTextLines(ctx, data.latin, contentWidth);
            latinBlockHeight = latinLines * latinLineHeight + 25;
        }

        ctx.font = `500 ${transFontSize}px ${fonts.ui}`;
        const transLinesCount = measureWrappedTextLines(ctx, transTextFormatted, contentWidth);
        transBlockHeight = isAchievement ? 0 : transLinesCount * transLineHeight;

        if (options.showExplanation && data.explanation) {
            if (!isAchievement) {
                ctx.font = `18px ${fonts.ui}`;
                const expLines = measureWrappedTextLines(ctx, data.explanation, contentWidth - 40);
                expBlockHeight = expLines * 28 + 40;
            }
        }

        totalContentHeight =
            arabicBlockHeight +
            achievementBlockHeight +
            latinBlockHeight +
            transBlockHeight +
            achievementProgressBlockHeight +
            (expBlockHeight ? expBlockHeight + 30 : 0);
    }

    let startY = topBoundary + (availableArea - totalContentHeight) / 2;
    if (startY < topBoundary) startY = topBoundary; // Safety limit for long content

    let currentY = startY;

    // 7. Render Arabic Calligraphy Text (Optional & Center Alignment)
    if (isAchievement) {
        ctx.textAlign = "center";
        const flameColor = isDark ? "#fb923c" : "#f97316";
        const flameAccent = isDark ? "#fde047" : "#fbbf24";
        if (data.displayName) {
            ctx.font = `italic 700 54px ${fonts.ui}`;
            ctx.fillStyle = isDark ? "#fed7aa" : "#c2410c";
            ctx.fillText(data.displayName.slice(0, 32), W / 2, currentY - 200);
        }
        ctx.fillStyle = isDark ? "rgba(249, 115, 22, 0.2)" : "rgba(249, 115, 22, 0.14)";
        ctx.beginPath();
        ctx.arc(W / 2, currentY + 112, 195, 0, Math.PI * 2);
        ctx.fill();
        drawFlame(ctx, W / 2, currentY + 10, 210, flameColor, flameAccent);
        currentY += achievementBlockHeight;

        ctx.font = `bold ${Math.round(34 * scaleMultiplier)}px ${fonts.ui}`;
        ctx.fillStyle = palette.heading;
        drawWrappedText(ctx, data.title, W / 2, currentY - 30, contentWidth, 46, "center");
        currentY += 35;
    } else if (showArabic) {
        ctx.font = `${arabicFontSize}px ${fonts.arabic}`;
        ctx.fillStyle = palette.arabic;
        ctx.direction = "rtl";
        const drawnArabicH = drawWrappedText(
            ctx,
            data.arabic,
            W / 2,
            currentY,
            contentWidth,
            arabicLineHeight,
            "center"
        );
        ctx.direction = "ltr";
        currentY += drawnArabicH + (isShort ? 50 : 35);
    }

    // 8. Render Transliteration Text (Center Alignment)
    if (options.showLatin && data.latin) {
        ctx.font = `italic ${latinFontSize}px ${fonts.display}`;
        ctx.fillStyle = palette.muted;
        const drawnLatinH = drawWrappedText(
            ctx,
            data.latin,
            W / 2,
            currentY,
            contentWidth,
            latinLineHeight,
            "center"
        );
        currentY += drawnLatinH + 35;
    }

    // 9. Render Translation Text (Center Alignment with Uniform Quote Marks "")
    if (!isAchievement) {
        ctx.font = `500 ${transFontSize}px ${fonts.ui}`;
        ctx.fillStyle = palette.body;
        const drawnTransH = drawWrappedText(
            ctx,
            transTextFormatted,
            W / 2,
            currentY,
            contentWidth,
            transLineHeight,
            "center"
        );
        currentY += drawnTransH + 40;
    }

    // Achievement progress cue makes the share card feel actionable, not static.
    if (isAchievement) {
        const milestones = [3, 7, 14, 30, 60, 100];
        const nextMilestone = milestones.find((milestone) => milestone > Number(data.arabic)) || milestones[milestones.length - 1];
        const currentDays = Math.max(0, Number(data.arabic) || 0);
        const progress = Math.min(1, currentDays / nextMilestone);
        const progressLabel = isEnglish ? `Next milestone - ${nextMilestone} days` : `Milestone berikutnya - ${nextMilestone} hari`;
        const progressHint = isEnglish
            ? "A little worship, every day - Keep going"
            : "Sedikit amal, rutin setiap hari - Teruskan";
        ctx.font = `bold 22px ${fonts.ui}`;
        ctx.fillStyle = palette.label;
        ctx.textAlign = "left";
        ctx.fillText(progressLabel, 100, currentY + 8);
        ctx.textAlign = "right";
        ctx.fillStyle = palette.body;
        ctx.fillText(`${currentDays}/${nextMilestone}`, W - 100, currentY + 8);

        const barX = 100;
        const barY = currentY + 32;
        const barW = W - 200;
        const barH = 20;
        ctx.fillStyle = isDark ? "rgba(255,255,255,0.12)" : "rgba(15,23,42,0.08)";
        ctx.beginPath();
        ctx.roundRect(barX, barY, barW, barH, barH / 2);
        ctx.fill();
        const barGradient = ctx.createLinearGradient(barX, barY, barX + barW, barY);
        barGradient.addColorStop(0, isDark ? "#fb923c" : "#f97316");
        barGradient.addColorStop(1, isDark ? "#facc15" : "#fb923c");
        ctx.fillStyle = barGradient;
        ctx.beginPath();
        ctx.roundRect(barX, barY, Math.max(barH, barW * progress), barH, barH / 2);
        ctx.fill();

        ctx.font = `500 22px ${fonts.ui}`;
        ctx.fillStyle = isDark ? "rgba(255,255,255,0.7)" : "#475569";
        ctx.textAlign = "center";
        ctx.fillText(progressHint, W / 2, currentY + 88);
        currentY += 190;

        const hadithTitle = isEnglish ? "A reminder for your istiqamah" : "Pengingat untuk istiqamah";
        const hadithText = isEnglish
            ? "The most beloved deed to Allah is the most regular and constant, even if it were little."
            : "Amalan yang paling dicintai Allah adalah yang paling rutin dan terus-menerus dikerjakan, meskipun sedikit.";
        const hadithSource = isEnglish ? "Bukhari No. 6464 & Muslim No. 782" : "HR. Bukhari No. 6464 dan Muslim No. 782";
        const verseX = (W - contentWidth) / 2;
        const verseY = currentY;
        const verseH = 150;
        ctx.fillStyle = palette.cardBg;
        ctx.strokeStyle = isDark ? "rgba(251, 146, 60, 0.45)" : "rgba(249, 115, 22, 0.32)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(verseX, verseY, contentWidth, verseH, 18);
        ctx.fill();
        ctx.stroke();

        ctx.font = `bold 21px ${fonts.ui}`;
        ctx.fillStyle = isDark ? "#fed7aa" : "#c2410c";
        ctx.textAlign = "left";
        ctx.fillText(hadithTitle, verseX + 28, verseY + 34);
        ctx.font = `500 22px ${fonts.ui}`;
        ctx.fillStyle = isDark ? palette.body : palette.panelText;
        drawWrappedText(ctx, hadithText, W / 2, verseY + 72, contentWidth - 56, 30, "center");
        ctx.font = `italic 18px ${fonts.ui}`;
        ctx.fillStyle = isDark ? "#fdba74" : "#9a3412";
        ctx.textAlign = "right";
        ctx.fillText(hadithSource, verseX + contentWidth - 28, verseY + verseH - 20);
        currentY += 180;
    }

    // 10. Render Explanation / Tadabbur Box (Center Alignment)
    if (options.showExplanation && data.explanation && !isAchievement && currentY < H - 250) {
        ctx.font = `20px ${fonts.ui}`;
        const expW = contentWidth;
        const expX = (W - expW) / 2;
        const expY = currentY;

        const explanationText = isAchievement
            ? `${isEnglish ? "Your progress" : "Progresmu"} - ${data.explanation}`
            : data.explanation;
        const expLinesCount = measureWrappedTextLines(ctx, explanationText, expW - 40);
        const expBoxH = expLinesCount * 32 + 40;

        ctx.fillStyle = palette.panelBg;
        ctx.strokeStyle = palette.panelBorder;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(expX, expY, expW, expBoxH, 16);
        ctx.fill();
        ctx.stroke();

        // Render Tadabbur text centered inside box
        ctx.fillStyle = palette.panelText;
        drawWrappedText(
            ctx,
            explanationText,
            W / 2,
            expY + 36,
            expW - 40,
            32,
            "center"
        );
    }

    if (isAchievement) {
        ctx.font = `600 22px ${fonts.ui}`;
        ctx.fillStyle = isDark ? "rgba(253, 186, 116, 0.82)" : "#c2410c";
        ctx.textAlign = "center";
        ctx.fillText(
            isEnglish ? "Small deeds. Steady heart." : "Sedikit amal, hati tetap istiqamah.",
            W / 2,
            H - 170
        );
    }

    // 11. OBLIGATORY Branding Watermark Footer (nawaetu.com text is ALWAYS rendered in Center Alignment)
    // The app's address is the card's brand line: large, bold, in the accent colour.
    ctx.font = `800 40px ${fonts.ui}`;
    ctx.fillStyle = palette.pillText;
    ctx.textAlign = "center";
    ctx.fillText("nawaetu.com", W / 2, H - 96);

    return canvas;
}

/**
 * Converts Canvas to Compressed WebP Blob (~150KB - 250KB) with PNG Fallback
 */
export async function exportStoryCardBlob(
    data: ShareableCardData,
    options: StoryRenderOptions,
    format: "webp" | "png" = "webp"
): Promise<{ blob: Blob; mimeType: string; fileName: string }> {
    const canvas = await renderStoryCardToCanvas(data, options);

    return new Promise((resolve, reject) => {
        if (format === "png") {
            canvas.toBlob(
                (blob) => {
                    if (blob) {
                        resolve({
                            blob,
                            mimeType: "image/png",
                            fileName: `nawaetu-story-${data.id}.png`,
                        });
                    } else {
                        reject(new Error("Failed to export story card PNG blob"));
                    }
                },
                "image/png"
            );
            return;
        }

        // Try WebP compression first for 70-80% smaller size
        canvas.toBlob(
            (blob) => {
                if (blob) {
                    resolve({
                        blob,
                        mimeType: "image/webp",
                        fileName: `nawaetu-story-${data.id}.webp`,
                    });
                } else {
                    // Fallback to PNG if WebP is not supported by browser environment
                    canvas.toBlob(
                        (pngBlob) => {
                            if (pngBlob) {
                                resolve({
                                    blob: pngBlob,
                                    mimeType: "image/png",
                                    fileName: `nawaetu-story-${data.id}.png`,
                                });
                            } else {
                                reject(new Error("Failed to export story card image blob"));
                            }
                        },
                        "image/png"
                    );
                }
            },
            "image/webp",
            0.82 // Compression quality ratio
        );
    });
}
