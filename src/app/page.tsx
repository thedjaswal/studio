
"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { doctors as team } from "@/lib/doctors";
import {
  HeartPulse,
  Stethoscope,
  BrainCircuit,
  Smile,
  Users,
  ShieldCheck,
  FlaskConical,
  Baby,
  Bone,
} from "lucide-react";
import { Counter } from "@/components/counter";
import { AppointmentModalTrigger } from "@/components/appointment-modal";

const services = [
  {
    icon: HeartPulse,
    title: "Cardiology",
    description: "Expert heart care with advanced diagnostics and personalized treatment plans.",
    image: PlaceHolderImages.find(p => p.id === "service-cardiology"),
  },
  {
    icon: Smile,
    title: "Dental Care",
    description: "Comprehensive dental services for a healthy and beautiful smile.",
    image: PlaceHolderImages.find(p => p.id === "service-dental"),
  },
  {
    icon: BrainCircuit,
    title: "Neurology",
    description: "Specialized care for disorders of the nervous system.",
    image: PlaceHolderImages.find(p => p.id === "service-neurology"),
  },
  {
    icon: Baby,
    title: "Pediatrics",
    description: "Compassionate healthcare for infants, children, and adolescents.",
    image: PlaceHolderImages.find(p => p.id === "service-pediatrics"),
  },
  {
    icon: Bone,
    title: "Orthopedics",
    description: "Treatment for injuries and diseases of your body's musculoskeletal system.",
    image: PlaceHolderImages.find(p => p.id === "service-orthopedics"),
  },
  {
    icon: Stethoscope,
    title: "Therapeutics",
    description: "Healing therapies to restore movement and function.",
    image: PlaceHolderImages.find(p => p.id === "service-therapeutics"),
  },
];

const testimonials = [
  {
    name: "Sarah L.",
    title: "Patient",
    quote: "The care I received at LifeCarest was exceptional. The doctors were attentive, and the staff was incredibly supportive throughout my treatment. I felt like I was in the best hands.",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d"
  },
  {
    name: "Michael B.",
    title: "Patient",
    quote: "From the moment I walked in, I was treated with respect and compassion. The facilities are top-notch, and the level of professionalism is outstanding. Highly recommend!",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704e"
  },
  {
    name: "Jessica P.",
    title: "Patient's Mother",
    quote: "They took wonderful care of my son. The pediatric team is fantastic with kids, making a stressful situation much easier for our family. We are so grateful for their expertise.",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704f"
  },
];

const whyChooseUs = [
    {
        icon: ShieldCheck,
        title: "Qualified Doctors",
        description: "Our team consists of highly skilled and experienced medical professionals dedicated to your health."
    },
    {
        icon: Users,
        title: "Personalized Care",
        description: "We believe in treating each patient with personalized care tailored to their unique needs."
    },
    {
        icon: FlaskConical,
        title: "Advanced Technology",
        description: "We utilize the latest medical technology for accurate diagnosis and effective treatment."
    }
];

const numbers = [
    {
        value: 100,
        label: "Of our doctors are Expert in their field of medical science",
        isPrimary: false,
        suffix: "%"
    },
    {
        value: 88,
        label: "of medical visas are processed smoothly with our assistance.",
        isPrimary: true,
        suffix: "%"
    },
    {
        value: 95,
        label: "Of our patients have done successful treatment",
        isPrimary: false,
        suffix: "%"
    },
    {
        value: 93,
        label: "of patients receive timely treatment without long waiting periods.",
        isPrimary: true,
        suffix: "%"
    }
]

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === "hero-background");
  const welcomeImage = PlaceHolderImages.find(p => p.id === "welcome-doctor");

  return (
    <div className="flex flex-col">
      <HeroSection heroImage={heroImage} />
      <WelcomeSection welcomeImage={welcomeImage} />
      <ServicesSection />
      <WhyChooseUsSection />
      <NumbersSection />
      <TestimonialsSection />
      <TeamSection />
    </div>
  );
}

function HeroSection({ heroImage }: { heroImage: any }) {
  return (
    <section className="relative h-[60vh] md:h-[80vh] w-full flex items-center justify-center text-center">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          data-ai-hint={heroImage.imageHint}
          fill
          className="object-cover object-center rounded-lg"
          priority
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 text-white px-4">
        <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tight">
          Your Health, Our Priority
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl">
          Providing compassionate and comprehensive healthcare for you and your family.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="/services">Learn More</Link>
          </Button>
          <AppointmentModalTrigger asChild>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-black">
                Make an Appointment
            </Button>
          </AppointmentModalTrigger>
        </div>
      </div>
    </section>
  );
}

