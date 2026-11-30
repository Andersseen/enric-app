// Opciones de climatología de la sesión.
// La barra va con espacios ("Despejado / viento") para que se lea bien en el Excel.
export const WEATHER_OPTIONS: string[] = [
  'Despejado',
  'Despejado / viento',
  'Claros',
  'Claros / viento',
  'Nublado',
  'Nublado / viento',
  'Niebla',
  'Niebla / viento',
  'Lluvioso',
  'Lluvioso / viento',
  'Lluvia',
  'Lluvia / viento',
  'Tormenta',
];

/**
 * Normaliza una climatología guardada con el formato antiguo ("Claros/viento")
 * al actual ("Claros / viento"). Otros valores se devuelven tal cual.
 */
export function normalizeWeather(value: string | null | undefined): string {
  if (!value) return '';
  return value.replace(/\s*\/\s*/g, ' / ');
}
