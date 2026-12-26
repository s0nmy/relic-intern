import { useEffect, useMemo, useRef, useState } from "react";
import { divIcon, type LatLngTuple } from "leaflet";
import { Circle, MapContainer, Marker, TileLayer, useMap } from "react-leaflet";
import { copy } from "@/lib/copy";
import type { DemoStep } from "@/lib/demoLocations";
import type { Location, SearchStatus } from "@/types/search";

const IDLE_ZOOM = 16;
const MOVE_MS = 1_000;

const COLORS: Record<SearchStatus, string> = {
  idle: "--primary",
  sos: "--sos",
  searching: "--primary",
  found: "--success",
};

const icon = (paths: string) =>
  `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
const PERSON = icon('<circle cx="12" cy="7" r="4"/><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>');
const RIPPLES = '<span class="map-marker__ripple"></span>'.repeat(2);

function createIcon(role: "senior" | "family", color: string, label: string, hasRipple: boolean) {
  return divIcon({
    className: "",
    iconSize: [0, 0],
    html: `<div class="map-marker map-marker--${role}" style="--marker: var(${color})">${hasRipple ? RIPPLES : ""}<span class="map-marker__body">${PERSON}</span><span class="map-marker__label">${label}</span></div>`,
  });
}

type Props = {
  status: SearchStatus;
  seniorLocation: Location;
  step: DemoStep;
  isNear: boolean;
};

export function SearchMap({ status, seniorLocation, step, isNear }: Props) {
  const [hasTileError, setHasTileError] = useState(false);
  const isTracking = status === "searching" || status === "found";
  const { latitude, longitude } = seniorLocation;

  const senior = useMemo<LatLngTuple>(() => [latitude, longitude], [latitude, longitude]);
  const familyLatitude = useAnimatedNumber(latitude + step.latitudeOffset);
  // 捜索中は、2人のちょうど中間を中心にする
  const centerLatitude = isTracking ? latitude + step.latitudeOffset / 2 : latitude;

  const hasRipple = status === "sos" || isNear;
  const seniorIcon = useMemo(
    () => createIcon("senior", isNear ? "--approach" : COLORS[status], copy.family.seniorLabel, hasRipple),
    [status, isNear, hasRipple],
  );
  const familyIcon = useMemo(() => createIcon("family", "--family", copy.family.familyLabel, false), []);

  return (
    <div className="absolute inset-0 isolate">
      <MapContainer center={senior} zoom={IDLE_ZOOM} zoomControl={false} className="h-full w-full">
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          maxZoom={19}
          eventHandlers={{
            tileerror: () => setHasTileError(true),
            tileload: () => setHasTileError(false),
          }}
        />
        <MapView latitude={centerLatitude} longitude={longitude} zoom={isTracking ? step.zoom : IDLE_ZOOM} />
        {isTracking && (
          <Circle
            center={senior}
            radius={step.accuracy}
            pathOptions={{ color: "#0F766E", weight: 2, fillOpacity: 0.15 }}
          />
        )}
        <Marker position={senior} icon={seniorIcon} interactive={false} keyboard={false} />
        {isTracking && (
          <Marker
            position={[familyLatitude, longitude]}
            icon={familyIcon}
            interactive={false}
            keyboard={false}
          />
        )}
      </MapContainer>
      {hasTileError && (
        <p className="absolute bottom-7 left-3 z-[1000] rounded-lg bg-card px-3 py-1.5 text-xs font-bold shadow">
          {copy.family.tileError}
        </p>
      )}
    </div>
  );
}

/** 中心とズームを状態に合わせて動かす。パネルの高さが変わったときも中心を保つ */
function MapView({ latitude, longitude, zoom }: { latitude: number; longitude: number; zoom: number }) {
  const map = useMap();

  useEffect(() => {
    let isFirst = true;
    const move = () =>
      map.flyTo([latitude, longitude], zoom, { duration: MOVE_MS / 1_000, animate: !prefersReducedMotion() });
    const observer = new ResizeObserver(() => {
      // 監視を始めた直後にも必ず1回呼ばれるので、それを最初の移動に使う
      map.invalidateSize({ pan: false });
      if (isFirst || !map.getCenter().equals([latitude, longitude], 1e-6)) move();
      isFirst = false;
    });
    observer.observe(map.getContainer());
    return () => observer.disconnect();
  }, [map, latitude, longitude, zoom]);

  return null;
}

/** 値が変わったら、一定時間をかけてなめらかに近づける */
function useAnimatedNumber(target: number) {
  const [value, setValue] = useState(target);
  const valueRef = useRef(target);

  useEffect(() => {
    const from = valueRef.current;
    if (from === target) return;
    const duration = prefersReducedMotion() ? 0 : MOVE_MS;
    const startedAt = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const progress = duration === 0 ? 1 : Math.min(Math.max((now - startedAt) / duration, 0), 1);
      valueRef.current = progress === 1 ? target : from + (target - from) * (1 - (1 - progress) ** 3);
      setValue(valueRef.current);
      if (progress < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return value;
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
