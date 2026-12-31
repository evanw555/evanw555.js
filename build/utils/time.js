"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRelativeDateTimeString = exports.getPreciseDurationString = exports.getDurationString = exports.getMonthName = exports.getDayOfWeekName = exports.toTimeString = exports.getClockTime = exports.getRandomDateBetween = exports.getDateBetween = exports.getNumberOfDaysUntil = exports.getNumberOfDaysSince = exports.getNumberOfDaysBetween = exports.getTimeUntil = exports.getTimeSince = exports.getTimeBetween = exports.isFuture = exports.isPast = exports.isDayAfterTomorrow = exports.isTomorrow = exports.isToday = exports.isSameDay = exports.isSameDayOfYear = exports.getTomorrow = exports.toCalendarDate = exports.toDateString = exports.getTodayDateString = exports.sleep = void 0;
const misc_1 = require("./misc");
const random_1 = require("./random");
const text_1 = require("./text");
function sleep(milliseconds) {
    return new Promise(r => setTimeout(r, milliseconds));
}
exports.sleep = sleep;
/**
 * @returns e.g. "12/25/2020"
 */
function getTodayDateString() {
    return toDateString(new Date());
}
exports.getTodayDateString = getTodayDateString;
/**
 * @param date input date
 * @returns e.g. "12/25/2020"
 */
function toDateString(date) {
    const d = new Date(date);
    return `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()}`;
}
exports.toDateString = toDateString;
/**
 * @param date input date
 * @returns e.g. "12/25"
 */
function toCalendarDate(date) {
    const d = new Date(date);
    return `${d.getMonth() + 1}/${d.getDate()}`;
}
exports.toCalendarDate = toCalendarDate;
/**
 * @returns The current date-time plus 24 hours
 */
function getTomorrow() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow;
}
exports.getTomorrow = getTomorrow;
/**
 * Given two dates, returns true if they're on the same day-of-the-year.
 * This means the month and day-of-the-month are matching, but the year can be anything.
 * If either are null or undefined, then it returns false by default.
 * @param a First date (or unix timestamp)
 * @param b Second date (or unix timestamp)
 * @returns True if these two dates are on the same day-of-the-year
 */
function isSameDayOfYear(a, b) {
    if (a === null || a === undefined || b === null || b === undefined) {
        return false;
    }
    const d1 = new Date(a);
    const d2 = new Date(b);
    return d1.getMonth() === d2.getMonth() && d1.getDate() === d2.getDate();
}
exports.isSameDayOfYear = isSameDayOfYear;
/**
 * Given two dates, returns true if they're on the same day.
 * If either are null or undefined, then it returns false by default.
 * @param a First date (or unix timestamp)
 * @param b Second date (or unix timestamp)
 * @returns True if these two dates are on the same day
 */
function isSameDay(a, b) {
    if (a === null || a === undefined || b === null || b === undefined) {
        return false;
    }
    const d1 = new Date(a);
    const d2 = new Date(b);
    return d1.getFullYear() === d2.getFullYear() && d1.getMonth() === d2.getMonth() && d1.getDate() === d2.getDate();
}
exports.isSameDay = isSameDay;
/**
 * Given some date, returns true if it's today.
 * @param date Date (or unix timestamp)
 * @returns True if the provided date is today
 */
function isToday(date) {
    return isSameDay(date, new Date());
}
exports.isToday = isToday;
/**
 * Given some date, returns true if it's tomorrow.
 * @param date Date (or unix timestamp)
 * @returns True if the provided date is tomorrow
 */
function isTomorrow(date) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return isSameDay(date, tomorrow);
}
exports.isTomorrow = isTomorrow;
/**
 * Given some date, returns true if it falls on the day after tomorrow.
 * @param date Date (or unix timestamp)
 * @returns True if the provided date is the day after tomorrow
 */
function isDayAfterTomorrow(date) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 2);
    return isSameDay(date, tomorrow);
}
exports.isDayAfterTomorrow = isDayAfterTomorrow;
/**
 * Given some date, returns true if it's some time in the past.
 * @param date Date (or unix timestamp)
 * @returns True if the provided date is in the past
 */
function isPast(date) {
    if (date === null || date === undefined) {
        return false;
    }
    const d = new Date(date);
    return d.getTime() < new Date().getTime();
}
exports.isPast = isPast;
/**
 * Given some date, returns true if it's some time in the future.
 * @param date Date (or unix timestamp)
 * @returns True if the provided date is in the future
 */
function isFuture(date) {
    if (date === null || date === undefined) {
        return false;
    }
    const d = new Date(date);
    return d.getTime() > new Date().getTime();
}
exports.isFuture = isFuture;
/**
 * Gets the number of milliseconds between the provided dates, date strings, or timestamps.
 * @param start date (or date string, or Unix timestamp)
 * @param end date (or date string, or Unix timestamp)
 * @returns number of milliseconds between those dates
 */
