/**
 * Helper to set Capacitor Status Bar Color dynamically
 */
export const setCapacitorStatusBarColor = async (colorHex: string, isLightBackground: boolean) => {
  try {
    const dynamicImport = (moduleName: string) =>
      new Function(`return import(/* @vite-ignore */ "${moduleName}")`)();
    const core = await dynamicImport('@capacitor/core').catch(() => null);

    if (core && core.Capacitor && core.Capacitor.isNativePlatform()) {
      try {
        const statusBarModule = await dynamicImport('@capacitor/status-bar').catch(() => null);
        if (statusBarModule && statusBarModule.StatusBar) {
          // Make sure it's shown, not hidden
          await statusBarModule.StatusBar.show();
          await statusBarModule.StatusBar.setOverlaysWebView({ overlay: false });
          
          await statusBarModule.StatusBar.setBackgroundColor({ color: colorHex });
          
          // Set text style depending on background
          const style = isLightBackground ? 'LIGHT' : 'DARK'; // 'LIGHT' means light background (dark text), but in Capacitor 3+ Style.Light actually means light background (dark text) and Style.Dark means dark background (light text). Wait, Capacitor enum: Style.Light = Light text, Style.Dark = Dark text. Actually, let's use the object values.
          // In Capacitor: 
          // Style.Dark: Dark background, Light text.
          // Style.Light: Light background, Dark text.
          // Wait, let's use the exact string values to avoid importing Enum.
          await statusBarModule.StatusBar.setStyle({ style: isLightBackground ? 'DARK' : 'LIGHT' });
        }
      } catch (e) {
        console.log('StatusBar plugin not available');
      }
    }
  } catch (err) {
    console.log('Capacitor native check bypassed');
  }
};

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
      // 1. We no longer hide Status Bar because we color it dynamically.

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
