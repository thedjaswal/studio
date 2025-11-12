import { PlaceHolderImages } from './placeholder-images';

export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  images: {
    primary: {
        id: string;
        description: string;
        imageUrl: string;
        imageHint: string;
    };
    gallery: {
        id: string;
        description: string;
        imageUrl: string;
        imageHint: string;
    }[];
  };
};

export const doctors: Doctor[] = [
  {
    id: "dr-emily-carter",
    name: "Dr. Emily Carter",
    specialty: "Chief Medical Officer",
    bio: "Dr. Emily Carter is a board-certified physician with over 20 years of experience in internal medicine. As our Chief Medical Officer, she oversees all clinical operations and is dedicated to ensuring the highest standards of patient care. Her leadership and commitment to excellence are the cornerstones of our medical practice.",
    images: {
      primary: PlaceHolderImages.find(p => p.id === 'doctor-1')!,
      gallery: [
        PlaceHolderImages.find(p => p.id === 'gallery-3')!,
        PlaceHolderImages.find(p => p.id === 'gallery-4')!,
        PlaceHolderImages.find(p => p.id === 'gallery-1')!,
      ],
    },
  },
  {
    id: "dr-ben-adams",
    name: "Dr. Ben Adams",
    specialty: "Head of Cardiology",
    bio: "Dr. Ben Adams is a leading cardiologist known for his expertise in advanced heart-failure therapies and cardiac transplantation. He is passionate about preventive cardiology and works closely with patients to develop personalized strategies for a heart-healthy life. His innovative research has been published in numerous medical journals.",
    images: {
      primary: PlaceHolderImages.find(p => p.id === 'doctor-2')!,
      gallery: [
        PlaceHolderImages.find(p => p.id === 'service-cardiology')!,
        PlaceHolderImages.find(p => p.id === 'gallery-2')!,
        PlaceHolderImages.find(p => p.id === 'gallery-7')!,
      ],
    },
  },
  {
    id: "dr-olivia-chen",
    name: "Dr. Olivia Chen",
    specialty: "Lead Pediatrician",
    bio: "Dr. Olivia Chen leads our pediatrics department with a warm, engaging approach that puts children and parents at ease. She is an advocate for childhood wellness, focusing on everything from newborn care to adolescent medicine. Her compassionate and comprehensive care has made her a beloved figure in the community.",
    images: {
      primary: PlaceHolderImages.find(p => p.id === 'doctor-3')!,
      gallery: [
        PlaceHolderImages.find(p => p.id === 'service-pediatrics')!,
        PlaceHolderImages.find(p => p.id === 'blog-3')!,
        PlaceHolderImages.find(p => p.id === 'gallery-5')!,
      ],
    },
  },
];
