// import React, { createContext, useContext, useState, ReactNode } from "react";
// import type { UserRole } from "@/data/mockData";

// interface AuthState {
//   isAuthenticated: boolean;
//   username: string;
//   role: UserRole;
// }

// interface AuthContextType extends AuthState {
//   login: (username: string, password: string, role: UserRole) => boolean;
//   logout: () => void;
// }

// const AuthContext = createContext<AuthContextType | null>(null);

// export function AuthProvider({ children }: { children: ReactNode }) {
//   const [auth, setAuth] = useState<AuthState>({
//     isAuthenticated: false,
//     username: "",
//     role: "operator",
//   });

//   const login = (username: string, _password: string, role: UserRole) => {
//     if (username.trim()) {
//       setAuth({ isAuthenticated: true, username, role });
//       return true;
//     }
//     return false;
//   };

//   const logout = () => {
//     setAuth({ isAuthenticated: false, username: "", role: "operator" });
//   };

//   return (
//     <AuthContext.Provider value={{ ...auth, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export function useAuth() {
//   const ctx = useContext(AuthContext);
//   if (!ctx) throw new Error("useAuth must be used within AuthProvider");
//   return ctx;
// }


import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import type { UserRole } from "@/data/mockData";

interface AuthState {
  isAuthenticated: boolean;
  username: string;
  role: UserRole;
}

interface AuthContextType extends AuthState {
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    username: "",
    role: "operator",
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      // if (user) {
      //   setAuthState({
      //     isAuthenticated: true,
      //     username: user.email || "",
      //     role: "operator", // keep default for now
      //   });
      // } 
      if (user) {
  const email = user.email || "";

  let role: UserRole = "operator";

  if (email === "admin@smc.gov.in") {
    role = "admin";
  }

  setAuthState({
    isAuthenticated: true,
    username: email,
    role,
  });
} else {
        setAuthState({
          isAuthenticated: false,
          username: "",
          role: "operator",
        });
      }
    });

    return () => unsubscribe();
  }, []);

  const logout = async () => {
    await signOut(auth);
  };

  return (
    <AuthContext.Provider value={{ ...authState, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
