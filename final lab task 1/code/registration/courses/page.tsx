
import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";

export default function CoursesPage() {
  return (
    <div>
      <h1>Offered Courses</h1>
      <p>Available courses for this semester</p>

      <div style={{ overflowX: "auto" }}>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "20px",
        }}
      >
        <thead>
          <tr style={{ background: "#eee", color: "black" }}>
            <th style={cell}>Code</th>
            <th style={cell}>Course Name</th>
            <th style={cell}>Credits</th>
            <th style={cell}>Prerequisite</th>
            <th style={cell}>Seats</th>
            <th style={cell}>Status</th>
          </tr>
        </thead>

        <tbody>
          {initialCourses.map((course) => (
            <tr key={course.code}>
              <td style={cell}>
                <Link
                  href={`/registration/courses/${course.code.replace(" ", "-")}`}
                >
                  {course.code}
                </Link>
              </td>

              <td style={cell}>{course.name}</td>

              <td style={cell}>{course.credits}</td>

              <td style={cell}>
                {course.prereq.length > 0
                  ? course.prereq.join(", ")
                  : "None"}
              </td>

              <td style={cell}>
                {course.enrolled}/{MAX_SEATS}
              </td>

              <td style={cell}>
                {course.enrolled >= MAX_SEATS ? (
                  <span style={{ color: "black", fontWeight: "bold" }}>
                    FULL
                  </span>
                ) : (
                  <span style={{ color: "black" }}>
                    {MAX_SEATS - course.enrolled} seats left
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
}

const cell: React.CSSProperties = {
  border: "1px solid #ccc",
  padding: "12px",
  textAlign: "left",
};
