export type SxoAnalyticsEventName =
  | 'wa_cta_click'
  | 'sandbox_scenario_click'
  | 'calculator_cta_click'
  | 'audit_configurator_click';

export type AnalyticsEventProps = Record<string, string | number | boolean>;

declare global {
  interface Window {
    umami?: {
      track: (
        eventName: string,
        data?: Record<string, string | number | boolean>
      ) => void;
    };
  }
}

export function getCurrentPath(fallbackPath?: string): string {
  if (typeof window !== 'undefined' && window.location?.pathname) {
    return window.location.pathname;
  }
  if (fallbackPath) {
    try {
      if (fallbackPath.startsWith('http://') || fallbackPath.startsWith('https://')) {
        return new URL(fallbackPath).pathname || '/';
      }
    } catch {
      return fallbackPath;
    }
    return fallbackPath.split('?')[0].split('#')[0] || '/';
  }
  return '/';
}

/**
 * SSR-safe, ad-blocker-safe Umami Cloud custom event helper.
 * Never throws during Vite SSG pre-rendering or when window.umami is blocked.
 */
export function trackAnalyticsEvent(
  eventName: SxoAnalyticsEventName,
  props?: AnalyticsEventProps
): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    if (typeof window.umami?.track !== 'function') {
      return;
    }

    if (props && Object.keys(props).length > 0) {
      window.umami.track(eventName, props);
    } else {
      window.umami.track(eventName);
    }
  } catch {
    // Intentionally swallow errors from blocked or unavailable analytics scripts
  }
}
