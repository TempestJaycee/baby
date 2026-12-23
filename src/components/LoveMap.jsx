import React, { useEffect, useMemo, useState } from 'react';
import L from 'leaflet';
import { MapContainer, Marker, Polyline, TileLayer, useMap } from 'react-leaflet';
import { Calendar, Lock, Move, Sparkles } from 'lucide-react';
import { siteConfig } from '../config';
import SmartImage from './SmartImage';
import { RibbonDivider } from './SvgArtwork';

function createHeartIcon(isSelected, isNextStop = false) {
  const fill = isNextStop ? '#F6C177' : isSelected ? '#D63C70' : '#EC5B89';
  const stroke = '#FFFFFF';
  const ring = isSelected ? '0 0 0 6px rgba(236,91,137,0.28)' : '0 4px 10px rgba(92,27,51,0.28)';

  const svg = `
    <div style="width:38px;height:38px;display:flex;align-items:center;justify-content:center;border-radius:9999px;background:#fff;box-shadow:${ring};border:2px solid ${fill};transform:scale(${isSelected ? 1.14 : 1});transition:transform 0.2s ease;">
      <svg width="20" height="20" viewBox="0 0 32 32" fill="${fill}" stroke="${stroke}" stroke-width="1">
        ${
          isNextStop
            ? '<path d="M16 3l3.8 8.2L29 12.5l-6.6 6.3 1.7 9-8.1-4.4-8.1 4.4 1.7-9L3 12.5l9.2-1.3z"/>'
            : '<path d="M16 27.6C16 27.6 4.2 19.7 4.2 11.4C4.2 7.5 7.3 4.4 11.1 4.4C13.4 4.4 15 5.6 16 7.2C17 5.6 18.6 4.4 20.9 4.4C24.7 4.4 27.8 7.5 27.8 11.4C27.8 19.7 16 27.6 16 27.6Z"/>'
        }
      </svg>
    </div>
  `;

  return L.divIcon({
    className: 'custom-heart-marker',
    html: svg,
    iconSize: [38, 38],
    iconAnchor: [19, 19],
  });
}

function FitMapBounds({ points }) {
  const map = useMap();
  useEffect(() => {
    if (!points || points.length === 0) return;
    const bounds = L.latLngBounds(points);
    map.fitBounds(bounds, { padding: [36, 36], maxZoom: 14 });
  }, [map, points]);
  return null;
}

function MapDragController({ interactive }) {
  const map = useMap();
  useEffect(() => {
    if (interactive) {
      map.dragging.enable();
      map.touchZoom.enable();
      map.doubleClickZoom.enable();
    } else {
      map.dragging.disable();
      map.touchZoom.disable();
      map.doubleClickZoom.disable();
    }
  }, [map, interactive]);
  return null;
}

/**
 * Section 5: Our Map — React Leaflet + OpenStreetMap with pink heart pins,
 * a dotted route connecting places in order, a "Next stop" pin, and
 * scroll-trap prevention on mobile devices.
 */
