'use client';

import { useMemoFirebase } from '@/firebase/provider';
import { useFirebase, useCollection } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

type ContactRequest = {
  id: string;
  name: string;
  email: string;
  message: string;
  submissionDate: string;
  phoneNumber?: string;
};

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

export default function AdminPage() {
  const { firestore } = useFirebase();

  const contactRequestsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(
      collection(firestore, 'contactRequests'),
      orderBy('submissionDate', 'desc')
    );
  }, [firestore]);

  const { data: contactRequests, isLoading, error } = useCollection<ContactRequest>(contactRequestsQuery);

  return (
    <div>
        <PageBanner
            title="Admin Dashboard"
            description="View contact form submissions."
        />
        <section className="py-16 md:py-24">
            <div className="container mx-auto px-4">
                <Card>
                    <CardHeader>
                        <CardTitle>Contact Requests</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {isLoading && <p>Loading submissions...</p>}
                        {error && <p className="text-destructive">Error: {error.message}</p>}
                        {contactRequests && (
                             <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Date</TableHead>
                                        <TableHead>Name</TableHead>
                                        <TableHead>Email</TableHead>
                                        <TableHead>Message</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {contactRequests.length > 0 ? (
                                        contactRequests.map((request) => (
                                            <TableRow key={request.id}>
                                                <TableCell>
                                                    <Badge variant="outline">
                                                        {format(new Date(request.submissionDate), 'MMM d, yyyy, h:mm a')}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="font-medium">{request.name}</TableCell>
                                                <TableCell>{request.email}</TableCell>
                                                <TableCell className="max-w-sm truncate">{request.message}</TableCell>
                                            </TableRow>
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell colSpan={4} className="text-center text-muted-foreground">
                                                No contact requests yet.
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        )}
                    </CardContent>
                </Card>
            </div>
        </section>
    </div>
  );
}
