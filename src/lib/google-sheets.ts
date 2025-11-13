
import { google } from 'googleapis';

async function getGoogleSheetsClient() {
    const serviceAccountEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
    const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n');

    if (!serviceAccountEmail || !privateKey) {
        console.warn("Google Sheets credentials are not set in environment variables. Skipping sheet update.");
        return null;
    }

    const auth = new google.auth.GoogleAuth({
        credentials: {
            client_email: serviceAccountEmail,
            private_key: privateKey,
        },
        scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const authClient = await auth.getClient();
    return google.sheets({ version: 'v4', auth: authClient });
}

type SubmissionData = {
    timestamp: string;
    name: string;
    email: string;
    phone?: string;
    date?: string;
    message: string;
    type: string;
};

export async function appendToSheet(data: SubmissionData) {
    const sheets = await getGoogleSheetsClient();
    const sheetId = process.env.GOOGLE_SHEET_ID;

    if (!sheets || !sheetId) {
        return;
    }
    
    // Assumes the sheet has headers: Timestamp, Name, Email, Phone, Preferred Date, Message, Type
    const values = [
        [
            data.timestamp,
            data.name,
            data.email,
            data.phone || 'N/A',
            data.date || 'N/A',
            data.message,
            data.type,
        ],
    ];

    try {
        await sheets.spreadsheets.values.append({
            spreadsheetId: sheetId,
            range: 'Sheet1!A1', // Assumes data is appended to the first sheet
            valueInputOption: 'USER_ENTERED',
            requestBody: {
                values,
            },
        });
    } catch (error) {
        console.error('Error appending to Google Sheet:', error);
    }
}
