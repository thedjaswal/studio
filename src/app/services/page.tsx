import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  HeartPulse,
  Stethoscope,
  BrainCircuit,
  Smile,
  Baby,
  Bone,
} from "lucide-react";

const services = [
  {
    icon: HeartPulse,
    title: "Cardiology",
    description: "Our Cardiology department offers advanced diagnostic services and treatments for heart conditions. We focus on prevention, diagnosis, and management of cardiovascular diseases with a patient-centered approach.",
    image: PlaceHolderImages.find(p => p.id === "service-cardiology"),
  },
  {
    icon: Smile,
    title: "Dental Care",
    description: "From routine check-ups to advanced cosmetic dentistry, our dental team provides comprehensive care to ensure your oral health. We use the latest technology for a comfortable and effective experience.",
    image: PlaceHolderImages.find(p => p.id === "service-dental"),
  },
  {
    icon: BrainCircuit,
    title: "Neurology",
    description: "We provide expert diagnosis and treatment for a wide range of neurological disorders affecting the brain, spinal cord, and nerves. Our team is dedicated to improving your quality of life.",
    image: PlaceHolderImages.find(p => p.id === "service-neurology"),
  },
  {
    icon: Baby,
    title: "Pediatrics",
    description: "Our pediatricians offer compassionate and comprehensive care for your little ones, from infancy through adolescence. We partner with parents to ensure children grow up healthy and strong.",
    image: PlaceHolderImages.find(p => p.id === "service-pediatrics"),
  },
  {
    icon: Bone,
    title: "Orthopedics",
    description: "Specializing in the diagnosis and treatment of injuries and diseases of the musculoskeletal system, including bones, joints, ligaments, tendons, and muscles. We help you get back in motion.",
    image: PlaceHolderImages.find(p => p.id === "service-orthopedics"),
  },
  {
    icon: Stethoscope,
    title: "Therapeutics",
    description: "Our therapeutic services, including physical and occupational therapy, are designed to help you recover from injury, manage chronic conditions, and regain independence in your daily life.",
    image: PlaceHolderImages.find(p => p.id === "service-therapeutics"),
  },
];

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

export default function ServicesPage() {
  return (
    <div>
      <PageBanner
        title="Our Medical Services"
        description="Comprehensive and compassionate care across a wide range of specialties. Explore how we can help you."
      />
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="flex flex-col overflow-hidden hover:shadow-xl transition-shadow duration-300 animate-fade-in-up rounded-lg" style={{animationDelay: `${index * 150}ms`}}>
                {service.image && (
                  <div className="aspect-video relative">
                    <Image
                      src={service.image.imageUrl}
                      alt={service.image.description}
                      data-ai-hint={service.image.imageHint}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <div className="bg-primary/10 rounded-full h-12 w-12 flex items-center justify-center flex-shrink-0">
                            <service.icon className="h-6 w-6 text-primary" />
                        </div>
                        <CardTitle>{service.title}</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription>{service.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
