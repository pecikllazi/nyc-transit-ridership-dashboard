import { MapContainer as LeafletMap, TileLayer } from 'react-leaflet'
import { StationLayer } from './StationLayer'
import { MapLegend } from './MapLegend'
import { NYC_CENTER } from '../../data/mockStations'

const TILE_URL =
  'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
const TILE_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'

export function AppMap() {
  return (
    <div className="relative h-full w-full">
      <LeafletMap
        center={NYC_CENTER}
        zoom={12}
        zoomControl={false}
        style={{ height: '100%', width: '100%' }}
        preferCanvas
      >
        <TileLayer
          url={TILE_URL}
          attribution={TILE_ATTRIBUTION}
          maxZoom={19}
        />
        <StationLayer />
      </LeafletMap>
      <MapLegend />
    </div>
  )
}
