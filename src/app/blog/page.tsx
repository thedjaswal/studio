import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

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

const blogPosts = [
  {
    id: 1,
    title: "The Future of Personalized Medicine",
    category: "Healthcare Innovation",
    author: "Dr. Emily Carter",
    authorAvatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
    date: "July 15, 2024",
    excerpt: "Personalized medicine is revolutionizing the way we treat diseases. By tailoring medical treatment to the individual characteristics of each patient, we can achieve better outcomes and reduce side effects...",
    image: PlaceHolderImages.find((p) => p.id === "blog-1"),
  },
  {
    id: 2,
    title: "7 Tips for a Heart-Healthy Lifestyle",
    category: "Wellness",
    author: "Dr. Ben Adams",
    authorAvatar: "https://i.pravatar.cc/150?u=a042581f4e29026704e",
    date: "July 10, 2024",
    excerpt: "Maintaining a healthy heart is crucial for overall well-being. In this post, we share seven practical tips that you can incorporate into your daily routine to improve your cardiovascular health.",
    image: PlaceHolderImages.find((p) => p.id === "blog-2"),
  },
  {
    id: 3,
    title: "Navigating Your Child's First Dental Visit",
    category: "Pediatrics",
    author: "Dr. Olivia Chen",
    authorAvatar: "https://i.pravatar.cc/150?u=a042581f4e29026704f",
    date: "July 5, 2024",
    excerpt: "A child's first visit to the dentist can be a daunting experience for both the child and the parents. Here are some tips to make the visit a positive and stress-free one.",
    image: PlaceHolderImages.find((p) => p.id === "blog-3"),
  }
];

export default function BlogPage() {
  return (
    <div>
      <PageBanner
        title="Our Blog"
        description="Stay updated with the latest news, health tips, and stories from the LifeCarest team."
      />
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <Card key={post.id} className="flex flex-col overflow-hidden hover:shadow-xl transition-shadow duration-300 animate-fade-in-up rounded-lg" style={{animationDelay: `${index * 150}ms`}}>
                {post.image && (
                  <div className="aspect-video relative overflow-hidden rounded-t-lg">
                    <Image
                      src={post.image.imageUrl}
                      alt={post.image.description}
                      data-ai-hint={post.image.imageHint}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <CardHeader>
                    <p className="text-sm text-primary font-medium">{post.category}</p>
                    <CardTitle className="text-xl">{post.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription>{post.excerpt}</CardDescription>
                </CardContent>
                <CardFooter className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                            <AvatarImage src={post.authorAvatar} alt={post.author} />
                            <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="text-sm font-semibold text-foreground">{post.author}</p>
                            <p className="text-xs text-muted-foreground">{post.date}</p>
                        </div>
                    </div>
                    <Button asChild variant="link" size="sm">
                        <Link href="#">Read More</Link>
                    </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
