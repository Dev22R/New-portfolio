import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { apiBaseUrl } from "../../api/client";

const VISITOR_STORAGE_KEY = "portfolio_visitor_id";
const SESSION_STORAGE_KEY = "portfolio_session_state";
const SESSION_TIMEOUT_MS = 30 * 60 * 1000;
const MAX_HEARTBEAT_SECONDS = 1800;

function generateUuidV4() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function isDoNotTrackEnabled() {
  if (typeof navigator === "undefined") return false;
  return (
    navigator.doNotTrack === "1" ||
    navigator.doNotTrack === "yes" ||
    navigator.globalPrivacyControl === true
  );
}

function isLocalhostHost() {
  if (typeof window === "undefined") return true;
  const host = window.location.hostname;
  return host === "localhost" || host === "127.0.0.1" || host === "::1";
}

function getVisitorId() {
  if (typeof window === "undefined" || isDoNotTrackEnabled()) return undefined;
  try {
    let id = window.localStorage.getItem(VISITOR_STORAGE_KEY);
    if (!id) {
      id = generateUuidV4();
      window.localStorage.setItem(VISITOR_STORAGE_KEY, id);
    }
    return id;
  } catch {
    return undefined;
  }
}

function getOrRotateSessionId() {
  if (typeof window === "undefined") return undefined;
  const now = Date.now();
  try {
    const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.id && typeof parsed.lastActive === "number" && now - parsed.lastActive < SESSION_TIMEOUT_MS) {
        window.sessionStorage.setItem(
          SESSION_STORAGE_KEY,
          JSON.stringify({ id: parsed.id, lastActive: now })
        );
        return parsed.id;
      }
    }
    const id = generateUuidV4();
    window.sessionStorage.setItem(
      SESSION_STORAGE_KEY,
      JSON.stringify({ id, lastActive: now })
    );
    return id;
  } catch {
    return generateUuidV4();
  }
}

function sendHeartbeat(sessionId, path, durationSeconds) {
  if (!apiBaseUrl || !sessionId || !path || durationSeconds <= 0) return;

  const clampedDuration = Math.min(Math.round(durationSeconds), MAX_HEARTBEAT_SECONDS);
  if (clampedDuration <= 0) return;

  const payload = JSON.stringify({
    sessionId,
    path: path.slice(0, 500),
    durationSeconds: clampedDuration
  });
  const url = `${apiBaseUrl}/track/heartbeat`;

  if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
    const blob = new Blob([payload], { type: "text/plain;charset=UTF-8" });
    if (navigator.sendBeacon(url, blob)) return;
  }

  void fetch(url, {
    method: "POST",
    credentials: "omit",
    headers: { "Content-Type": "application/json" },
    body: payload,
    keepalive: true
  }).catch(() => {});
}

function sendPageview(path, search, sessionId) {
  if (!apiBaseUrl || !path) return;

  const params = new URLSearchParams(search || "");
  const payload = {
    path: path.slice(0, 500)
  };

  if (typeof document !== "undefined") {
    if (document.title) payload.title = document.title.slice(0, 200);
    if (document.referrer) payload.referrer = document.referrer.slice(0, 500);
  }

  if (sessionId) payload.sessionId = sessionId;
  const visitorId = getVisitorId();
  if (visitorId) payload.visitorId = visitorId;

  if (typeof window !== "undefined" && window.screen) {
    if (Number.isInteger(window.screen.width)) payload.screenWidth = window.screen.width;
    if (Number.isInteger(window.screen.height)) payload.screenHeight = window.screen.height;
  }

  if (typeof navigator !== "undefined" && navigator.language) {
    payload.language = navigator.language.slice(0, 35);
  }

  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz) payload.timezone = tz.slice(0, 64);
  } catch {
    // Ignore timezone resolution errors
  }

  const utmSource = params.get("utm_source");
  const utmMedium = params.get("utm_medium");
  const utmCampaign = params.get("utm_campaign");
  if (utmSource) payload.utm_source = utmSource.slice(0, 100);
  if (utmMedium) payload.utm_medium = utmMedium.slice(0, 100);
  if (utmCampaign) payload.utm_campaign = utmCampaign.slice(0, 100);

  void fetch(`${apiBaseUrl}/track/pageview`, {
    method: "POST",
    credentials: "omit",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    keepalive: true
  }).catch(() => {});
}

export default function PageTracker({ trackLocalhost = false }) {
  const location = useLocation();
  const lastTrackedRef = useRef(null);
  const pageStartRef = useRef(0);
  const sessionIdRef = useRef(null);

  useEffect(() => {
    if (!apiBaseUrl) return;
    if (!trackLocalhost && isLocalhostHost()) return;

    const currentPath = location.pathname || "/";
    if (lastTrackedRef.current === currentPath) return;

    // Flush heartbeat for the previous route before tracking the new one
    if (lastTrackedRef.current && pageStartRef.current > 0 && sessionIdRef.current) {
      const elapsedSeconds = (Date.now() - pageStartRef.current) / 1000;
      sendHeartbeat(sessionIdRef.current, lastTrackedRef.current, elapsedSeconds);
    }

    const sessionId = getOrRotateSessionId();
    sessionIdRef.current = sessionId;
    lastTrackedRef.current = currentPath;
    pageStartRef.current = Date.now();

    sendPageview(currentPath, location.search, sessionId);
  }, [location.pathname, location.search, trackLocalhost]);

  useEffect(() => {
    if (!apiBaseUrl) return;
    if (!trackLocalhost && isLocalhostHost()) return;

    const flushHeartbeat = () => {
      if (!lastTrackedRef.current || !pageStartRef.current || !sessionIdRef.current) return;
      const elapsedSeconds = (Date.now() - pageStartRef.current) / 1000;
      sendHeartbeat(sessionIdRef.current, lastTrackedRef.current, elapsedSeconds);
      pageStartRef.current = Date.now();
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        flushHeartbeat();
      } else if (document.visibilityState === "visible") {
        pageStartRef.current = Date.now();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("pagehide", flushHeartbeat);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pagehide", flushHeartbeat);
    };
  }, [trackLocalhost]);

  return null;
}
