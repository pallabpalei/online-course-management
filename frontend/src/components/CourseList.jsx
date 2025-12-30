import api from "../api";

function CourseList({ courses, refreshCourses, selectCourse }) {
  const deleteCourse = async (id) => {
    if (confirm("Are you sure you want to delete this course?")) {
      await api.delete(`/courses/${id}`);
      refreshCourses();
    }
  };

  return (
    <table border="1">
      <thead>
        <tr>
          <th>Course Code</th>
          <th>Course Name</th>
          <th>Category</th>
          <th>Duration</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {courses.map((course) => (
          <tr key={course._id}>
            <td>{course.courseCode}</td>
            <td>{course.courseName}</td>
            <td>{course.category}</td>
            <td>{course.duration}</td>
            <td>
              <button onClick={() => selectCourse(course)}>Edit</button>
              <button onClick={() => deleteCourse(course._id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default CourseList;
