import type { LatLngTuple } from 'leaflet'

export function toLeafletLatLng(coords: [number, number]): LatLngTuple {
  return [coords[1], coords[0]]
}

export function toGeoJSON(lat: number, lng: number): [number, number] {
  return [lng, lat]
}
