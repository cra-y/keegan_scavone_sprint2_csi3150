/**
 * COMPONENT: App.jsx (Main Parent Component)
 * ------------------------------------------
 * This is the main component of the app.
 * It stores the `selectedCourses` state (the courses the user has added).
 * It passes data and functions down to child components.
 */
import { useState } from "react";
import { COURSES } from "./courses";
import CourseList from "./CourseList";
import ScheduleSummary from "./ScheduleSummary";

function App() {
  const [selectedCourses, setSelectedCourses] = useState([]);

  // Adds a course to selectedCourses if it is not already in the list
  function handleAddCourse(course) {
    // .some() checks if at least one course in selectedCourses already has the same id (returns true or false)
    const alreadyAdded = selectedCourses.some((item) => item.id === course.id);
    if (alreadyAdded) return;

    setSelectedCourses([...selectedCourses, course]); // fix: setSelectedCourses passes the same array twice so it doesn't do anything. Created a setter function to detect that the state changed and to show the course count
  }

  function handleRemoveCourse(courseToRemove) {
    setSelectedCourses((currentCourses) =>
      currentCourses.filter((course) => course.id !== courseToRemove.id)
    );
  }

  return (
    <main>
      <h1>OU CSE Semester Course Planner</h1>
      <p>Selected Courses: {selectedCourses.length}</p>

      <CourseList courses={COURSES} onAddCourse={handleAddCourse} />

      <hr />
      {/* ticket 2 */}
      <ScheduleSummary selectedCourses={selectedCourses}
        onRemoveCourse={handleRemoveCourse} />
    </main>
  );
}

export default App;
