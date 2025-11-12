
"use server";

import { z } from "zod";
import fs from "fs/promises";
import path from "path";
import Papa from "papaparse";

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

export async function submitContactForm(prevState: any, formData: FormData) {
  const parsed = schema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return { message: "Invalid form data." };
  }

  try {
    await ensureDataDirExists();
    
    const newSubmission = {
        ...parsed.data,
        submissionDate: new Date().toISOString().split('T')[0] // YYYY-MM-DD
    };

    let fileContent = "";
    try {
        fileContent = await fs.readFile(submissionsFilePath, 'utf8');
    } catch (e) {
        // File doesn't exist, will be created
    }

    const fileExistsAndHasContent = fileContent.trim().length > 0;

    const csvData = Papa.unparse([newSubmission], {
        header: !fileExistsAndHasContent,
        columns: ["submissionDate", "name", "email", "phone", "message"]
    });

    await fs.appendFile(submissionsFilePath, (fileExistsAndHasContent ? "\n" : "") + csvData);

    return { message: "success" };
  } catch (e) {
    console.error(e);
    return { message: "An error occurred while saving the submission." };
  }
}
