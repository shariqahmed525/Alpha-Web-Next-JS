'use client';

import { SessionProvider } from "next-auth/react";
import { ReactNode } from "react";

const SessionContext = ({ children }: { children: ReactNode }) => <SessionProvider>{children}</SessionProvider>

export default SessionContext
