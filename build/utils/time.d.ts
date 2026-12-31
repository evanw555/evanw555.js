export declare function sleep(milliseconds: number): Promise<void>;
/**
 * @returns e.g. "12/25/2020"
 */
export declare function getTodayDateString(): string;
/**
 * @param date input date
 * @returns e.g. "12/25/2020"
 */
export declare function toDateString(date: Date | number | string): string;
/**
 * @param date input date
 * @returns e.g. "12/25"
 */
export declare function toCalendarDate(date: Date | number | string): string;
/**
 * @returns The current date-time plus 24 hours
 */
export declare function getTomorrow(): Date;
/**
 * Given two dates, returns true if they're on the same day-of-the-year.
 * This means the month and day-of-the-month are matching, but the year can be anything.
 * If either are null or undefined, then it returns false by default.
 * @param a First date (or unix timestamp)
 * @param b Second date (or unix timestamp)
 * @returns True if these two dates are on the same day-of-the-year
 */
export declare function isSameDayOfYear(a: Date | number | string | null | undefined, b: Date | number | string | null | undefined): boolean;
/**
 * Given two dates, returns true if they're on the same day.
 * If either are null or undefined, then it returns false by default.
 * @param a First date (or unix timestamp)
 * @param b Second date (or unix timestamp)
 * @returns True if these two dates are on the same day
 */
export declare function isSameDay(a: Date | number | string | null | undefined, b: Date | number | string | null | undefined): boolean;
/**
 * Given some date, returns true if it's today.
 * @param date Date (or unix timestamp)
 * @returns True if the provided date is today
 */
export declare function isToday(date: Date | number | null | undefined): boolean;
/**
 * Given some date, returns true if it's tomorrow.
 * @param date Date (or unix timestamp)
 * @returns True if the provided date is tomorrow
 */
export declare function isTomorrow(date: Date | number | null | undefined): boolean;
/**
 * Given some date, returns true if it falls on the day after tomorrow.
 * @param date Date (or unix timestamp)
 * @returns True if the provided date is the day after tomorrow
 */
export declare function isDayAfterTomorrow(date: Date | number | null | undefined): boolean;
/**
 * Given some date, returns true if it's some time in the past.
 * @param date Date (or unix timestamp)
 * @returns True if the provided date is in the past
 */
export declare function isPast(date: Date | number | null | undefined): boolean;
/**
 * Given some date, returns true if it's some time in the future.
 * @param date Date (or unix timestamp)
 * @returns True if the provided date is in the future
 */
export declare function isFuture(date: Date | number | null | undefined): boolean;
/**
 * Gets the number of milliseconds between the provided dates, date strings, or timestamps.
 * @param start date (or date string, or Unix timestamp)
 * @param end date (or date string, or Unix timestamp)
 * @returns number of milliseconds between those dates
 */
export declare function getTimeBetween(start: Date | number | string, end: Date | number | string): number;
/**
 * Gets the number of milliseconds since the provided date, date string, or timestamp.
 * @param start date (or date string, or Unix timestamp)
 * @returns number of milliseconds since that date
 */
export declare function getTimeSince(date: Date | number | string): number;
/**
 * Gets the number of milliseconds until the provided date, date string, or timestamp.
 * @param end date (or date string, or Unix timestamp)
 * @returns number of milliseconds until that date
 */
export declare function getTimeUntil(end: Date | number | string): number;
/**
 * Gets the number of days between the provided dates or date strings (e.g. 1/20/2022)
 * @param start date (or date string, or Unix timestamp)
 * @param end date (or date string, or Unix timestamp)
 * @returns number of days between those dates
 */
export declare function getNumberOfDaysBetween(start: Date | number | string, end: Date | number | string): number;
/**
 * Gets the number of days since the provided date or date string (e.g. 1/20/2022)
 * @param start date (or date string, or Unix timestamp)
 * @returns number of days since that date
 */
export declare function getNumberOfDaysSince(date: Date | number | string): number;
/**
 * Gets the number of days until the provided date or date string (e.g. 1/20/2022)
 * @param end date (or date string, or Unix timestamp)
 * @returns number of days until that date
 */
export declare function getNumberOfDaysUntil(end: Date | number | string): number;
/**
 * Computes a date between the two provided dates, as specified by the optional "along" factor.
 * If the user wants a date 0.5 "along", it will return a date exactly halfway between the two.
 * If the user wants a date 0.25 "along", it will return a date a quarter of the way between the two.
 * @param start the min date
 * @param end the max date
 * @param along the "along" factor specifying where the "between" point is (defaults to 0.5)
 * @returns a date between the provided dates
 */
export declare function getDateBetween(start: Date, end: Date, along?: number): Date;
/**
 * Gets a random date between the two provided dates, with an optional Bates distribution.
 * @param start the min date
 * @param end the max date
 * @param options.minAlong min "along" factor where the "between" point can be (defaults to 0)
 * @param options.maxAlong max "along" factor where the "between" point can be (defaults to 1)
 * @param options.bates Bates distribution value (defaults to 1)
 * @returns a date between the provided dates
 */
export declare function getRandomDateBetween(start: Date, end: Date, options?: {
    minAlong?: number;
    maxAlong?: number;
    bates?: number;
}): Date;
/**
 * @returns The current 24-hour time in the "HH:MM" format (e.g. "06:30", "17:14")
 */
export declare function getClockTime(): string;
/**
 * @param date input date
 * @returns The 12-hour time of the date (e.g. "5:40 PM")
 */
export declare function toTimeString(date: Date): string;
/**
 * @param date input date
 * @returns The day of the week (e.g. "Tuesday")
 */
export declare function getDayOfWeekName(date: Date): string;
/**
 * @param date input date
 * @returns The month (e.g. "February")
 */
export declare function getMonthName(date: Date): string;
/**
 * For some duration value, return an English expression representing that duration.
 * @param milliseconds the duration in milliseconds
 * @returns a phrase representing the provided duration
 */
export declare function getDurationString(milliseconds: number): string;
/**
 * For some duration value, return a succint string representation of that exact duration.
 *
 * TODO: Should we show ms?
 *
 * @param milliseconds the duration in milliseconds
 * @returns a string representing the precise time in a succint format (without ms)
 */
export declare function getPreciseDurationString(milliseconds: number, options?: {
    verbose?: boolean;
    depth?: number;
}): string;
/**
 * Creates a human-readable representation of the given date compared to right now.
 * (e.g. "5:40 PM", "tomorrow at 5:40 PM", "Tuesday at 5:40 PM", "12/25/2020 at 5:40 PM")
 */
export declare function getRelativeDateTimeString(date: Date): string;
//# sourceMappingURL=time.d.ts.map