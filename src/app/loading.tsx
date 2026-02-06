import { LoadingSpinner } from "@/components/feedback";

export default function GlobalLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <LoadingSpinner size="lg" text="Загрузка..." />
    </div>
  );
}
