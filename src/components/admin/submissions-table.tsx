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
};

type SubmissionsTableProps = {
  submissions: Submission[];
};

export default function SubmissionsTable({ submissions }: SubmissionsTableProps) {
    const [filter, setFilter] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    const filteredSubmissions = useMemo(() => {
        return submissions.filter(submission =>
            submission.name.toLowerCase().includes(filter.toLowerCase()) ||
            submission.email.toLowerCase().includes(filter.toLowerCase()) ||
            submission.message.toLowerCase().includes(filter.toLowerCase())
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


  return (
    <div className="space-y-4">
        <div className="flex justify-between items-center">
            <Input
                placeholder="Filter by name, email, or message..."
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
                <TableHead>Date & Time (UTC)</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Message</TableHead>
            </TableRow>
            </TableHeader>
            <TableBody>
            {paginatedSubmissions.length > 0 ? (
                paginatedSubmissions.map((s, i) => (
                <TableRow key={s._idx}>
                    <TableCell>{s.submissionDate}</TableCell>
                    <TableCell>{s.name}</TableCell>
                    <TableCell>{s.email}</TableCell>
                    <TableCell>{s.phone}</TableCell>
                    <TableCell style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{s.message}</TableCell>
                </TableRow>
                ))
            ) : (
                <TableRow>
                <TableCell colSpan={5} className="text-center h-24">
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
