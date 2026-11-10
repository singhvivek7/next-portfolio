'use client';

import { useEffect } from 'react';
import { getSoundEnabled, playClickSound } from '@/lib/clickSound';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input[type="button"], input[type="submit"], summary, [data-click-sound]';

export function ClickSoundController() {
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      if (!getSoundEnabled()) return;

      const target = e.target;
      if (!(target instanceof Element)) return;

      const interactive = target.closest(INTERACTIVE_SELECTOR);
      if (!interactive) return;

      // Skip disabled controls or the sound toggle itself (handled on toggle-on)
      if (
        interactive.matches('[disabled], [aria-disabled="true"]') ||
        interactive.closest('[data-sound-toggle="true"]')
      ) {
        return;
      }

      playClickSound('default');
    };

    document.addEventListener('click', handleGlobalClick, { capture: true });
    return () => {
      document.removeEventListener('click', handleGlobalClick, { capture: true });
    };
  }, []);

  return null;
}

export default ClickSoundController;

