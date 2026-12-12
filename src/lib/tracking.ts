type TrackingEvent =
  | "PageView"
  | "ViewContent"
  | "StartQuiz"
  | "CompleteQuiz"
  | "Lead"
  | "ViewResult";

type EventParameters = Record<string, string | number | boolean>;

interface UTMData {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
}

const STORAGE_KEY = "belajarpas_utm";

function getUTMData(): UTMData {
  const searchParams = new URLSearchParams(window.location.search);

  const defaultUTM: UTMData = {
    utm_source: "direct",
    utm_medium: "none",
    utm_campaign: "none",
  };

  const hasUTM =
    searchParams.has("utm_source") ||
    searchParams.has("utm_medium") ||
    searchParams.has("utm_campaign");

  if (hasUTM) {
    const utmData: UTMData = {
      utm_source: searchParams.get("utm_source") || "direct",

      utm_medium: searchParams.get("utm_medium") || "none",

      utm_campaign: searchParams.get("utm_campaign") || "none",
    };

    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(utmData));
    } catch {
      // Tracking can continue without storage.
    }

    return utmData;
  }

  try {
    const storedUTM = sessionStorage.getItem(STORAGE_KEY);

    if (storedUTM) {
      const parsed = JSON.parse(storedUTM);

      return {
        utm_source:
          typeof parsed.utm_source === "string" ? parsed.utm_source : "direct",

        utm_medium:
          typeof parsed.utm_medium === "string" ? parsed.utm_medium : "none",

        utm_campaign:
          typeof parsed.utm_campaign === "string"
            ? parsed.utm_campaign
            : "none",
      };
    }
  } catch {
    return defaultUTM;
  }

  return defaultUTM;
}

export function trackEvent(
  event: TrackingEvent,
  parameters: EventParameters = {},
) {
  if (typeof window === "undefined") return;

  const utmData = getUTMData();

  const trackingData = {
    event,
    timestamp: new Date().toISOString(),
    page: window.location.pathname,
    ...utmData,
    parameters,
  };

  console.log(`[BelajarPas Tracking] ${event}`, trackingData);
}
