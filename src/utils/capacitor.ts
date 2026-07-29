/**
 * Helper to initialize Capacitor Immersive Full-Screen Mode
 * Hides both the Status Bar (notifications, battery) and Navigation Bar (system back/home buttons)
 * when running inside a Capacitor native app wrapper.
 */

export const initCapacitorImmersive = async () => {
  try {
    const dynamicImport = (moduleName: string) =>
      new Function(`return import(/* @vite-ignore */ "${moduleName}")`)();

    const core = await dynamicImport('@capacitor/core').catch(() => null);
    if (core && core.Capacitor && core.Capacitor.isNativePlatform()) {
      // 1. Hide Status Bar (Battery, WiFi, Notifications)
      try {
        const statusBarModule = await dynamicImport('@capacitor/status-bar').catch(() => null);
        if (statusBarModule && statusBarModule.StatusBar) {
          await statusBarModule.StatusBar.hide();
          await statusBarModule.StatusBar.setOverlaysWebView({ overlay: true });
        }
      } catch (e) {
        console.log('StatusBar plugin not available');
      }

      // 2. Hide Navigation Bar (System Back / Home buttons - Android Immersive Mode)
      try {
        const navBarModule = await dynamicImport('@capacitor/navigation-bar').catch(() => null);
        if (navBarModule && navBarModule.NavigationBar) {
          await navBarModule.NavigationBar.hide();
        }
      } catch (e) {
        console.log('NavigationBar plugin not available');
      }
    }
  } catch (err) {
    console.log('Capacitor native check bypassed');
  }
};

/**
 * Enable Web Fullscreen (for testing or PWA mode)
 */
export const enableWebFullscreen = () => {
  if (typeof document !== 'undefined' && !document.fullscreenElement) {
    document.documentElement.requestFullscreen?.().catch(() => {});
  }
};
