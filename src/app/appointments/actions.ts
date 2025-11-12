
"use server";

import { z } from "zod";
import fs from "fs/promises";
import path from "path";
import Papa from "papaparse";

const schema = z.object({
  name: z.string().min(1, { message: "Name is required." }),
  email: z.string().email({ message: "Invalid email address." }),
  phone: z.string().optional(),
  date: z.string().optional(),
  message: z.string().min(1, { message: "Message is required." }),
});

const appointmentsFilePath = path.join(process.cwd(), "data", "appointments.csv");

async function ensureDataDirExists() {
    try {
        await fs.access(path.dirname(appointmentsFilePath));
    } catch (error) {
        await fs.mkdir(path.dirname(appointmentsFilePath), { recursive: true });
    }
}

export async function submitAppointmentForm(prevState: any, formData: FormData) {
  const parsed = schema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    date: formData.get("date"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    const errorMessages = parsed.error.issues.map(issue => issue.message).join(' ');
    return { message: errorMessages || "Invalid form data." };
  }

  try {
    await ensureDataDirExists();
    
    const newSubmission = {
        ...parsed.data,
        timestamp: new Date().toISOString(),
        type: "Appointment",
    };

    let fileContent = "";
    try {
        fileContent = await fs.readFile(appointmentsFilePath, 'utf8');
    } catch (e) {
        // File doesn't exist, will be created
    }

    const fileExistsAndHasContent = fileContent.trim().length > 0;

    const csvData = Papa.unparse([newSubmission], {
        header: !fileExistsAndHasContent,
        columns: ["timestamp", "name", "email", "phone", "date", "message", "type"]
    });

    await fs.appendFile(appointmentsFilePath, (fileExistsAndHasContent ? "\n" : "") + csvData);

    return { message: "success" };
  } catch (e) {
    console.error(e);
    return { message: "An error occurred while saving the appointment." };
  }
}
