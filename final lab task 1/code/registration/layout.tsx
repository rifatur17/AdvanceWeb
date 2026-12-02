import Link from "next/link";

export default function RegistrationLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <nav aria-label="Registration navigation">
        <Link href="/registration">Home</Link>
        <Link href="/registration/courses">Courses</Link>
        <Link href="/registration/courses/CSC-2211">Course Detail</Link>
        <Link href="/registration/register">Register</Link>
      </nav>
      <main className="main-content">{children}</main>
      <footer>AWT Final Lab Task 1 | Rifatur Rahman | 23-50462-1</footer>
    </div>
  );
}
