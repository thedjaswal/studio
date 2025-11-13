
"use client";

import { useActionState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { submitContactForm } from "@/app/contact/actions";
import { AppointmentModalTrigger } from "@/components/appointment-modal";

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

function SubmitButton() {
    return (
        <Button type="submit" className="w-full">
            Send Message
        </Button>
    );
}

export default function ContactPage() {
    const { toast } = useToast();
    const formRef = useRef<HTMLFormElement>(null);
    const [state, formAction] = useActionState(submitContactForm, { message: "" });

    useEffect(() => {
        if (state.message === "success") {
            toast({
                title: "Message Sent!",
                description: "Thank you for contacting us. We will get back to you shortly.",
            });
            formRef.current?.reset();
        } else if (state.message && state.message !== "") {
            toast({
                title: "Error",
                description: state.message,
                variant: "destructive",
            });
        }
    }, [state, toast]);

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
                                ref={formRef}
                                action={formAction}
                                className="space-y-6"
                           >
                                <div className="space-y-2">
                                    <Label htmlFor="name">Full Name</Label>
                                    <Input id="name" name="name" placeholder="John Doe" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email Address</Label>
                                    <Input id="email" name="email" type="email" placeholder="you@example.com" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="phone">Phone Number (Optional)</Label>
                                    <Input id="phone" name="phone" placeholder="+1 (234) 567-890" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="message">Message</Label>
                                    <Textarea id="message" name="message" placeholder="How can we help you today?" rows={5} required />
                                </div>
                               <SubmitButton />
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
                        <Card>
                            <CardHeader>
                                <CardTitle>Schedule an Appointment</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground mb-4">Click the button below to open the appointment request form.</p>
                                <AppointmentModalTrigger>
                                    <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Make an Appointment</Button>
                                </AppointmentModalTrigger>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </section>
        <section className="pb-16 md:pb-24">
            <div className="container mx-auto px-4">
                <Card className="overflow-hidden">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.148113253755!2d77.29124437549887!3d28.56525167570494!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce402be469f3d%3A0x296541f53481284!2sShaheen%20Bagh%2C%20Jamia%20Nagar%2C%20Okhla%2C%20New%20Delhi%2C%20Delhi%20110025%2C%20India!5e0!3m2!1sen!2sus!4v1727768407421!5m2!1sen!2sus"
                        width="100%"
                        height="450"
                        style={{ border: 0 }}
                        allowFullScreen={true}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="LifeCarest Location"
                    ></iframe>
                </Card>
            </div>
        </section>
    </div>
  );
}