function getTimeBetween(start, end) {
    const startDate = new Date(start);
    const endDate = new Date(end);
    return endDate.getTime() - startDate.getTime();
}
exports.getTimeBetween = getTimeBetween;
/**
 * Gets the number of milliseconds since the provided date, date string, or timestamp.
 * @param start date (or date string, or Unix timestamp)
 * @returns number of milliseconds since that date
 */
function getTimeSince(date) {
    return getTimeBetween(date, new Date());
}
exports.getTimeSince = getTimeSince;
/**
 * Gets the number of milliseconds until the provided date, date string, or timestamp.
 * @param end date (or date string, or Unix timestamp)
 * @returns number of milliseconds until that date
 */
function getTimeUntil(end) {
    return getTimeBetween(new Date(), end);
}
exports.getTimeUntil = getTimeUntil;
/**
 * Gets the number of days between the provided dates or date strings (e.g. 1/20/2022)
 * @param start date (or date string, or Unix timestamp)
 * @param end date (or date string, or Unix timestamp)
 * @returns number of days between those dates
 */
function getNumberOfDaysBetween(start, end) {
    return Math.round(getTimeBetween(start, end) / (1000 * 60 * 60 * 24));
}
exports.getNumberOfDaysBetween = getNumberOfDaysBetween;
/**
 * Gets the number of days since the provided date or date string (e.g. 1/20/2022)
 * @param start date (or date string, or Unix timestamp)
 * @returns number of days since that date
 */
function getNumberOfDaysSince(date) {
    return getNumberOfDaysBetween(date, new Date());
}
exports.getNumberOfDaysSince = getNumberOfDaysSince;
/**
 * Gets the number of days until the provided date or date string (e.g. 1/20/2022)
 * @param end date (or date string, or Unix timestamp)
 * @returns number of days until that date
 */
function getNumberOfDaysUntil(end) {
    return getNumberOfDaysBetween(new Date(), end);
}
exports.getNumberOfDaysUntil = getNumberOfDaysUntil;
/**
 * Computes a date between the two provided dates, as specified by the optional "along" factor.
 * If the user wants a date 0.5 "along", it will return a date exactly halfway between the two.
 * If the user wants a date 0.25 "along", it will return a date a quarter of the way between the two.
 * @param start the min date
 * @param end the max date
 * @param along the "along" factor specifying where the "between" point is (defaults to 0.5)
 * @returns a date between the provided dates
 */
function getDateBetween(start, end, along = 0.5) {
    return new Date((0, misc_1.getNumberBetween)(start.getTime(), end.getTime(), along));
}
exports.getDateBetween = getDateBetween;
/**
 * Gets a random date between the two provided dates, with an optional Bates distribution.
 * @param start the min date
 * @param end the max date
 * @param options.minAlong min "along" factor where the "between" point can be (defaults to 0)
 * @param options.maxAlong max "along" factor where the "between" point can be (defaults to 1)
 * @param options.bates Bates distribution value (defaults to 1)
 * @returns a date between the provided dates
 */
function getRandomDateBetween(start, end, options) {
    var _a, _b, _c;
    const minAlong = (_a = options === null || options === void 0 ? void 0 : options.minAlong) !== null && _a !== void 0 ? _a : 0;
    const maxAlong = (_b = options === null || options === void 0 ? void 0 : options.maxAlong) !== null && _b !== void 0 ? _b : 1;
    const bates = (_c = options === null || options === void 0 ? void 0 : options.bates) !== null && _c !== void 0 ? _c : 1;
    const loTime = (0, misc_1.getNumberBetween)(start.getTime(), end.getTime(), minAlong);
    const hiTime = (0, misc_1.getNumberBetween)(start.getTime(), end.getTime(), maxAlong);
    return new Date((0, random_1.randInt)(loTime, hiTime, bates));
}
exports.getRandomDateBetween = getRandomDateBetween;
/**
 * @returns The current 24-hour time in the "HH:MM" format (e.g. "06:30", "17:14")
 */
function getClockTime() {
    const now = new Date();
    return now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' });
}
exports.getClockTime = getClockTime;
/**
 * @param date input date
 * @returns The 12-hour time of the date (e.g. "5:40 PM")
 */
function toTimeString(date) {
    return date.toLocaleTimeString('en-US', { hour12: true, timeStyle: 'short' });
}
exports.toTimeString = toTimeString;
/**
 * @param date input date
 * @returns The day of the week (e.g. "Tuesday")
 */
