import Link from "next/link";

/** Согласие на обработку персональных данных — под кнопкой отправки формы. */
export function ConsentNote() {
  return (
    <p className="text-xs leading-relaxed text-muted-foreground">
      Нажимая кнопку, вы соглашаетесь на обработку персональных данных в соответствии с{" "}
      <Link href="/privacy" target="_blank" className="underline underline-offset-2 hover:text-primary">
        политикой конфиденциальности
      </Link>
      .
    </p>
  );
}