function WelcomeSection({ welcomeImage }: { welcomeImage: any }) {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="rounded-lg overflow-hidden shadow-lg">
            {welcomeImage && (
                <Image
                    src={welcomeImage.imageUrl}
                    alt={welcomeImage.description}
                    data-ai-hint={welcomeImage.imageHint}
                    width={600}
                    height={800}
                    className="w-full h-auto object-cover rounded-lg"
                />
            )}
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
              Welcome to LifeCarest
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              At LifeCarest, we are committed to providing exceptional medical care in a warm and welcoming environment. Our dedicated team of healthcare professionals is here to support you on your journey to wellness.
            </p>
            <p className="mt-4 text-muted-foreground">
              We combine cutting-edge technology with a patient-first approach, ensuring you receive the best possible treatment. Your health and well-being are at the heart of everything we do.
            </p>
            <Button asChild className="mt-6" variant="link" size="lg">
              <Link href="/about">More About Us &rarr;</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
            Our Services
          </h2>
          <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
            We offer a wide range of medical services to meet your health needs.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.slice(0, 3).map((service, index) => (
            <Card key={index} className="text-center hover:shadow-xl transition-shadow duration-300 rounded-lg">
              <CardHeader>
                <div className="mx-auto bg-primary/10 rounded-full h-16 w-16 flex items-center justify-center">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="mt-4">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
                <Link href="/services">View All Services</Link>
            </Button>
        </div>
      </div>
    </section>
  );
}

function WhyChooseUsSection() {
    return (
        <section className="py-16 md:py-24 bg-card">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
                        Why Choose Us?
                    </h2>
                    <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
                        Experience healthcare that revolves around you.
                    </p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    {whyChooseUs.map((item, index) => (
                        <div key={index} className="flex flex-col items-center text-center p-6">
                            <div className="bg-primary/10 rounded-full h-20 w-20 flex items-center justify-center mb-4">
                                <item.icon className="h-10 w-10 text-primary" />
                            </div>
                            <h3 className="text-xl font-bold text-foreground">{item.title}</h3>
                            <p className="mt-2 text-muted-foreground">{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function NumbersSection() {
    return (
        <section className="py-16 md:py-24">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <div className="flex items-center justify-center gap-2">
                        <Stethoscope className="h-6 w-6 text-primary"/>
                        <p className="font-semibold text-primary">Our Numbers</p>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground mt-2">
                        The Numbers Are Proofs Of Our Excellence In Health
                    </h2>
                    <p className="mt-4 text-muted-foreground max-w-3xl mx-auto">
                        Our success is demonstrated in excellent patient outcomes, cutting-edge treatments, and an increasing number of happy international patients.
                    </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-0">
                    {numbers.map((item, index) => (
                        <div 
                            key={index}
                            className={`flex flex-col items-center justify-center text-center rounded-full transition-transform duration-300 hover:scale-110
                            ${
                                item.isPrimary 
                                    ? 'bg-primary/80 text-primary-foreground h-64 w-64 p-8 shadow-lg' 
                                    : 'border-2 border-primary/50 border-dashed h-56 w-56 p-4'
                            }
                            ${index > 0 ? 'lg:-ml-8' : ''}`}
                        >
                           <h3 className="text-5xl font-bold font-headline">
                             <Counter to={item.value} />
                             {item.suffix}
                           </h3>
                           <p className={`mt-2 ${item.isPrimary ? 'text-sm' : 'text-sm text-muted-foreground'}`}>{item.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function TestimonialsSection() {
    return (
        <section className="py-16 md:py-24 bg-card">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
                        What Our Patients Say
                    </h2>
                    <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
                        Real stories from people we've had the privilege to care for.
                    </p>
                </div>
                <Carousel
                    opts={{
                        align: "start",
                    }}
                    className="w-full"
                >
                    <CarouselContent>
                        {testimonials.map((testimonial, index) => (
                            <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                                <div className="p-1 h-full">
                                    <Card className="flex flex-col justify-between h-full rounded-lg">
                                        <CardContent className="pt-6">
                                            <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
                                        </CardContent>
                                        <CardHeader className="flex flex-row items-center gap-4">
                                            <Avatar>
                                                <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                                                <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <CardTitle className="text-base">{testimonial.name}</CardTitle>
                                                <CardDescription>{testimonial.title}</CardDescription>
                                            </div>
                                        </CardHeader>
                                    </Card>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="hidden md:flex" />
                    <CarouselNext className="hidden md:flex" />
                </Carousel>
            </div>
        </section>
    );
}

function TeamSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
            Meet Our Team
          </h2>
          <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
            Our dedicated professionals are the heart of our clinic.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.slice(0, 3).map((member) => (
            <Card key={member.id} className="overflow-hidden text-center rounded-lg group">
              <Link href={`/doctors/${member.id}`}>
                <div className="overflow-hidden rounded-t-lg">
                  {member.images.primary && (
                    <Image
                        src={member.images.primary.imageUrl}
                        alt={member.images.primary.description}
                        data-ai-hint={member.images.primary.imageHint}
                        width={400}
                        height={400}
                        className="w-full h-64 object-cover object-top group-hover:scale-105 transition-transform duration-300"
                    />
                  )}
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground">{member.name}</h3>
                  <p className="text-primary">{member.specialty}</p>
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>
        <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
                <Link href="/doctors">View All Doctors</Link>
            </Button>
        </div>
      </div>
    </section>
  );
}

    