export default function LoveMap() {
  const { heading, subtitle, places, nextStop, defaultCenter, defaultZoom } =
    siteConfig.mapSection;

  const allLocations = useMemo(
    () => [
      ...places.map((p, idx) => ({ ...p, orderLabel: `Memory #${idx + 1}`, isNextStop: false })),
      ...(nextStop ? [{ ...nextStop, orderLabel: 'Next Stop', isNextStop: true }] : []),
    ],
    [places, nextStop]
  );

  const [selectedId, setSelectedId] = useState(allLocations[0]?.id ?? null);
  const [mapInteractive, setMapInteractive] = useState(false);

  const selectedPlace =
    allLocations.find((loc) => loc.id === selectedId) || allLocations[0] || null;

  const visitedPath = useMemo(
    () => places.map((p) => [p.lat, p.lng]),
    [places]
  );

  const nextStopPath = useMemo(() => {
    if (!nextStop || places.length === 0) return [];
    const last = places[places.length - 1];
    return [
      [last.lat, last.lng],
      [nextStop.lat, nextStop.lng],
    ];
  }, [places, nextStop]);

  const allBounds = useMemo(
    () => allLocations.map((loc) => [loc.lat, loc.lng]),
    [allLocations]
  );

  return (
    <section id="our-map" className="py-14 sm:py-20 px-4 sm:px-6 relative z-10">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="font-script text-4xl sm:text-5xl text-berry mb-2">{heading}</h2>
          <p className="text-sm sm:text-base text-berry-soft max-w-xl mx-auto">{subtitle}</p>
          <RibbonDivider />
        </div>

        <div className="dreamy-card rounded-3xl p-4 sm:p-6">
          {/* Place selector pills (also great for keyboard & quick mobile switching) */}
          <div className="flex flex-wrap gap-2 mb-4">
            {allLocations.map((loc) => {
              const active = selectedPlace?.id === loc.id;
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => setSelectedId(loc.id)}
                  className={`min-h-10 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold transition cursor-pointer inline-flex items-center gap-1.5 ${
                    active
                      ? 'bg-gradient-to-r from-rose to-rose-deep text-white shadow-sm'
                      : 'bg-blush/70 text-berry hover:bg-blush'
                  }`}
                >
                  {loc.isNextStop ? (
                    <Sparkles className="w-3.5 h-3.5" />
                  ) : (
                    <span>♡</span>
                  )}
                  <span>{loc.orderLabel}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Map Container */}
            <div className="lg:col-span-7 relative rounded-2xl overflow-hidden border border-rose-soft/40 h-[330px] sm:h-[410px]">
              {/* Mobile Scroll-Trap Guard Toggle */}
              <button
                type="button"
                onClick={() => setMapInteractive((v) => !v)}
                className="absolute top-3 right-3 z-[400] min-h-10 px-3.5 py-1.5 rounded-full bg-white/95 border border-rose-soft/50 text-berry text-xs font-bold shadow-md inline-flex items-center gap-1.5 hover:bg-blush cursor-pointer"
              >
                {mapInteractive ? (
                  <>
                    <Lock className="w-3.5 h-3.5 text-rose-deep" />
                    <span>Lock Map Scroll</span>
                  </>
                ) : (
                  <>
                    <Move className="w-3.5 h-3.5 text-rose-deep" />
                    <span>Pan / Zoom Map</span>
                  </>
                )}
              </button>

              {!mapInteractive && (
                <div className="absolute bottom-3 left-3 z-[400] pointer-events-none bg-white/90 text-berry-soft text-[11px] font-semibold px-3 py-1 rounded-full shadow-xs border border-rose-soft/30">
                  Tap any heart pin • Page scroll unlocked
                </div>
              )}

              <MapContainer
                center={defaultCenter}
                zoom={defaultZoom}
                scrollWheelZoom={false}
                dragging={false}
                touchZoom={false}
                className="w-full h-full"
                style={{ touchAction: mapInteractive ? 'none' : 'pan-y' }}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <FitMapBounds points={allBounds} />
                <MapDragController interactive={mapInteractive} />

                {/* Dotted path connecting places in order */}
                {visitedPath.length > 1 && (
                  <Polyline
                    positions={visitedPath}
                    pathOptions={{
                      color: '#EC5B89',
                      weight: 3.5,
                      dashArray: '6 10',
                      opacity: 0.9,
                    }}
                  />
                )}

                {/* Dotted line to Next Stop */}
                {nextStopPath.length === 2 && (
                  <Polyline
                    positions={nextStopPath}
                    pathOptions={{
                      color: '#D97706',
                      weight: 3,
                      dashArray: '4 10',
                      opacity: 0.75,
                    }}
                  />
                )}

                {/* Visited Heart Pins + Next Stop Pin */}
                {allLocations.map((loc) => (
                  <Marker
                    key={loc.id}
                    position={[loc.lat, loc.lng]}
                    icon={createHeartIcon(selectedPlace?.id === loc.id, loc.isNextStop)}
                    eventHandlers={{
                      click: () => setSelectedId(loc.id),
                    }}
                  />
                ))}
              </MapContainer>
            </div>

            {/* Active Pin Detail Card */}
            <div className="lg:col-span-5 flex flex-col">
              {selectedPlace && (
                <div className="flex-1 rounded-2xl bg-gradient-to-b from-cream to-blush/50 border border-rose-soft/35 overflow-hidden flex flex-col">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-blush/60">
                    <SmartImage
                      src={selectedPlace.photo}
                      alt={selectedPlace.name}
                      fallbackTitle={selectedPlace.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span
                          className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                            selectedPlace.isNextStop
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-white text-rose-deep'
                          }`}
                        >
                          {selectedPlace.orderLabel}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-berry-muted">
                          <Calendar className="w-3.5 h-3.5" />
                          {selectedPlace.date}
                        </span>
                      </div>
                      <h3 className="font-script text-2xl sm:text-3xl text-berry mb-2">
                        {selectedPlace.name}
                      </h3>
                      <p className="text-sm sm:text-base text-berry-soft leading-relaxed">
                        {selectedPlace.message}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
