"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/Button/Button";
import { Skeleton } from "@/components/ui/Skeleton/Skeleton";
import { useAuth } from "@/contexts/AuthContext";
import { cx } from "@/utils/cx";
import { plural } from "@/utils/format";
import { check, type Errors } from "@/utils/validation";
import styles from "./ReviewForm.module.scss";

export function ReviewForm({ itemId, slug }: { itemId: number; slug: string }) {
  const { user, request } = useAuth();
  const router = useRouter();
  const id = useId();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState({ ok: "", error: "" });
  const [pending, setPending] = useState(false);

  if (user === undefined) return <Skeleton className={styles.skeleton} />;

  if (!user) {
    return (
      <div className={styles.box}>
        <h3 className={styles.title}>Avalie este item</h3>
        <p className={styles.hint}>Entre na sua conta para dar uma nota e deixar um comentário.</p>
        <Button href={`/entrar?next=/item/${slug}`} variant="ghost" className={styles.login}>
          Entrar para avaliar
        </Button>
      </div>
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = check({
      rating: !rating && "Escolha uma nota de 1 a 5 estrelas.",
      comment: !comment.trim() && "Escreva um comentário sobre o item.",
    });
    setErrors(found);
    setStatus({ ok: "", error: "" });
    if (Object.keys(found).length) return;

    setPending(true);
    try {
      await request(`/api/items/${itemId}/reviews`, { method: "POST", body: JSON.stringify({ rating, comment: comment.trim() }) });
      setRating(0);
      setComment("");
      setStatus({ ok: "Avaliação publicada. Obrigado por contar como foi!", error: "" });
      router.refresh();
    } catch (error) {
      setStatus({ ok: "", error: (error as Error).message });
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className={styles.box}>
      <h3 className={styles.title}>Avalie este item</h3>
      <fieldset className={styles.rating} aria-describedby={errors.rating ? `${id}-rating` : undefined}>
        <legend className={styles.legend}>Sua nota</legend>
        <div className={styles.stars}>
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className={styles.star}>
              <input type="radio" name={`${id}-stars`} value={n} checked={rating === n} onChange={() => setRating(n)} className="srOnly" />
              <Star aria-hidden size={28} className={n <= rating ? styles.filled : styles.empty} />
              <span className="srOnly">{plural(n, "estrela", "estrelas")}</span>
            </label>
          ))}
        </div>
        {errors.rating && (
          <p id={`${id}-rating`} className={styles.ratingError}>
            {errors.rating}
          </p>
        )}
      </fieldset>

      <label htmlFor={`${id}-comment`} className={styles.label}>
        Comentário
      </label>
      <textarea
        id={`${id}-comment`}
        name="comment"
        rows={4}
        maxLength={1000}
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        aria-invalid={errors.comment ? true : undefined}
        aria-describedby={`${id}-comment-msg`}
        className={styles.textarea}
      />
      <p id={`${id}-comment-msg`} className={cx(styles.message, errors.comment && styles.error)}>
        {errors.comment || "Se você já avaliou este item, a nova avaliação substitui a anterior."}
      </p>

      <Button type="submit" disabled={pending} block className={styles.submit}>
        {pending ? "Publicando..." : "Publicar avaliação"}
      </Button>
      <div aria-live="polite">
        {status.ok && <p className={styles.ok}>{status.ok}</p>}
        {status.error && <p className={styles.fail}>{status.error}</p>}
      </div>
    </form>
  );
}
