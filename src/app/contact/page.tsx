
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin } from "lucide-react";
import { FormEvent, useState } from "react";
import { useToast } from "@/hooks/use-toast";

const PageBanner = ({ title, description }: { title: string; description: string }) => (
    <section className="bg-primary/10 py-20">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl font-headline">
          {title}
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          {description}
        </p>
      </div>
    </section>
  );

// The action URL for your Google Form
const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLScRMLa-nNhQV-GCzxzuJiPUy5H3vemTYky1rj1AI6PDSyRJHA/viewform?usp=header";

// The 'name' attributes for your form fields, taken from the Google Form
const NAME_ID = "entry.2005620554";
const EMAIL_ID = "entry.1045781291"; // Reverting to original Email ID as the one provided was for phone
const PHONE_ID = "entry.1166974658";
const MESSAGE_ID = "entry.839337160";

export default function ContactPage() {
    const { toast } = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsSubmitting(true);
        
        const form = event.currentTarget;
        
        // This hidden iframe is a trick to submit the form without navigating away
        const iframe = document.createElement("iframe");
        iframe.name = "hidden_iframe";
        iframe.id = "hidden_iframe";
        iframe.style.display = "none";
        document.body.appendChild(iframe);

        form.target = iframe.name;
        
        // Now we can submit the form
        form.submit();

        // We can't know for sure if it was successful due to cross-origin policies,
        // but we can assume it was and give the user feedback.
        // We'll wait a moment to allow the submission to process.
        iframe.onload = () => {
            setIsSubmitting(false);
            toast({
                title: "Message Sent!",
                description: "Thank you for contacting us. We will get back to you shortly.",
            });
            form.reset();
            document.body.removeChild(iframe);
        }
        
        // Failsafe timeout in case onload doesn't fire
        setTimeout(() => {
            if (document.getElementById("hidden_iframe")){
                setIsSubmitting(false);
                toast({
                    title: "Message Sent!",
                    description: "Thank you for contacting us. We will get back to you shortly.",
                });
                form.reset();
                document.body.removeChild(iframe);
            }
        }, 2000);
    };

  return (
    <div>
        <PageBanner
            title="Contact Us"
            description="We're here to help. Reach out to us with any questions or to schedule an appointment."
        />
        <section className="py-16 md:py-24">
            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-12">
                    <Card>
                        <CardHeader>
                            <CardTitle>Send us a Message</CardTitle>
                        </CardHeader>
                        <CardContent>
                           <form 
                                action={GOOGLE_FORM_URL}
                                method="POST"
                                onSubmit={handleSubmit}
                                className="space-y-6"
                           >
                                <div className="space-y-2">
                                    <Label htmlFor="name">Full Name</Label>
                                    <Input id="name" name={NAME_ID} placeholder="John Doe" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email Address</Label>
                                    <Input id="email" name={EMAIL_ID} type="email" placeholder="you@example.com" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="phone">Phone Number (Optional)</Label>
                                    <Input id="phone" name={PHONE_ID} placeholder="+1 (234) 567-890" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="message">Message</Label>
                                    <Textarea id="message" name={MESSAGE_ID} placeholder="How can we help you today?" rows={5} required />
                                </div>
                                <Button type="submit" className="w-full" disabled={isSubmitting}>
                                    {isSubmitting ? "Sending..." : "Send Message"}
                                </Button>
                           </form>
                        </CardContent>
                    </Card>

                    {/* Contact Info */}
                    <div className="space-y-8">
                        <Card>
                            <CardHeader>
                                <CardTitle>Contact Information</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-start gap-4">
                                    <div className="bg-primary/10 p-3 rounded-full"><MapPin className="h-6 w-6 text-primary" /></div>
                                    <div>
                                        <h4 className="font-semibold">Our Address</h4>
                                        <p className="text-muted-foreground">Shahin Bagh, Jamia Nagar, Okhla, New Delhi 110025</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                <div className="bg-primary/10 p-3 rounded-full"><Phone className="h-6 w-6 text-primary" /></div>
                                    <div>
                                        <h4 className="font-semibold">Phone</h4>
                                        <p className="text-muted-foreground">+91 72890 01150</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                <div className="bg-primary/10 p-3 rounded-full"><Mail className="h-6 w-6 text-primary" /></div>
                                    <div>
                                        <h4 className="font-semibold">Email</h4>
                                        <p className="text-muted-foreground">contact@lifecarest.com</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                        <div className="rounded-lg overflow-hidden shadow-lg h-80">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.8392319293!2d77.06889754726562!3d28.5272803!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x37205b715389640!2sNew%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1680081324785!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen={true}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </div>
  );
}