function getDayOfWeekName(date) {
    const weekday = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return weekday[date.getDay()];
}
exports.getDayOfWeekName = getDayOfWeekName;
/**
 * @param date input date
 * @returns The month (e.g. "February")
 */
function getMonthName(date) {
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const monthName = monthNames[date.getMonth()];
    return monthName;
}
exports.getMonthName = getMonthName;
/**
 * For some duration value, return an English expression representing that duration.
 * @param milliseconds the duration in milliseconds
 * @returns a phrase representing the provided duration
 */
function getDurationString(milliseconds) {
    if (milliseconds === 0) {
        return 'no time at all';
    }
    if (milliseconds === 1) {
        return '1 millisecond';
    }
    if (milliseconds < 1000) {
        return `${milliseconds} milliseconds`;
    }
    const seconds = Math.floor(milliseconds / 1000);
    if (seconds === 1) {
        return '1 second';
    }
    if (seconds < 60) {
        return `${seconds} seconds`;
    }
    const minutes = Math.floor(seconds / 60);
    if (minutes === 1) {
        return '1 minute';
    }
    if (minutes < 60) {
        return `${minutes} minutes`;
    }
    const hours = Math.floor(minutes / 60);
    if (hours === 1) {
        return '1 hour';
    }
    if (hours < 48) {
        return `${hours} hours`;
    }
    const days = Math.floor(hours / 24);
    return `${days} days`;
}
exports.getDurationString = getDurationString;
/**
 * For some duration value, return a succint string representation of that exact duration.
 *
 * TODO: Should we show ms?
 *
 * @param milliseconds the duration in milliseconds
 * @returns a string representing the precise time in a succint format (without ms)
 */
function getPreciseDurationString(milliseconds, options) {
    var _a, _b;
    const VERBOSE = (_a = options === null || options === void 0 ? void 0 : options.verbose) !== null && _a !== void 0 ? _a : false;
    if (milliseconds < 1000) {
        return VERBOSE ? '0 seconds' : '0s';
    }
    const result = [];
    const seconds = Math.floor(milliseconds / 1000);
    const modSeconds = seconds % 60;
    if (modSeconds !== 0) {
        result.unshift(`${modSeconds}${VERBOSE ? ` second${(0, text_1.s)(modSeconds)}` : 's'}`);
    }
    const minutes = Math.floor(seconds / 60);
    const modMinutes = minutes % 60;
    if (modMinutes !== 0) {
        result.unshift(`${modMinutes}${VERBOSE ? ` minute${(0, text_1.s)(modMinutes)}` : 'm'}`);
    }
    const hours = Math.floor(minutes / 60);
    const modHours = hours % 24;
    if (modHours !== 0) {
        result.unshift(`${modHours}${VERBOSE ? ` hour${(0, text_1.s)(modHours)}` : 'h'}`);
    }
    const days = Math.floor(hours / 24);
    const modDays = days % 7;
    if (modDays !== 0) {
        result.unshift(`${modDays}${VERBOSE ? ` day${(0, text_1.s)(modDays)}` : 'd'}`);
    }
    const weeks = Math.floor(days / 7);
    if (weeks !== 0) {
        result.unshift(`${weeks}${VERBOSE ? ` week${(0, text_1.s)(weeks)}` : 'w'}`);
    }
    const final = result.slice(0, (_b = options === null || options === void 0 ? void 0 : options.depth) !== null && _b !== void 0 ? _b : result.length);
    return VERBOSE ? (0, misc_1.naturalJoin)(final) : final.join('');
}
exports.getPreciseDurationString = getPreciseDurationString;
/**
 * Creates a human-readable representation of the given date compared to right now.
 * (e.g. "5:40 PM", "tomorrow at 5:40 PM", "Tuesday at 5:40 PM", "12/25/2020 at 5:40 PM")
 */
function getRelativeDateTimeString(date) {
    const now = new Date();
    // If the provided date is in the past, show something dumb
    if (date.getTime() < now.getTime()) {
        return 'in the past';
    }
    // If the provided date is more than a week away (or in a different month), render the whole date (to keep things simple)
    const daysUntilDate = (date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
    if (daysUntilDate >= 6 || now.getMonth() !== date.getMonth()) {
        return `${toDateString(date)} at ${toTimeString(date)}`;
    }
    // If the provided date is today, render only the time
    if (now.getDate() === date.getDate()) {
        return toTimeString(date);
    }
    // If the provided date is tomorrow, render it as such
    if (date.getDate() === now.getDate() + 1) {
        return `tomorrow at ${toTimeString(date)}`;
    }
    // Otherwise, render the DOW
    return `${getDayOfWeekName(date)} at ${toTimeString(date)}`;
}
exports.getRelativeDateTimeString = getRelativeDateTimeString;
//# sourceMappingURL=time.js.map