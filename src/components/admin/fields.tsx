import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type FieldProps = {
  label: string;
  name: string;
  defaultValue?: string | number;
  hint?: string;
  textarea?: boolean;
  rows?: number;
  type?: string;
  required?: boolean;
  placeholder?: string;
  className?: string;
  mono?: boolean;
};

export function Field({ label, name, defaultValue, hint, textarea, rows = 4, type = "text", required, placeholder, className, mono }: FieldProps) {
  return (
    <label className={cn("block space-y-1.5", className)}>
      <span className="text-xs text-muted-foreground">{label}</span>
      {textarea ? (
        <Textarea name={name} defaultValue={defaultValue} rows={rows} required={required} placeholder={placeholder} className={cn(mono && "font-mono text-xs")} />
      ) : (
        <Input name={name} type={type} defaultValue={defaultValue} required={required} placeholder={placeholder} />
      )}
      {hint ? <span className="block text-[11px] text-muted-foreground">{hint}</span> : null}
    </label>
  );
}

export function FileField({ label, name, hint }: { label: string; name: string; hint?: string }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-xs text-muted-foreground">{label}</span>
      <Input name={name} type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/avif" />
      {hint ? <span className="block text-[11px] text-muted-foreground">{hint}</span> : null}
    </label>
  );
}

export function SelectField({ label, name, defaultValue, options }: { label: string; name: string; defaultValue?: string; options: string[] }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-xs text-muted-foreground">{label}</span>
      <select
        name={name}
        defaultValue={defaultValue}
        className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

export function CheckField({ label, name, defaultChecked }: { label: string; name: string; defaultChecked?: boolean }) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="size-4 accent-[var(--sun)]" />
      {label}
    </label>
  );
}
