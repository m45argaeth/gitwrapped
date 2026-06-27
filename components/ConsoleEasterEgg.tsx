"use client";

import { useEffect } from "react";
import { initConsoleArt } from "@/lib/console-art";

export default function ConsoleEasterEgg() {
  useEffect(() => {
    initConsoleArt();
  }, []);

  return null;
}
