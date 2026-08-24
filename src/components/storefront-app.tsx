"use client";

import { BusinessProfileScreen } from "@/components/screens/business-profile";
import { FindImportScreen } from "@/components/screens/find-import";
import { NewBusinessScreen } from "@/components/screens/new-business";
import { ProcessingScreen } from "@/components/screens/processing";
import { QuestionsScreen } from "@/components/screens/questions";
import { StartScreen } from "@/components/screens/start";
import { SuccessPlanScreen } from "@/components/screens/success-plan";
import { WebsitePreviewScreen } from "@/components/screens/website-preview";
import { useStore } from "@/lib/store";
import type { ScreenId } from "@/lib/types";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, type ReactNode } from "react";

const SCREENS: Record<ScreenId, () => ReactNode> = {
  start: () => <StartScreen />,
  find: () => <FindImportScreen />,
  "new-business": () => <NewBusinessScreen />,
  processing: () => <ProcessingScreen />,
  profile: () => <BusinessProfileScreen />,
  questions: () => <QuestionsScreen />,
  plan: () => <SuccessPlanScreen />,
  preview: () => <WebsitePreviewScreen />,
};

export function StorefrontApp() {
  const { screen, direction, back } = useStore();
  const reduce = useReducedMotion();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && screen !== "start") back();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [screen, back]);

  const View = SCREENS[screen];

  return (
    <div className="relative min-h-dvh overflow-hidden bg-fill">
      <AnimatePresence mode="popLayout" custom={direction} initial={false}>
        <motion.div
          key={screen}
          custom={direction}
          initial={
            reduce
              ? { opacity: 0 }
              : { x: direction > 0 ? "100%" : "-28%", opacity: 0.6 }
          }
          animate={{ x: 0, opacity: 1 }}
          exit={
            reduce
              ? { opacity: 0 }
              : { x: direction > 0 ? "-28%" : "100%", opacity: 0.6 }
          }
          transition={{ type: "spring", bounce: 0, duration: 0.4 }}
          className="absolute inset-0 overflow-y-auto"
        >
          <View />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
