import { invoke } from "@tauri-apps/api/core";
import { create } from "zustand";
import { getToken } from "@/lib/token";
import type { User } from "@/lib/perm";

export type UserStore = {
  user: User | null;
  refresh: () => Promise<void>;
  clear: () => void;
};

let req: Promise<void> | null = null;
export const useUser = create<UserStore>((set) => ({
  user: null,
  async refresh() {
    if (req) return req;
    const token = getToken();
    if (!token) {
      set({ user: null });
      return;
    }
    req = (async () => {
      try {
        const response = await invoke<{ success: boolean; data: User }>(
          "get_user",
          { token },
        );
        if (response.success) set({ user: response.data });
      } catch {
        //
      } finally {
        req = null;
      }
    })();
    return req;
  },
  clear() {
    set({ user: null });
  },
}));

void useUser.getState().refresh();
setInterval(() => void useUser.getState().refresh(), 60_000); //this is to prevent stale user by polling
