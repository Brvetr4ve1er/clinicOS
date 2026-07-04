/**
 * Thin re-export wrapper around `@/lib/utils/hours` so consumers in the
 * data layer have a single import path. Add domain-specific helpers here
 * (closure exceptions, holiday overrides) without touching the base utility.
 */

export {
  isOpenNow,
  getHoursForDay,
  getAllHours,
  getGroupedHoursSummary,
  getSchemaOpeningHours,
} from "@/lib/utils/hours";
export { HOURS, type DayKey } from "@/lib/constants";
