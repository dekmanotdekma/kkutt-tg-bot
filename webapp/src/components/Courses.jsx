import { DATA } from '../data';
import CourseDetail from './CourseDetail';
import { useState } from 'react';

export default function Courses() {
  const [selectedCourse, setSelectedCourse] = useState(null);

  if (selectedCourse) {
    return <CourseDetail course={selectedCourse} onClose={() => setSelectedCourse(null)} />;
  }

  return (
    <div>
      <div className="tab-header">
        <h2>Курсы ДПО</h2>
        <p>Выберите интересующий курс</p>
      </div>
      {DATA.courses.map(course => (
        <div key={course.id} className="course-card" onClick={() => setSelectedCourse(course)}>
          <h3>{course.name}</h3>
          <div className="course-meta">
            <span>⏱ {course.hours}</span>
            <span>📖 {course.form}</span>
          </div>
          <div className="course-price">{course.price}</div>
        </div>
      ))}
    </div>
  );
}
