import Image from "next/image";
import { doctors } from "@/lib/doctors";
import { notFound } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export async function generateStaticParams() {
  return doctors.map((doctor) => ({
    id: doctor.id,
  }));
}

const PageBanner = ({ title, subtitle }: { title: string; subtitle: string }) => (
    <section className="bg-primary/10 py-20">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl font-headline">
          {title}
        </h1>
        <p className="mt-4 text-lg font-semibold text-primary">
          {subtitle}
        </p>
      </div>
    </section>
  );

export default function DoctorProfilePage({ params }: { params: { id: string } }) {
  const doctor = doctors.find((d) => d.id === params.id);

  if (!doctor) {
    notFound();
  }

  return (
    <div>
      <PageBanner title={doctor.name} subtitle={doctor.specialty} />
      
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-12">
                <div className="md:col-span-1">
                    <Card className="overflow-hidden rounded-lg shadow-lg">
                        <Image
                            src={doctor.images.primary.imageUrl}
                            alt={doctor.images.primary.description}
                            data-ai-hint={doctor.images.primary.imageHint}
                            width={400}
                            height={500}
                            className="w-full object-cover object-top"
                        />
                    </Card>
                </div>
                <div className="md:col-span-2">
                    <h2 className="text-3xl font-bold font-headline text-foreground">About {doctor.name}</h2>
                    <p className="mt-4 text-muted-foreground text-lg">{doctor.bio}</p>

                    <h3 className="text-2xl font-bold font-headline text-foreground mt-12">Gallery</h3>
                    <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-4">
                        {doctor.images.gallery.map((image, index) => (
                           <Card key={index} className="overflow-hidden group rounded-lg">
                           <CardContent className="p-0">
                             <div className="aspect-square relative">
                                 <Image
                                     src={image.imageUrl}
                                     alt={image.description}
                                     data-ai-hint={image.imageHint}
                                     fill
                                     className="object-cover transition-transform duration-300 group-hover:scale-105"
                                 />
                             </div>
                           </CardContent>
                         </Card>
                        ))}
                    </div>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
}
