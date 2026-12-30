interface Point {
  lat: number;
  lng: number;
}

export const SCHOOL: Point = {
  lat: 10.4207,
  lng: 105.6438,
};

const toRad = (deg: number) => (deg * Math.PI) / 180;

export function distanceKm(from: Point, to: Point): number {
  const R = 6371;
  const dLat = toRad(to.lat - from.lat);
  const dLng = toRad(to.lng - from.lng);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(from.lat)) *
      Math.cos(toRad(to.lat)) *
      Math.sin(dLng / 2) ** 2;

  return 2 * R * Math.asin(Math.sqrt(a));
}