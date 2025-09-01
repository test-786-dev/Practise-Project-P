"use client";

import React from "react";
import { HighlightGroup, HighlighterItem } from "./highlighter";

interface BackgroundHighlighterProps {
  children: React.ReactNode;
  className?: string;
}

export const BackgroundHighlighter: React.FC<BackgroundHighlighterProps> = ({
  children,
  className = "",
}) => {
  return (
    <HighlightGroup className={`w-full h-full ${className}`}>
      <HighlighterItem className="w-full h-full">
        {children}
      </HighlighterItem>
    </HighlightGroup>
  );
};

