import { useEffect, useMemo, useRef, useState } from "react";
import { divIcon, type LatLngTuple } from "leaflet";
import { CloudOff } from "lucide-react";
import { AttributionControl, Circle, MapContainer, Marker, TileLayer, useMap } from "react-leaflet";
import { a11y } from "@/lib/copy";
import type { DemoStep } from "@/lib/demoLocations";
import type { Location, SearchStatus } from "@/types/search";

const IDLE_ZOOM = 16;
const MOVE_MS = 1_000;

const COLORS: Record<SearchStatus, string> = {
  idle: "text-key-900",
  sos: "text-sos-900",
  searching: "text-key-900",
  found: "text-success-800",
};

const glyph = (paths: string) =>
  `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
/** 本人はお守り、家族は人の形で見分ける */
const GLYPHS = {
  senior: glyph(
    '<path d="M12 7C8.5 6.5 8 2.5 10.5 2.5 12 2.5 12 5 12 7Zm0 0c3.5-.5 4-4.5 1.5-4.5C12 2.5 12 5 12 7ZM8 7h8l3 3.5V21H5V10.5L8 7Z"/><circle cx="12" cy="14.5" r="1.5" fill="currentColor"/>',
  ),
  family: glyph('<path d="M18 21a8 8 0 0 0-16 0"/><circle cx="10" cy="8" r="5"/><path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"/>'),
};
const RIPPLES = '<span class="map-marker__ripple"></span>'.repeat(2);

function createIcon(role: "senior" | "family", color: string, hasRipple: boolean) {
  return divIcon({
    className: "",
    iconSize: [0, 0],
    html: `<div class="map-marker map-marker--${role} ${color}">${hasRipple ? RIPPLES : ""}<span class="map-marker__body">${GLYPHS[role]}</span></div>`,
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
    () => createIcon("senior", isNear ? "text-approach-800" : COLORS[status], hasRipple),
    [status, isNear, hasRipple],
  );
  const familyIcon = useMemo(() => createIcon("family", "text-family-900", false), []);

  return (
    <div className="absolute inset-0 isolate">
      <MapContainer center={senior} zoom={IDLE_ZOOM} zoomControl={false} attributionControl={false} className="h-full w-full">
        {/* 地図データの出典は必ず表示する。Leaflet自体のロゴは省く */}
        <AttributionControl prefix={false} />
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
            pathOptions={{ className: "fill-key-500 stroke-key-900", weight: 2, fillOpacity: 0.2 }}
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
        <span className="absolute bottom-12 right-3 z-[1000] grid size-12 place-items-center rounded-full bg-white shadow-1">
          <CloudOff className="size-5" aria-hidden="true" />
          <span className="sr-only">{a11y.family.tileError}</span>
        </span>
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
