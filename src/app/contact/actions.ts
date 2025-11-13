
"use server";

import { z } from "zod";
import fs from "fs/promises";
import path from "path";
import Papa from "papaparse";
import { appendToSheet } from "@/lib/google-sheets";

const schema = z.object({
  name: z.string().min(1, { message: "Name is required." }),
  email: z.string().email({ message: "Invalid email address." }),
  phone: z.string().optional(),
  message: z.string().min(1, { message: "Message is required." }),
});

const submissionsFilePath = path.join(process.cwd(), "data", "submissions.csv");

async function ensureDataDirExists() {
    try {
        await fs.access(path.dirname(submissionsFilePath));
    } catch (error) {
        await fs.mkdir(path.dirname(submissionsFilePath), { recursive: true });
    }
}

export async function submitContact(data: {
    name: string;
    email: string;
    phone?: string;
    message: string;
}) {
    const parsed = schema.safeParse(data);

    if (!parsed.success) {
        const errorMessages = parsed.error.issues.map(issue => issue.message).join(' ');
        return { message: errorMessages || "Invalid form data." };
    }

    const newSubmission = {
        ...parsed.data,
        timestamp: new Date().toISOString(),
        type: "Contact"
    };

    try {
        await appendToSheet(newSubmission);
    } catch (e) {
        console.error("Failed to append to Google Sheet", e);
    }

    try {
        await ensureDataDirExists();
        let fileContent = "";
        try {
            fileContent = await fs.readFile(submissionsFilePath, 'utf8');
        } catch (e) {
            // File doesn't exist, will be created
        }

        const fileExistsAndHasContent = fileContent.trim().length > 0;
        const csvData = Papa.unparse([newSubmission], {
            header: !fileExistsAndHasContent,
            columns: ["timestamp", "name", "email", "phone", "message", "type"]
        });

        await fs.appendFile(submissionsFilePath, (fileExistsAndHasContent ? "\n" : "") + csvData);
        return { message: "success" };
    } catch (e) {
        console.error(e);
        return { message: "An error occurred while saving the submission." };
    }
}


export async function submitContactForm(prevState: any, formData: FormData) {
    const data = {
        name: formData.get("name") as string,
        email: formData.get("email") as string,
        phone: formData.get("phone") as string,
        message: formData.get("message") as string,
    };
    return submitContact(data);
}
