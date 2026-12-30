"use client";

import * as React from "react";
import { useActionState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import type { ActionResult } from "@/app/admin/actions";
import { cn } from "@/lib/utils";

type Action = (prev: ActionResult | null, fd: FormData) => Promise<ActionResult>;

function useToast(state: ActionResult | null) {
  React.useEffect(() => {
    if (!state?.at) return;
    if (state.ok) toast.success(state.message);
    else toast.error(state.message);
  }, [state]);
}

export function AdminForm({
  action,
  children,
  submitLabel = "Save",
  disabled,
  className,
  resetOnSuccess,
  extra,
}: {
  action: Action;
  children: React.ReactNode;
  submitLabel?: string;
  disabled?: boolean;
  className?: string;
  resetOnSuccess?: boolean;
  extra?: React.ReactNode;
}) {
  const [state, formAction, pending] = useActionState<ActionResult | null, FormData>(action, null);
  const ref = React.useRef<HTMLFormElement>(null);
  useToast(state);
  React.useEffect(() => {
    if (resetOnSuccess && state?.ok) ref.current?.reset();
  }, [state, resetOnSuccess]);

  return (
    <form ref={ref} action={formAction} className={cn("space-y-3", className)}>
      <fieldset disabled={disabled || pending} className="space-y-3 disabled:opacity-70">
        {children}
      </fieldset>
      <div className="flex items-center gap-2">
        <Button type="submit" size="sm" disabled={disabled || pending}>
          {pending ? "Saving…" : submitLabel}
        </Button>
        {extra}
      </div>
    </form>
  );
}

export function DeleteButton({
  action,
  id,
  disabled,
  label = "Delete",
}: {
  action: Action;
  id: string;
  disabled?: boolean;
  label?: string;
}) {
  const [state, formAction, pending] = useActionState<ActionResult | null, FormData>(action, null);
  useToast(state);
  return (
    <form
      action={formAction}
      onSubmit={(e) => {
        if (!window.confirm("Delete this for good?")) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <Button type="submit" size="sm" variant="ghost" className="text-destructive" disabled={disabled || pending}>
        {pending ? "Deleting…" : label}
      </Button>
    </form>
  );
}
