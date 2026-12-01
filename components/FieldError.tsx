interface FieldErrorProps {
  id: string;
  errors?: string[];
}

// Error messages under a form field. aria-live makes screen readers announce them.
export default function FieldError({ id, errors }: FieldErrorProps) {
  return (
    <div id={id} aria-live="polite" aria-atomic="true">
      {errors?.map((error) => (
        <p key={error} className="mt-1 text-sm text-red-800">
          {error}
        </p>
      ))}
    </div>
  );
}
