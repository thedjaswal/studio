import Image from "next/image";
import Link from "next/link";
import { doctors } from "@/lib/doctors";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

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

export default function DoctorsPage() {
  return (
    <div>
      <PageBanner
        title="Meet Our Doctors"
        description="Our team of experienced and compassionate medical professionals is dedicated to your health."
      />
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {doctors.map((doctor) => (
              <Card key={doctor.id} className="overflow-hidden text-center rounded-lg group transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                 <Link href={`/doctors/${doctor.id}`}>
                    <div className="overflow-hidden rounded-t-lg">
                    {doctor.images.primary && (
                        <Image
                            src={doctor.images.primary.imageUrl}
                            alt={doctor.images.primary.description}
                            data-ai-hint={doctor.images.primary.imageHint}
                            width={400}
                            height={400}
                            className="w-full h-80 object-cover object-top group-hover:scale-105 transition-transform duration-300"
                        />
                    )}
                    </div>
                    <CardContent className="p-6">
                        <h3 className="text-xl font-bold text-foreground">{doctor.name}</h3>
                        <p className="text-primary">{doctor.specialty}</p>
                        <Button variant="link" className="mt-2">View Profile</Button>
                    </CardContent>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
