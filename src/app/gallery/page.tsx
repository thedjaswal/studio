import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";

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

const galleryImages = [
    PlaceHolderImages.find((p) => p.id === "gallery-1"),
    PlaceHolderImages.find((p) => p.id === "gallery-2"),
    PlaceHolderImages.find((p) => p.id === "gallery-3"),
    PlaceHolderImages.find((p) => p.id === "gallery-4"),
    PlaceHolderImages.find((p) => p.id === "gallery-5"),
    PlaceHolderImages.find((p) => p.id === "gallery-6"),
    PlaceHolderImages.find((p) => p.id === "gallery-7"),
    PlaceHolderImages.find((p) => p.id === "gallery-8"),
];

export default function GalleryPage() {
  return (
    <div>
      <PageBanner
        title="Our Gallery"
        description="A glimpse into our state-of-the-art facilities and compassionate team."
      />
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              image && (
                <Card key={index} className="overflow-hidden group animate-fade-in-up rounded-lg" style={{animationDelay: `${index * 100}ms`}}>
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
              )
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
