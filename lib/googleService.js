import "server-only";

import { google } from "googleapis";
import { requireServiceKey } from "./serviceKey";

const GOOGLE_SCOPES = [
  "https://www.googleapis.com/auth/spreadsheets",
  "https://www.googleapis.com/auth/calendar"
];

let authClientPromise;

function getServiceAccountCredentials() {
  const rawGoogleKey =
    process.env.GOOGLE_SERVICE_KEY || process.env.GOOGLE_SERVICE_KEY_BASE64;

  return requireServiceKey(rawGoogleKey, "GOOGLE_SERVICE_KEY");
}

async function getAuthClient() {
  if (!authClientPromise) {
    const credentials = getServiceAccountCredentials();
    authClientPromise = new google.auth.GoogleAuth({
      credentials,
      scopes: GOOGLE_SCOPES
    }).getClient();
  }

  return authClientPromise;
}

async function getSheetsClient() {
  const auth = await getAuthClient();
  return google.sheets({ version: "v4", auth });
}

async function getCalendarClient() {
  const auth = await getAuthClient();
  return google.calendar({ version: "v3", auth });
}

export async function appendRowToSheet({
  spreadsheetId = process.env.GOOGLE_SHEET_ID,
  range = process.env.GOOGLE_SHEET_BOOKINGS_RANGE || "Bookings!A:Z",
  values,
  valueInputOption = "RAW"
}) {
  if (!spreadsheetId) {
    throw new Error("GOOGLE_SHEET_ID is required.");
  }

  if (!Array.isArray(values) || values.length === 0) {
    throw new Error("appendRowToSheet requires a non-empty values array.");
  }

  const sheets = await getSheetsClient();
  const normalizedValues = Array.isArray(values[0]) ? values : [values];

  const response = await sheets.spreadsheets.values.append({
    spreadsheetId,
    range,
    valueInputOption,
    insertDataOption: "INSERT_ROWS",
    requestBody: {
      values: normalizedValues
    }
  });

  return response.data;
}

export async function getRowsFromSheet({
  spreadsheetId = process.env.GOOGLE_SHEET_ID,
  range = process.env.GOOGLE_SHEET_BOOKINGS_RANGE || "Bookings!A:Z"
} = {}) {
  if (!spreadsheetId) {
    throw new Error("GOOGLE_SHEET_ID is required.");
  }

  const sheets = await getSheetsClient();
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range
  });

  return response.data.values || [];
}

export async function addEventToCalendar({
  calendarId = process.env.GOOGLE_CALENDAR_ID,
  summary,
  description = "",
  location = "",
  startDateTime,
  endDateTime,
  timeZone = process.env.GOOGLE_TIME_ZONE || "Asia/Bangkok"
}) {
  if (!calendarId) {
    throw new Error("GOOGLE_CALENDAR_ID is required.");
  }

  if (!summary || !startDateTime || !endDateTime) {
    throw new Error(
      "addEventToCalendar requires summary, startDateTime, and endDateTime."
    );
  }

  const calendar = await getCalendarClient();
  const response = await calendar.events.insert({
    calendarId,
    requestBody: {
      summary,
      description,
      location,
      start: {
        dateTime: startDateTime,
        timeZone
      },
      end: {
        dateTime: endDateTime,
        timeZone
      }
    }
  });

  return response.data;
}
