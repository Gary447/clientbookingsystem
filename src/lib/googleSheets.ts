import { google } from 'googleapis';

export interface SheetRow {
  timestamp: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  bookingDate: string;
  bookingTime: string;
  paymentStatus: string;
}

export async function appendToGoogleSheets(row: SheetRow): Promise<void> {
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID;
  const serviceAccountEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n');

  if (!spreadsheetId || !serviceAccountEmail || !privateKey) {
    console.warn('Google Sheets credentials not configured. Skipping sheet update.');
    return;
  }

  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: serviceAccountEmail,
      private_key: privateKey,
    },
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });

  const sheets = google.sheets({ version: 'v4', auth });

  const values = [
    [
      row.timestamp,
      row.name,
      row.email,
      row.phone,
      row.service,
      row.bookingDate,
      row.bookingTime,
      row.paymentStatus,
    ],
  ];

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: 'Sheet1!A:H',
    valueInputOption: 'USER_ENTERED',
    requestBody: { values },
  });
}
