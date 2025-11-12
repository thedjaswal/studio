
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table";
import { promises as fs } from 'fs';
import path from 'path';
import Papa from 'papaparse';
  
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

async function getSubmissions() {
    const submissionsFilePath = path.join(process.cwd(), "data", "submissions.csv");
    try {
        const fileContent = await fs.readFile(submissionsFilePath, 'utf8');
        const parsed = Papa.parse(fileContent, {
            header: true,
            skipEmptyLines: true,
        });

        // Clean up data
        let cleanedData = parsed.data.map((row: any) => {
            if (row.message && !row.submissionDate) {
                // This is for old data that might have the timestamp in the message
                const match = row.message.match(/(.*)(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z)$/s);
                if (match) {
                    return {
                        ...row,
                        message: match[1].trim(),
                        submissionDate: new Date(match[2]).toISOString().split('T')[0]
                    };
                }
            }
            if(row.submissionDate) {
                return row;
            }
            return null;
        }).filter(Boolean);


        if (!Array.isArray(cleanedData)) {
            cleanedData = [];
        }

        return cleanedData.reverse();
    } catch (error) {
        console.error("Failed to read submissions file:", error);
        return [];
    }
}

export default async function AdminPage() {
    const submissions = await getSubmissions();

    return (
        <div>
            <PageBanner
                title="Submissions"
                description="View all contact form submissions."
            />
            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead>Phone</TableHead>
                                <TableHead>Message</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {submissions.length > 0 ? (
                                submissions.map((submission: any, index: number) => (
                                    <TableRow key={index}>
                                        <TableCell>{submission.submissionDate || 'N/A'}</TableCell>
                                        <TableCell>{submission.name}</TableCell>
                                        <TableCell>{submission.email}</TableCell>
                                        <TableCell>{submission.phone || 'N/A'}</TableCell>
                                        <TableCell>{submission.message}</TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center">No submissions yet.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
            </section>
        </div>
    );
}
