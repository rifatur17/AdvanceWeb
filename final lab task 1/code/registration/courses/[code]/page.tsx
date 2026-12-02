
import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";

export default async function CourseDetailsPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;

  const course = initialCourses.find(
    (c) => c.code.replace(" ", "-") === code
  );

  if (!course) {
    notFound();
  }

  const missingPrereq = course.prereq.find(
    (p) => !student.completed.includes(p)
  );

  const eligible = !missingPrereq;

  return (
    <div>
      <h1>Course Details</h1>

      <div
        style={{
          border: "none",
          padding: "0",
          borderRadius: "0",
          marginTop: "20px",
        }}
      >
        <h2>{course.name}</h2>

        <p><b>Course Code:</b> {course.code}</p>
        <p><b>Credits:</b> {course.credits}</p>

        <p>
          <b>Prerequisites:</b>{" "}
          {course.prereq.length > 0
            ? course.prereq.join(", ")
            : "None"}
        </p>

        <p>
          <b>Seats:</b> {course.enrolled}/{MAX_SEATS}
        </p>

        <h3>Eligibility Status</h3>

        {eligible ? (
          <p style={{ color: "black", fontWeight: "bold" }}>
            Eligible: You can take this course.
          </p>
        ) : (
          <p style={{ color: "black", fontWeight: "bold" }}>
            Not eligible: missing {missingPrereq}
          </p>
        )}

        <Link
          href="/registration/courses"
          style={{ marginRight: "20px" }}
        >
          Back to Courses
        </Link>

        <Link href="/registration/register">
          Go to Registration
        </Link>
      </div>
    </div>
  );
}
