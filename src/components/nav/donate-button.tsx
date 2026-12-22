import { useState } from "react";
import {
  UserIcon,
  SignOutIcon,
  CopyIcon,
  CheckIcon,
  SpinnerIcon,
  HeartIcon,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { DonationsDialog } from "../dialogs/donations";
import { useUser } from "@/lib/store";

export function DonateButton() {
  const user = useUser((s) => s.user);
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <>
      <Button
        variant="rose"
        size="icon-lg"
        onClick={() => setDialogOpen(true)}
        className="rounded-[32px] hover:rounded-3xl p-5.5 [&_svg:not([class*='size-'])]:size-6"
        ripple={false}
      >
        <HeartIcon />
      </Button>

      <DonationsDialog user={user} open={dialogOpen} onOpenChange={setDialogOpen} />
    </>
  );
}
