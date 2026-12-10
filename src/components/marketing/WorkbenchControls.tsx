"use client";

import * as React from "react";
import { Check, Cpu, Layers, RotateCcw, Sparkles } from "lucide-react";

import { Icon } from "@/components/brand/icon";
import type { HeroSubPartName } from "@/components/scene/scene.config";
import { useSceneStore } from "@/components/scene/useSceneProgress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HOMEPAGE_CONTENT } from "@/config/homepage.content";

type SnapPartId = Extract<HeroSubPartName, "mcu" | "antenna" | "sensor" | "battery">;

const SNAP_OPTIONS: readonly { id: SnapPartId; label: string; spec: string }[] = [
  { id: "mcu", label: "MCU Shield", spec: "Dual-core Wi-Fi / BLE" },
  { id: "antenna", label: "RF Antenna", spec: "2.4 GHz PCB meander" },
  { id: "sensor", label: "Sensor Breakout", spec: "I2C IMU & env array" },
  { id: "battery", label: "LiPo Battery", spec: "Regulated JST power bay" },
] as const;

/**
 * Accessible interactive module snap deck for Scene 4 (Custom Development).
 * Drives the Rapier dynamic -> kinematicPosition snap workbench AND provides
 * full keyboard / screen-reader parity when 3D is reduced or Static.
 */
export function CustomizationWorkbenchControls() {
  const snappedParts = useSceneStore((state) => state.snappedParts);
  const setPartSnapped = useSceneStore((state) => state.setPartSnapped);
  const snapAllParts = useSceneStore((state) => state.snapAllParts);
  const triggerPhysicsReset = useSceneStore((state) => state.triggerPhysicsReset);

  const snappedCount = SNAP_OPTIONS.filter((item) => snappedParts[item.id]).length;
  const allSnapped = snappedCount === SNAP_OPTIONS.length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-mono-data text-cream-400">
          SNAPPED MODULES: {snappedCount} / {SNAP_OPTIONS.length}
        </p>
        <Badge variant={allSnapped ? "signal" : "default"}>
          {allSnapped ? "Assembly locked" : "Bench active"}
        </Badge>
      </div>

      <div
        className="grid grid-cols-1 gap-2 sm:grid-cols-2"
        role="group"
        aria-label="Hardware module snap slots"
      >
        {SNAP_OPTIONS.map((item) => {
          const isSnapped = snappedParts[item.id];
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isSnapped}
              onClick={() => setPartSnapped(item.id, !isSnapped)}
              className={`flex min-h-14 items-center justify-between gap-3 rounded-sm border px-3.5 py-2.5 text-left transition-colors duration-fast ease-mm-out focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none ${
                isSnapped
                  ? "border-signal bg-ink-800 text-cream-50"
                  : "border-line bg-ink-950 text-cream-50 hover:border-cream-400 hover:bg-ink-800"
              }`}
            >
              <span className="min-w-0">
                <span className="block text-sm font-medium text-cream-50">{item.label}</span>
                <span className="text-mono-data block text-xs text-cream-400">{item.spec}</span>
              </span>
              <span
                className={`inline-flex size-7 shrink-0 items-center justify-center rounded-sm border ${
                  isSnapped
                    ? "border-signal bg-signal text-ink-950"
                    : "border-line bg-ink-900 text-cream-400"
                }`}
                aria-hidden="true"
              >
                <Icon icon={isSnapped ? Check : Cpu} size="sm" />
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <Button
          type="button"
          variant="primary"
          size="default"
          onClick={snapAllParts}
          disabled={allSnapped}
        >
          <Icon icon={Layers} size="sm" />
          <span>Snap all modules</span>
        </Button>

        <Button type="button" variant="secondary" size="default" onClick={triggerPhysicsReset}>
          <Icon icon={RotateCcw} size="sm" />
          <span>{HOMEPAGE_CONTENT.customization.resetLabel}</span>
        </Button>
      </div>

      <p className="sr-only" aria-live="polite">
        {snappedCount} of {SNAP_OPTIONS.length} hardware modules snapped into position.{" "}
        {HOMEPAGE_CONTENT.customization.keyboardAlternative}
      </p>
    </div>
  );
}

/**
 * Accessible bench interaction bar for Scene 5 (Components Marketplace dynamic-settle stage).
 * Lets keyboard & desktop users nudge or deterministically re-drop the Rapier component props
 * without trapping native page scroll on touch devices.
 */
export function MarketplaceWorkbenchControls() {
  const triggerPropsNudge = useSceneStore((state) => state.triggerPropsNudge);
  const triggerPhysicsReset = useSceneStore((state) => state.triggerPhysicsReset);
  const tier = useSceneStore((state) => state.tier);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        type="button"
        variant="secondary"
        size="default"
        onClick={triggerPropsNudge}
        disabled={tier === "low" || tier === "static"}
      >
        <Icon icon={Sparkles} size="sm" />
        <span>Nudge bench parts</span>
      </Button>

      <Button
        type="button"
        variant="ghost"
        size="default"
        onClick={triggerPhysicsReset}
        disabled={tier === "low" || tier === "static"}
      >
        <Icon icon={RotateCcw} size="sm" />
        <span>Drop again</span>
      </Button>
    </div>
  );
}
