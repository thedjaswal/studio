import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Handshake, Target, HeartHandshake } from 'lucide-react';

const PageBanner = ({ title, description }: { title: string; description: string }) => (
  <section className="bg-primary/10 py-20">
    <div className="container mx-auto px-4 text-center">
      <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl font-headline animate-fade-in-down">
        {title}
      </h1>
      <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in-up">
        {description}
      </p>
    </div>
  </section>
);

const coreValues = [
    {
        icon: HeartHandshake,
        title: "Compassion",
        description: "We treat every patient with empathy, respect, and kindness, ensuring a supportive and caring environment."
    },
    {
        icon: Handshake,
        title: "Integrity",
        description: "We uphold the highest standards of professionalism, ethics, and personal responsibility."
    },
    {
        icon: Target,
        title: "Excellence",
        description: "We are committed to achieving the highest level of quality and performance in everything we do."
    }
]

export default function AboutPage() {
  const mainImage = PlaceHolderImages.find((p) => p.id === "about-us-main");
  const missionImage = PlaceHolderImages.find((p) => p.id === "about-us-mission");

  return (
    <div>
      <PageBanner 
        title="About LifeCarest"
        description="Learn more about our commitment to providing exceptional healthcare with a personal touch."
      />

      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-left">
              <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground">Our Story</h2>
              <p className="mt-4 text-muted-foreground text-lg">
                LifeCarest was founded with a simple yet profound vision: to create a healthcare facility where patients are treated like family. We started as a small local clinic and have grown into a leading medical center, but our core values have remained unchanged.
              </p>
              <p className="mt-4 text-muted-foreground">
                Our journey has been one of continuous improvement, embracing innovation while staying true to our commitment to compassionate, patient-centered care. We are proud of our history and excited for the future of healthcare we are building together.
              </p>
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg animate-fade-in-right">
              {mainImage && (
                <Image
                  src={mainImage.imageUrl}
                  alt={mainImage.description}
                  data-ai-hint={mainImage.imageHint}
                  width={1200}
                  height={800}
                  className="w-full h-auto object-cover rounded-lg"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="rounded-lg overflow-hidden shadow-lg md:order-2 animate-fade-in-left">
              {missionImage && (
                <Image
                  src={missionImage.imageUrl}
                  alt={missionImage.description}
                  data-ai-hint={missionImage.imageHint}
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover rounded-lg"
                />
              )}
            </div>
            <div className="md:order-1 animate-fade-in-right">
              <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground">Our Mission & Vision</h2>
              <p className="mt-4 text-muted-foreground text-lg">
                <strong>Our mission</strong> is to provide outstanding medical care that improves the health and well-being of our community. We are dedicated to offering accessible, high-quality healthcare services in a safe and welcoming environment.
              </p>
              <p className="mt-4 text-muted-foreground">
                <strong>Our vision</strong> is to be the most trusted healthcare partner for life, recognized for our clinical excellence, innovative spirit, and deep-rooted compassion.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in-down">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
              Our Core Values
            </h2>
            <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
              The principles that guide every decision we make.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {coreValues.map((value, index) => (
                <Card key={index} className="text-center hover:shadow-xl transition-shadow duration-300 animate-fade-in-up rounded-lg" style={{animationDelay: `${index * 150}ms`}}>
                    <CardHeader>
                        <div className="mx-auto bg-primary/10 rounded-full h-20 w-20 flex items-center justify-center">
                            <value.icon className="h-10 w-10 text-primary" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <CardTitle>{value.title}</CardTitle>
                        <p className="mt-2 text-muted-foreground">{value.description}</p>
                    </CardContent>
                </Card>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
