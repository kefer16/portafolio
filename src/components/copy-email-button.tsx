"use client";

import { useEffect, useState } from "react";
import { Button } from "@heroui/button";
import { Check, Copy } from "lucide-react";

// A mailto: link does nothing on a desktop with no mail client configured,
// so offer the address as copyable text too, with feedback that's also
// announced to screen readers.
function CopyEmailButton({ email }: { email: string }) {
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
            {copied ? "Copiado" : "Copiar correo"}
         </Button>
         <span role="status" aria-live="polite" className="sr-only">
            {copied ? "Correo copiado al portapapeles" : ""}
         </span>
      </>
   );
}

export default CopyEmailButton
