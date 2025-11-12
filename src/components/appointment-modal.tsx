
"use client";

import { useActionState, useEffect, useRef, useState, useTransition } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { submitAppointmentForm } from "@/app/appointments/actions";
import { useAppointment } from "./appointment-provider";
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

export function AppointmentModalTrigger({ children, asChild }: { children: React.ReactNode, asChild?: boolean }) {
    const { setIsOpen } = useAppointment();
    return <div onClick={() => setIsOpen(true)} className={cn(!asChild && "w-full")}>{children}</div>
}

function SubmitButton() {
    const [isPending, startTransition] = useTransition();
    return (
        <Button type="submit" disabled={isPending} className="w-full">
            {isPending ? "Submitting..." : "Submit Appointment Request"}
        </Button>
    );
}


export function AppointmentModal() {
  const { isOpen, setIsOpen } = useAppointment();
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction] = useActionState(submitAppointmentForm, { message: "" });
  const [date, setDate] = useState<Date | undefined>();


  useEffect(() => {
    if (state.message === "success") {
      toast({
        title: "Request Sent!",
        description: "Thank you for your appointment request. We will contact you shortly to confirm.",
      });
      formRef.current?.reset();
      setDate(undefined);
      setIsOpen(false);
    } else if (state.message && state.message !== "") {
      toast({
        title: "Error",
        description: state.message,
        variant: "destructive",
      });
    }
  }, [state, toast, setIsOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Request an Appointment</DialogTitle>
          <DialogDescription>
            Fill out the form below and we'll get back to you to confirm your appointment.
          </DialogDescription>
        </DialogHeader>
        <form
          ref={formRef}
          action={formAction}
          className="space-y-4"
        >
            <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" name="name" placeholder="John Doe" required />
            </div>
            <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="email">Email</Label>
                <Input type="email" id="email" name="email" placeholder="you@example.com" required />
            </div>
            <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="phone">Phone (Optional)</Label>
                <Input type="tel" id="phone" name="phone" placeholder="+1 (234) 567-890" />
            </div>
            <div className="grid w-full items-center gap-1.5">
              <Label htmlFor="date">Preferred Date (Optional)</Label>
              <Input type="hidden" name="date" value={date ? format(date, "yyyy-MM-dd") : ""} />
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !date && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="message">Reason for Appointment</Label>
                <Textarea id="message" name="message" placeholder="e.g. Annual check-up, consultation..." required />
            </div>

            <DialogFooter>
                <DialogClose asChild>
                    <Button type="button" variant="ghost">Cancel</Button>
                </DialogClose>
                <SubmitButton />
            </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

