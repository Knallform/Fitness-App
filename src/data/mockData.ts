export type DataPoint = {
  label: string
  steps: number
  calories: number
}

function seededRand(seed: number): number {
  const x = Math.sin(seed + 1) * 10000
  return x - Math.floor(x)
}

function r(min: number, max: number, seed: number): number {
  return Math.round(min + seededRand(seed) * (max - min))
}

const HOUR_STEPS =  [5,4,4,4,5,60,420,850,620,680,510,440,760,590,510,660,540,390,610,690,400,280,110,25]
const HOUR_CALS  =  [48,42,40,40,44,75,145,295,188,208,168,235,265,198,178,218,188,168,208,228,178,148,88,60]

const DAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

export function generateData(range: string): DataPoint[] {
  switch (range) {
    case '1D':
      return HOUR_STEPS.map((base, i) => ({
        label: i % 3 === 0 ? `${i}:00` : '',
        steps: r(Math.max(0, base - 80), base + 120, i * 2),
        calories: r(Math.max(35, HOUR_CALS[i] - 20), HOUR_CALS[i] + 25, i * 2 + 50),
      }))

    case '1W':
      return DAYS.map((day, i) => ({
        label: day,
        steps: r(4200, 13500, i * 7),
        calories: r(1600, 3400, i * 7 + 3),
      }))

    case '1M':
      return Array.from({ length: 30 }, (_, i) => ({
        label: i % 5 === 0 ? `${i + 1}` : '',
        steps: r(3800, 14000, i * 4 + 10),
        calories: r(1400, 3600, i * 4 + 13),
      }))

    case '6M':
      return Array.from({ length: 26 }, (_, i) => ({
        label: i % 4 === 0 ? `W${i + 1}` : '',
        steps: r(28000, 90000, i * 5 + 20),
        calories: r(10000, 26000, i * 5 + 23),
      }))

    case '1Y':
      return MONTHS.map((month, i) => ({
        label: month,
        steps: r(120000, 380000, i * 9 + 30),
        calories: r(42000, 108000, i * 9 + 33),
      }))

    default:
      return []
  }
}

export const TODAY = {
  steps: 8432,
  calories: 2156,
  distanceKm: 6.2,
  activeMinutes: 47,
}
