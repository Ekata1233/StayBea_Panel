
"use client";

import { IUser } from "@/types/user";
import { API_BASE_URL } from "@/utils/api";
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
  ReactNode,
} from "react";

interface UserApiResponse {
  success: boolean;
  message: string;
  data: IUser[];
}

interface UserContextType {
  user: IUser[];
  userLoading: boolean;
  userError: string | null;
  refreshUser: () => Promise<void>;
}

const UserContext = createContext<UserContextType | undefined>(
  undefined
);

export const UserProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [user, setUser] = useState<IUser[]>([]);
  const [userLoading, setUserLoading] = useState<boolean>(true);
  const [userError, setUserError] = useState<string | null>(null);

  const abortControllerRef = useRef<AbortController | null>(null);

  const fetchUser = useCallback(async (): Promise<void> => {
    // Cancel any previous pending request
    abortControllerRef.current?.abort();

    const controller = new AbortController();
    abortControllerRef.current = controller;

    setUserLoading(true);
    setUserError(null);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/user/get-all`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          cache: "no-store",
          signal: controller.signal,
        }
      );

      if (!response.ok) {
        throw new Error(
          `Failed to fetch users. Status: ${response.status}`
        );
      }

      const result: UserApiResponse = await response.json();

      if (!result.success) {
        throw new Error(
          result.message || "Failed to fetch users."
        );
      }

      if (!Array.isArray(result.data)) {
        throw new Error("Invalid users data received from API.");
      }

      setUser(result.data);
      setUserError(null);
    } catch (error: unknown) {
      if (controller.signal.aborted) return;

      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong while fetching users.";

      console.error("Fetch Users Error:", error);

      setUserError(message);
    } finally {
      if (!controller.signal.aborted) {
        setUserLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    void fetchUser();

    return () => {
      abortControllerRef.current?.abort();
    };
  }, [fetchUser]);

  return (
    <UserContext.Provider
      value={{
        user,
        userLoading,
        userError,
        refreshUser: fetchUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUserContext = (): UserContextType => {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error(
      "useUserContext must be used within a UserProvider"
    );
  }

  return context;
};
