import Link from "next/link";

export default function CourseNotFound() {
  return <section className="panel not-found"><p className="eyebrow">404 / COURSE NOT FOUND</p><h1>Course not found</h1><p>The requested course is not in the offered course list.</p><Link className="button" href="/registration/courses">Back to Courses</Link></section>;
}
