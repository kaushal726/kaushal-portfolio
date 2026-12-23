import { useSyncExternalStore } from "react";
import { getSession, onSession } from "../lib/session";

/** The signed-in person ({ name, picture, isOwner }), or null. */
export const useUser = () => useSyncExternalStore(onSession, getSession)?.user ?? null;
