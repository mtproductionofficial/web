import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { VCardLockScreen } from './VCardLockScreen';
import { getVCardLockStatus, setVCardLockStatus } from '../../config/vcardSecurity';

/**
 * Route-Level Security Guard for MT Production V-Card System
 *
 * Enforces memory-only universal passcode access control across all /vcard routes.
 *
 * Lock Persistence Rules:
 * 1. Fresh page load or reload: In-memory state resets to false -> Lock screen rendered.
 * 2. Navigating away from /vcard (e.g. to /team or /) resets in-memory lock state.
 *    Returning to /vcard requires entering the passcode again.
 * 3. While unlocked and navigating within child routes (/vcard <-> /vcard/:slug),
 *    the guard remains unlocked for the active V-Card session.
 * 4. Zero persistent storage: Never writes to localStorage, sessionStorage, cookies, or URL query parameters.
 */
export const VCardRouteGuard: React.FC = () => {
  const [unlocked, setUnlocked] = useState<boolean>(() => getVCardLockStatus());
  const location = useLocation();

  // Keep state in sync if external navigation reset occurred
  useEffect(() => {
    if (!location.pathname.startsWith('/vcard')) {
      setVCardLockStatus(false);
      setUnlocked(false);
    } else {
      setUnlocked(getVCardLockStatus());
    }
  }, [location.pathname]);

  const handleUnlock = () => {
    setVCardLockStatus(true);
    setUnlocked(true);
  };

  if (!unlocked) {
    return <VCardLockScreen onUnlock={handleUnlock} />;
  }

  return <Outlet />;
};
