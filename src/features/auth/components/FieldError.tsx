export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) {
    return null;
  }

  return (
    <p id={id} role="alert" className="mt-1 text-[11px] font-bold text-destructive">
      {message}
    </p>
  );
}
