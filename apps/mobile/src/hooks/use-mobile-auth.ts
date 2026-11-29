import { useCallback, useEffect, useRef } from "react";
import { useAuth } from "@clerk/expo";
import { CLERK_PUBLISHABLE_KEY } from "@/lib/mobile-config";

function useDummyAuth() {
  return {
    isLoaded: true,
    isSignedIn: false,
    getToken: async () => null,
    signOut: async () => {},
    userId: null,
  };
}

const useBaseAuth = CLERK_PUBLISHABLE_KEY ? useAuth : useDummyAuth;

/**
 * Wraps Clerk's mobile auth hook with a referentially stable `getToken`
 * because `@clerk/expo`'s `useAuth` returns a new `getToken` closure on every render.
 */
export function useMobileAuth() {
  const auth = useBaseAuth();
  const getTokenRef = useRef(auth.getToken);

  useEffect(() => {
    getTokenRef.current = auth.getToken;
  }, [auth.getToken]);

  const getToken = useCallback<typeof auth.getToken>(
    (options) => getTokenRef.current(options),
    [],
  );

  return { ...auth, getToken };
}
