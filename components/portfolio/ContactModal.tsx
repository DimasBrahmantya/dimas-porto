"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Dialog } from "@/components/ui/dialog";
import { ContactForm } from "@/components/portfolio/ContactForm";

interface ContactModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ContactModal({ open, onOpenChange }: ContactModalProps) {
  const [formKey, setFormKey] = useState(0);

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setFormKey((k) => k + 1);
    }
    onOpenChange(nextOpen);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={handleOpenChange}
      ariaLabel="Direct contact message form"
      className="max-w-lg"
    >
      <div className="overflow-y-auto p-6 sm:p-8">
        <div className="flex items-center gap-2 border-b border-[#E2E5EC] pb-4 mb-6 font-mono text-xs font-bold text-[#BE185D] uppercase tracking-wider">
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>Direct Message</span>
        </div>

        <ContactForm
          key={formKey}
          idPrefix="modal-contact"
          onCancel={() => handleOpenChange(false)}
          onDone={() => handleOpenChange(false)}
        />
      </div>
    </Dialog>
  );
}
