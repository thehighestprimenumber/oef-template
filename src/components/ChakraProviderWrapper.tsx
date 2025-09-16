"use client";

import { ChakraProvider } from "@chakra-ui/react";
import { appTheme } from "../app-theme";

interface ChakraProviderWrapperProps {
  children: React.ReactNode;
}

export default function ChakraProviderWrapper({ children }: ChakraProviderWrapperProps) {
  return <ChakraProvider value={appTheme}>{children}</ChakraProvider>;
}
