export type UnitCategory = 
  | 'length'
  | 'weight'
  | 'temperature'
  | 'speed'
  | 'area'
  | 'volume'
  | 'data';

export interface UnitDefinition {
  id: string;
  name: string;
  symbol: string;
  toBase: (val: number) => number;
  fromBase: (val: number) => number;
}

export const UNIT_DATA: Record<UnitCategory, { name: string; units: UnitDefinition[] }> = {
  length: {
    name: 'Length',
    units: [
      { id: 'm', name: 'Meters', symbol: 'm', toBase: v => v, fromBase: v => v },
      { id: 'km', name: 'Kilometers', symbol: 'km', toBase: v => v * 1000, fromBase: v => v / 1000 },
      { id: 'cm', name: 'Centimeters', symbol: 'cm', toBase: v => v / 100, fromBase: v => v * 100 },
      { id: 'mm', name: 'Millimeters', symbol: 'mm', toBase: v => v / 1000, fromBase: v => v * 1000 },
      { id: 'mi', name: 'Miles', symbol: 'mi', toBase: v => v * 1609.344, fromBase: v => v / 1609.344 },
      { id: 'yd', name: 'Yards', symbol: 'yd', toBase: v => v * 0.9144, fromBase: v => v / 0.9144 },
      { id: 'ft', name: 'Feet', symbol: 'ft', toBase: v => v * 0.3048, fromBase: v => v / 0.3048 },
      { id: 'in', name: 'Inches', symbol: 'in', toBase: v => v * 0.0254, fromBase: v => v / 0.0254 },
    ]
  },
  weight: {
    name: 'Weight / Mass',
    units: [
      { id: 'kg', name: 'Kilograms', symbol: 'kg', toBase: v => v, fromBase: v => v },
      { id: 'g', name: 'Grams', symbol: 'g', toBase: v => v / 1000, fromBase: v => v * 1000 },
      { id: 'mg', name: 'Milligrams', symbol: 'mg', toBase: v => v / 1e6, fromBase: v => v * 1e6 },
      { id: 'lb', name: 'Pounds', symbol: 'lbs', toBase: v => v * 0.45359237, fromBase: v => v / 0.45359237 },
      { id: 'oz', name: 'Ounces', symbol: 'oz', toBase: v => v * 0.028349523125, fromBase: v => v / 0.028349523125 },
      { id: 't', name: 'Metric Tons', symbol: 't', toBase: v => v * 1000, fromBase: v => v / 1000 },
    ]
  },
  temperature: {
    name: 'Temperature',
    units: [
      { id: 'c', name: 'Celsius', symbol: '°C', toBase: v => v, fromBase: v => v },
      { id: 'f', name: 'Fahrenheit', symbol: '°F', toBase: v => (v - 32) * (5 / 9), fromBase: v => (v * (9 / 5)) + 32 },
      { id: 'k', name: 'Kelvin', symbol: 'K', toBase: v => v - 273.15, fromBase: v => v + 273.15 },
    ]
  },
  speed: {
    name: 'Speed',
    units: [
      { id: 'mps', name: 'Meters / second', symbol: 'm/s', toBase: v => v, fromBase: v => v },
      { id: 'kph', name: 'Kilometers / hour', symbol: 'km/h', toBase: v => v / 3.6, fromBase: v => v * 3.6 },
      { id: 'mph', name: 'Miles / hour', symbol: 'mph', toBase: v => v * 0.44704, fromBase: v => v / 0.44704 },
      { id: 'knot', name: 'Knots', symbol: 'kn', toBase: v => v * 0.514444, fromBase: v => v / 0.514444 },
    ]
  },
  area: {
    name: 'Area',
    units: [
      { id: 'sqm', name: 'Square Meters', symbol: 'm²', toBase: v => v, fromBase: v => v },
      { id: 'sqkm', name: 'Square Kilometers', symbol: 'km²', toBase: v => v * 1e6, fromBase: v => v / 1e6 },
      { id: 'sqft', name: 'Square Feet', symbol: 'ft²', toBase: v => v * 0.092903, fromBase: v => v / 0.092903 },
      { id: 'acre', name: 'Acres', symbol: 'ac', toBase: v => v * 4046.86, fromBase: v => v / 4046.86 },
      { id: 'ha', name: 'Hectares', symbol: 'ha', toBase: v => v * 10000, fromBase: v => v / 10000 },
    ]
  },
  volume: {
    name: 'Volume',
    units: [
      { id: 'l', name: 'Liters', symbol: 'L', toBase: v => v, fromBase: v => v },
      { id: 'ml', name: 'Milliliters', symbol: 'mL', toBase: v => v / 1000, fromBase: v => v * 1000 },
      { id: 'cum', name: 'Cubic Meters', symbol: 'm³', toBase: v => v * 1000, fromBase: v => v / 1000 },
      { id: 'gal', name: 'US Gallons', symbol: 'gal', toBase: v => v * 3.78541, fromBase: v => v / 3.78541 },
      { id: 'fl_oz', name: 'Fluid Ounces', symbol: 'fl oz', toBase: v => v * 0.0295735, fromBase: v => v / 0.0295735 },
      { id: 'cup', name: 'Cups', symbol: 'cup', toBase: v => v * 0.24, fromBase: v => v / 0.24 },
    ]
  },
  data: {
    name: 'Digital Data',
    units: [
      { id: 'b', name: 'Bytes', symbol: 'B', toBase: v => v, fromBase: v => v },
      { id: 'kb', name: 'Kilobytes', symbol: 'KB', toBase: v => v * 1024, fromBase: v => v / 1024 },
      { id: 'mb', name: 'Megabytes', symbol: 'MB', toBase: v => v * 1024 * 1024, fromBase: v => v / (1024 * 1024) },
      { id: 'gb', name: 'Gigabytes', symbol: 'GB', toBase: v => v * Math.pow(1024, 3), fromBase: v => v / Math.pow(1024, 3) },
      { id: 'tb', name: 'Terabytes', symbol: 'TB', toBase: v => v * Math.pow(1024, 4), fromBase: v => v / Math.pow(1024, 4) },
    ]
  }
};

export function convertUnits(value: number, fromId: string, toId: string, category: UnitCategory): number {
  const cat = UNIT_DATA[category];
  if (!cat) return value;
  const fromUnit = cat.units.find(u => u.id === fromId);
  const toUnit = cat.units.find(u => u.id === toId);
  if (!fromUnit || !toUnit) return value;

  const baseValue = fromUnit.toBase(value);
  const result = toUnit.fromBase(baseValue);
  return Number(result.toFixed(6));
}
