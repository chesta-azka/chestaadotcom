export type PlausibleEventName =
  | 'wa_cta_click'
  | 'sandbox_scenario_click'
  | 'calculator_cta_click'
  | 'audit_configurator_click';

export type PlausibleEventProps = Record<string, string | number | boolean>;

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
 * SSR-safe, ad-blocker-safe Plausible Analytics custom event helper.
 * Never throws during Vite SSG pre-rendering or when window.plausible is blocked.
 */
export function trackPlausibleEvent(
  eventName: PlausibleEventName,
  props?: PlausibleEventProps
): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    const plausible = window.plausible;
    if (typeof plausible !== 'function') {
      return;
    }

    if (props && Object.keys(props).length > 0) {
      plausible(eventName, { props });
    } else {
      plausible(eventName);
    }
  } catch {
    // Intentionally swallow errors from blocked or unavailable analytics scripts
  }
}
