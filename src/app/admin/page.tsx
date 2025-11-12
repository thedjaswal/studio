import React from 'react';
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

/**
 * Reads the CSV file located at /data/submissions.csv
 * Expected CSV header: timestamp,name,email,phone,message
 */
async function getSubmissions() {
  const submissionsFilePath = path.join(process.cwd(), 'data', 'submissions.csv');
  try {
    const fileContent = await fs.readFile(submissionsFilePath, 'utf8');

    const parsed = Papa.parse(fileContent, {
      header: true,
      skipEmptyLines: true,
      trimHeaders: true,
      transformHeader: (h) => h.trim(),
      // force newline handling in case the file uses different line endings
      newline: '\n',
    });

    // show parsing issues in server logs to help debugging
    if (parsed.errors && parsed.errors.length) {
      console.warn('CSV parse warnings/errors:', parsed.errors);
    }

    // parsed.data is an array of objects keyed by the header names
    const rows = Array.isArray(parsed.data) ? parsed.data : [];

    const cleaned = rows
      .map((row: any, idx: number) => {
        // Normalize keys and guard against missing fields
        const timestamp = row.timestamp || row.Timestamp || row.time || null;
        const name = (row.name || row.Name || '').toString().trim();
        const email = (row.email || row.Email || '').toString().trim();
        const phone = (row.phone || row.Phone || '').toString().trim();
        const message = (row.message || row.Message || '').toString().trim();

        // If timestamp missing but some other fields present, still include the row
        // but mark date as 'Unknown'. This avoids silently dropping rows.
        let submissionDate = 'Unknown';
        if (timestamp) {
          try {
            const dt = new Date(timestamp);
            if (!isNaN(dt.getTime())) {
              const iso = dt.toISOString().replace('T', ' ').split('.')[0];
              submissionDate = iso; // example: 2025-11-12 10:57:39
            } else {
              submissionDate = String(timestamp).trim();
            }
          } catch (e) {
            submissionDate = String(timestamp);
          }
        }

        return {
          // keep original index as fallback key
          _idx: idx,
          submissionDate,
          name: name || 'Anonymous',
          email: email || 'N/A',
          phone: phone || 'N/A',
          message: message || '',
        };
      })
      .filter(Boolean);

    // newest first
    return cleaned.reverse();
  } catch (error) {
    console.error('Failed to read submissions file:', error);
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
                <TableHead>Date & Time (UTC)</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Message</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {submissions.length > 0 ? (
                submissions.map((s: any, i: number) => (
                  <TableRow key={s._idx}>
                    <TableCell>{s.submissionDate}</TableCell>
                    <TableCell>{s.name}</TableCell>
                    <TableCell>{s.email}</TableCell>
                    <TableCell>{s.phone}</TableCell>
                    <TableCell style={{ whiteSpace: 'pre-wrap' }}>{s.message}</TableCell>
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