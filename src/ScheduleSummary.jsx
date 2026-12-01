function ScheduleSummary({ selectedCourses, onRemoveCourse }) {
    const totalCredits = selectedCourses.reduce(
        (total, course) => total + course.credits, 0);

    return (
        <section>
            <h2>Courses Schedled</h2>
            {selectedCourses.length === 0 ? (
                <p>No courses currently selected.</p>) : (
                <>
                    <ul>
                        {selectedCourses.map((course) => (
                            <li key={course.id}>
                                <strong>{course.code}</strong> - {course.title}(
                                {course.credits} credits)
                                <button onClick={() => onRemoveCourse(course)}>Remove</button>
                            </li>
                        ))}
                    </ul>
                    <p>Total Credits {totalCredits}</p>
                </>
            )}
        </section>
    );
}
export default ScheduleSummary;