export function FlashMessage({
  message,
  variant = "success",
}: {
  message: string | null;
  variant?: "success" | "error";
}) {
  if (!message) return null;

  return (
    <p
      className={
        variant === "error"
          ? "mb-4 text-sm text-destructive"
          : "mb-4 text-sm text-emerald-600 dark:text-emerald-400"
      }
    >
      {message}
    </p>
  );
}
