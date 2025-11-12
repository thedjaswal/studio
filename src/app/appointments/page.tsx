
import React from 'react';
import { promises as fs } from 'fs';
import path from 'path';
import Papa from 'papaparse';
import SubmissionsTable from '@/components/admin/submissions-table';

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

async function getAppointments() {
  const appointmentsFilePath = path.join(process.cwd(), 'data', 'appointments.csv');
  try {
    const fileContent = await fs.readFile(appointmentsFilePath, 'utf8');

    const parsed = Papa.parse(fileContent, {
      header: true,
      skipEmptyLines: true,
      trimHeaders: true,
      transformHeader: (h) => h.trim(),
      newline: '\n',
    });

    if (parsed.errors && parsed.errors.length) {
      console.warn('CSV parse warnings/errors:', parsed.errors);
    }

    const rows = Array.isArray(parsed.data) ? parsed.data : [];

    const cleaned = rows
      .map((row: any, idx: number) => {
        const timestamp = row.timestamp || row.Timestamp || row.time || null;
        const name = (row.name || row.Name || '').toString().trim();
        const email = (row.email || row.Email || '').toString().trim();
        const phone = (row.phone || row.Phone || '').toString().trim();
        const date = (row.date || row.Date || '').toString().trim();
        const message = (row.message || row.Message || '').toString().trim();
        const type = (row.type || 'Appointment').toString().trim();

        let submissionDate = 'Unknown';
        if (timestamp) {
          try {
            const dt = new Date(timestamp);
            if (!isNaN(dt.getTime())) {
              const iso = dt.toISOString().replace('T', ' ').split('.')[0];
              submissionDate = iso;
            } else {
              submissionDate = String(timestamp).trim();
            }
          } catch (e) {
            submissionDate = String(timestamp);
          }
        }

        if (!name && !email && !phone && !message) {
            return null;
        }

        return {
          _idx: idx,
          submissionDate,
          name: name || 'Anonymous',
          email: email || 'N/A',
          phone: phone || 'N/A',
          date: date || 'Not specified',
          message: message || '',
          type,
        };
      })
      .filter(Boolean);

    return cleaned.reverse();
  } catch (error) {
    // If the file doesn't exist (ENOENT), return empty array.
    if (error && typeof error === 'object' && 'code' in error && error.code === 'ENOENT') {
      return [];
    }
    console.error('Failed to read appointments file:', error);
    return [];
  }
}

export default async function AppointmentsPage() {
  const appointments = await getAppointments();
  const submissionsWithDate = appointments.map(a => ({...a, preferredDate: a.date}));


  return (
    <div>
      <PageBanner
        title="Appointments"
        description="View all appointment requests."
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
            <SubmissionsTable submissions={submissionsWithDate as any[]} />
        </div>
      </section>
    </div>
  );
}

