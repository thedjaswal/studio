
"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone, MapPin } from "lucide-react";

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

export default function ContactPage() {
  const mapImage = PlaceHolderImages.find((p) => p.id === "contact-map");

  // To embed your own Google Form:
  // 1. Create your form in Google Forms.
  // 2. Click the "Send" button in the top right.
  // 3. Go to the "<>" (Embed) tab.
  // 4. Click "Copy" to get the HTML embed code.
  // 5. Paste the entire <iframe> code here, replacing the placeholder below.
  const googleFormEmbedCode = '<iframe src="https://docs.google.com/forms/d/e/1FAIpQLSc_1J3v-p2-0J_1hJg8gJ1hJg8gJ1hJg8gJ1hJg8gJ1hJg/viewform?embedded=true" width="100%" height="800" frameborder="0" marginheight="0" marginwidth="0">Loading…</iframe>';


  return (
    <div>
        <PageBanner
            title="Contact Us"
            description="We're here to help. Reach out to us with any questions or to schedule an appointment."
        />
        <section className="py-16 md:py-24">
            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Google Form Embed */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Send us a Message</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div dangerouslySetInnerHTML={{ __html: googleFormEmbedCode }} />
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
                                        <p className="text-muted-foreground">123 Health St, Wellness City, 90210</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                <div className="bg-primary/10 p-3 rounded-full"><Phone className="h-6 w-6 text-primary" /></div>
                                    <div>
                                        <h4 className="font-semibold">Phone</h4>
                                        <p className="text-muted-foreground">+1 (234) 567-890</p>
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
                            {mapImage && (
                                <Image
                                src={mapImage.imageUrl}
                                alt={mapImage.description}
                                data-ai-hint={mapImage.imageHint}
                                width={800}
                                height={600}
                                className="w-full h-full object-cover rounded-lg"
                                />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </div>
  );
}
