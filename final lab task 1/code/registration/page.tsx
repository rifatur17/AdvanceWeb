import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function RegistrationHomePage() {
  return (
    <>
      <h1>AIUB Course Registration System</h1>
      <p className="intro">Welcome, {student.name}! Plan your courses for the semester.</p>
      <div className="home-grid">
        <section className="panel">
          <h2>Student Information</h2>
          <dl className="student-details"><dt>Name</dt><dd>{student.name}</dd><dt>Student ID</dt><dd>{student.id}</dd></dl>
          <h3>Completed Courses</h3>
          <ul className="course-tags">{student.completed.map((course) => <li key={course}>{course}</li>)}</ul>
          <p className="muted">Only passed courses satisfy prerequisites.</p>
        </section>
        <section className="panel">
          <h2>Registration Rules</h2>
          <ol className="rules">
            <li><strong>No duplicates.</strong> A course can be registered only once.</li>
            <li><strong>Prerequisites.</strong> All prerequisite courses must be completed.</li>
            <li><strong>Seat limit.</strong> Maximum {MAX_SEATS} students per course.</li>
            <li><strong>Credit limit.</strong> Register up to {MAX_CREDITS} credits.</li>
          </ol>
        </section>
      </div>
      <div className="actions"><Link className="button" href="/registration/register">Start Registration</Link><Link className="secondary-link" href="/registration/courses">View Offered Courses →</Link></div>
    </>
  );
}
