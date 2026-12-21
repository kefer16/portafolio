"use client";

import { useEffect, useState } from "react";
import { Button } from "@heroui/button";
import { Check, Copy } from "lucide-react";
import { useI18n } from "@/i18n/provider";

// A mailto: link does nothing on a desktop with no mail client configured,
// so offer the address as copyable text too, with feedback that's also
// announced to screen readers.
function CopyEmailButton({ email }: { email: string }) {
   const { contact } = useI18n();
   const [copied, setCopied] = useState(false);

   useEffect(() => {
      if (!copied) return;
      const timer = setTimeout(() => setCopied(false), 2000);
      return () => clearTimeout(timer);
   }, [copied]);

   async function copy() {
      try {
         await navigator.clipboard.writeText(email);
         setCopied(true);
      } catch {
         setCopied(false);
      }
   }

   return (
      <>
         <Button
            variant="bordered"
            size="lg"
            onPress={copy}
            startContent={copied ? <Check size={18} /> : <Copy size={18} />}
         >
            {copied ? contact.copied : contact.copy}
         </Button>
         <span role="status" aria-live="polite" className="sr-only">
            {copied ? contact.copiedAnnouncement : ""}
         </span>
      </>
   );
}

export default CopyEmailButton
