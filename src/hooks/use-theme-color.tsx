import { useEffect } from 'react';

export const useThemeColor = (color: string) => {
  useEffect(() => {
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', color);
    }

    return () => {
      // Reset to default pink on unmount
      if (metaThemeColor) {
        metaThemeColor.setAttribute('content', '#f5e6e8');
      }
    };
  }, [color]);
};
