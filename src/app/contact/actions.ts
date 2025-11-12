
"use server";

import { z } from "zod";

const schema = z.object({
  name: z.string().min(1, { message: "Name is required." }),
  email: z.string().email({ message: "Invalid email address." }),
  phone: z.string().optional(),
  message: z.string().min(1, { message: "Message is required." }),
});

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
    // This is where you would process the data, e.g., send an email,
    // save to a database, etc.
    // For now, we will just log it to the server console to prove it works.
    console.log("New contact form submission:");
    console.log("Name:", parsed.data.name);
    console.log("Email:", parsed.data.email);
    console.log("Phone:", parsed.data.phone);
    console.log("Message:", parsed.data.message);

    return { message: "success" };
  } catch (e) {
    console.error(e);
    return { message: "An error occurred." };
  }
}
