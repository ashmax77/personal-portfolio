export type BootMotionHint = "windows" | "mac";

export type BootDevice = {
  userAgent: string;
  platform: string;
  maxTouchPoints: number;
};

const PHONE_OR_TABLET = /iPhone|iPod|iPad|Android|Windows Phone|Mobile|Tablet/i;

export function bootMotionHint(device: BootDevice): BootMotionHint | null {
  const identity = `${device.userAgent} ${device.platform}`;

  if (PHONE_OR_TABLET.test(device.userAgent)) return null;

  // iPadOS reports itself as a Mac and exposes touch points.
  if (/Macintosh|Mac OS X|MacIntel/i.test(identity) && device.maxTouchPoints > 1) {
    return null;
  }

  if (/Windows|Win32|Win64/i.test(identity)) return "windows";
  if (/Macintosh|Mac OS X|MacIntel|MacPPC|macOS/i.test(identity)) return "mac";
  return null;
}

export function readBootMotionHint(): BootMotionHint | null {
  if (typeof navigator === "undefined") return null;

  const platform =
    "userAgentData" in navigator &&
    navigator.userAgentData &&
    typeof navigator.userAgentData === "object" &&
    "platform" in navigator.userAgentData &&
    typeof navigator.userAgentData.platform === "string"
      ? navigator.userAgentData.platform
      : navigator.platform;

  return bootMotionHint({
    userAgent: navigator.userAgent,
    platform: platform || "",
    maxTouchPoints: navigator.maxTouchPoints || 0,
  });
}
