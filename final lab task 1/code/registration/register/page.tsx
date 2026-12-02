"use client";

import { useState } from "react";
import {
  student,
  initialCourses,
  MAX_CREDITS,
  MAX_SEATS,
  type Course,
} from "../data";

type Message = {
  text: string;
  type: "success" | "error";
};

type CourseRowProps = {
  course: Course;
  onTake: (code: string) => void;
};

function CourseRow({ course, onTake }: CourseRowProps) {
  return (
    <tr>
      <td style={cell}>{course.code}</td>
      <td style={cell}>{course.name}</td>
      <td style={cell}>{course.credits}</td>
      <td style={cell}>
        {course.prereq.length > 0
          ? course.prereq.join(", ")
          : "None"}
      </td>
      <td style={cell}>{course.enrolled}/{MAX_SEATS}</td>
      <td style={cell}>
        {course.enrolled >= MAX_SEATS ? (
          <strong style={{ color: "black" }}>FULL</strong>
        ) : (
          <span style={{ color: "black" }}>
            {MAX_SEATS - course.enrolled} seats left
          </span>
        )}
      </td>
      <td style={cell}>
        <button aria-label={`Take ${course.code}`} onClick={() => onTake(course.code)}>
          Take
        </button>
      </td>
    </tr>
  );
}

type RegisteredListProps = {
  courses: Course[];
  onDrop: (code: string) => void;
  totalCredits: number;
};

function RegisteredList({
  courses,
  onDrop,
  totalCredits,
}: RegisteredListProps) {
  return (
    <aside className="panel registered-panel">
      <h2>Registered Courses</h2>

      {courses.length === 0 ? (
        <p>No courses registered yet.</p>
      ) : (
        <table style={tableStyle}>
          <thead>
            <tr style={{ background: "#eee", color: "black" }}>
              <th style={cell}>Code</th>
              <th style={cell}>Course Name</th>
              <th style={cell}>Credits</th>
              <th style={cell}>Action</th>
            </tr>
          </thead>

          <tbody>
            {courses.map((course) => (
              <tr key={course.code}>
                <td style={cell}>{course.code}</td>
                <td style={cell}>{course.name}</td>
                <td style={cell}>{course.credits}</td>
                <td style={cell}>
                  <button
                    aria-label={`Drop ${course.code}`}
                    onClick={() => onDrop(course.code)}
                    style={{ background: "#eee", color: "black" }}
                  >
                    Drop
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <h3 className="credit-total">
        Total Credits: {totalCredits} / {MAX_CREDITS}
      </h3>
    </aside>
  );
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);

  const [registered, setRegistered] = useState<Course[]>([]);

  const [message, setMessage] = useState<Message | null>(null);

  const totalCredits = registered.reduce(
    (sum, course) => sum + course.credits,
    0
  );

  function handleTake(code: string) {
    const course = courses.find((c) => c.code === code);

    if (!course) return;

    // 1. Duplicate Check
    if (registered.some((c) => c.code === code)) {
      setMessage({
        text: `You have already taken ${course.code}.`,
        type: "error",
      });
      return;
    }

    // 2. Prerequisite Check
    const missingPrereq = course.prereq.find(
      (p) => !student.completed.includes(p)
    );

    if (missingPrereq) {
      setMessage({
        text: `Cannot take ${course.code}. Prerequisite not completed: ${missingPrereq}.`,
        type: "error",
      });
      return;
    }

    // 3. Seat Limit Check
    if (course.enrolled >= MAX_SEATS) {
      setMessage({
        text: `${course.code} is FULL (40/40).`,
        type: "error",
      });
      return;
    }

    // 4. Credit Limit Check
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        text: `Cannot take ${course.code}. Credit limit is 17 (you have ${totalCredits} cr).`,
        type: "error",
      });
      return;
    }

    // All checks passed
    setRegistered((prev) => [...prev, course]);

    setCourses((prev) =>
      prev.map((c) =>
        c.code === code
          ? { ...c, enrolled: c.enrolled + 1 }
          : c
      )
    );

    setMessage({
      text: `${course.code} registered successfully.`,
      type: "success",
    });
  }

  function handleDrop(code: string) {
    const course = registered.find((c) => c.code === code);

    if (!course) return;

    setRegistered((prev) =>
      prev.filter((c) => c.code !== code)
    );

    setCourses((prev) =>
      prev.map((c) =>
        c.code === code
          ? { ...c, enrolled: c.enrolled - 1 }
          : c
      )
    );

    setMessage({
      text: `${course.code} dropped successfully.`,
      type: "success",
    });
  }

  return (
    <div className="registration-page">
      <h1>Course Registration</h1>

      {/* Student Information */}
      <div style={infoBox} className="student-banner">
        <h2>Student Information</h2>
        <p><b>Name:</b> {student.name}</p>
        <p><b>Student ID:</b> {student.id}</p>
        <p>
          <b>Completed Courses:</b>{" "}
          {student.completed.join(", ")}
        </p>
      </div>

      {/* Message Area */}
      <div className="message-slot" aria-live="polite" aria-atomic="true">
      {message && (
        <div
          style={{
            padding: "0",
            borderRadius: "0",
            background:
              "transparent",
            color:
              message.type === "success" ? "#166534" : "#991b1b",
            fontWeight: "bold",
          }}
        >
          {message.text}
        </div>
      )}

      </div>
      <div className="registration-grid">
      <section>
      {/* Offered Courses */}
      <h2 style={{ marginTop: "0" }}>
        Offered Courses
      </h2>

      <div style={{ overflowX: "auto" }}>
        <table style={tableStyle}>
          <thead>
            <tr style={{ background: "#eee", color: "black" }}>
              <th style={cell}>Code</th>
              <th style={cell}>Course Name</th>
              <th style={cell}>Credits</th>
              <th style={cell}>Prerequisite</th>
              <th style={cell}>Seats</th>
              <th style={cell}>Status</th>
              <th style={cell}>Action</th>
            </tr>
          </thead>

          <tbody>
            {courses.map((course) => (
              <CourseRow
                key={course.code}
                course={course}
                onTake={handleTake}
              />
            ))}
          </tbody>
        </table>
      </div>

      </section>
      {/* Registered Courses */}
      <RegisteredList
        courses={registered}
        onDrop={handleDrop}
        totalCredits={totalCredits}
      />
      </div>
    </div>
  );
}

const cell: React.CSSProperties = {
  border: "1px solid #ccc",
  padding: "9px 10px",
  textAlign: "left",

};

const tableStyle: React.CSSProperties = {
  width: "100%",
  borderCollapse: "collapse",
  marginTop: "15px",
};

const infoBox: React.CSSProperties = {
  background: "white",
  padding: "0",
  borderRadius: "0",
};
