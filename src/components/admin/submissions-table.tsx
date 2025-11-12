
"use client";

import React, { useState, useMemo } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type Submission = {
    _idx: number;
    submissionDate: string;
    name: string;
    email: string;
    phone: string;
    message: string;
    type?: string;
    date?: string;
};

type SubmissionsTableProps = {
  submissions: Submission[];
};

export default function SubmissionsTable({ submissions }: SubmissionsTableProps) {
    const [filter, setFilter] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    const hasTypeColumn = useMemo(() => submissions.some(s => s.type), [submissions]);
    const hasDateColumn = useMemo(() => submissions.some(s => s.date), [submissions]);

    const filteredSubmissions = useMemo(() => {
        return submissions.filter(submission =>
            submission.name.toLowerCase().includes(filter.toLowerCase()) ||
            submission.email.toLowerCase().includes(filter.toLowerCase()) ||
            submission.message.toLowerCase().includes(filter.toLowerCase()) ||
            (submission.type && submission.type.toLowerCase().includes(filter.toLowerCase()))
        );
    }, [submissions, filter]);

    const paginatedSubmissions = useMemo(() => {
        const startIndex = (currentPage - 1) * rowsPerPage;
        return filteredSubmissions.slice(startIndex, startIndex + rowsPerPage);
    }, [filteredSubmissions, currentPage, rowsPerPage]);

    const totalPages = Math.ceil(filteredSubmissions.length / rowsPerPage);

    const handlePreviousPage = () => {
        setCurrentPage(prev => Math.max(prev - 1, 1));
    };

    const handleNextPage = () => {
        setCurrentPage(prev => Math.min(prev + 1, totalPages));
    };

  const allHeaders = [
    { key: 'submissionDate', label: 'Submission Date (UTC)' },
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'date', label: 'Preferred Date', condition: hasDateColumn },
    { key: 'type', label: 'Type', condition: hasTypeColumn },
    { key: 'message', label: 'Message' },
  ];

  const headers = allHeaders.filter(h => h.condition !== false);
  const colSpan = headers.length;

  return (
    <div className="space-y-4">
        <div className="flex justify-between items-center">
            <Input
                placeholder="Filter by name, email, message, or type..."
                value={filter}
                onChange={(e) => {
                    setFilter(e.target.value);
                    setCurrentPage(1);
                }}
                className="max-w-sm"
            />
        </div>
      <div className="rounded-md border">
        <Table>
            <TableHeader>
            <TableRow>
                {headers.map(h => <TableHead key={h.key}>{h.label}</TableHead>)}
            </TableRow>
            </TableHeader>
            <TableBody>
            {paginatedSubmissions.length > 0 ? (
                paginatedSubmissions.map((s) => (
                <TableRow key={s._idx}>
                  {headers.map(h => (
                    <TableCell key={h.key} style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                      {(s as any)[h.key] || 'N/A'}
                    </TableCell>
                  ))}
                </TableRow>
                ))
            ) : (
                <TableRow>
                <TableCell colSpan={colSpan} className="text-center h-24">
                    {submissions.length === 0 ? "No submissions yet." : "No results found."}
                </TableCell>
                </TableRow>
            )}
            </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          Showing {Math.min((currentPage - 1) * rowsPerPage + 1, filteredSubmissions.length)} to {Math.min(currentPage * rowsPerPage, filteredSubmissions.length)} of {filteredSubmissions.length} entries.
        </div>
        <div className="flex items-center space-x-2">
            <Button
                variant="outline"
                size="sm"
                onClick={handlePreviousPage}
                disabled={currentPage === 1}
            >
                Previous
            </Button>
            <span className="text-sm text-muted-foreground">
                Page {currentPage} of {totalPages > 0 ? totalPages : 1}
            </span>
            <Button
                variant="outline"
                size="sm"
                onClick={handleNextPage}
                disabled={currentPage === totalPages || totalPages === 0}
            >
                Next
            </Button>
        </div>
      </div>
    </div>
  );
}
