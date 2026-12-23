import LoginForm from "./LoginForm";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Masuk",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 py-16 text-text-primary">
      <div className="w-full max-w-md border border-subtle bg-surface p-8">
        <h1 className="font-display text-3xl font-semibold tracking-tight">Masuk</h1>
        <p className="mt-3 text-sm text-text-secondary">Masuk ke panel admin.</p>
        <LoginForm />
      </div>
    </main>
  );
}
