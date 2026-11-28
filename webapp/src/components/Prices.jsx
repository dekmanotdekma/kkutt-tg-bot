import { DATA } from '../data';
import CourseDetail from './CourseDetail';
import { useState } from 'react';

export default function Prices() {
  const [selectedCourse, setSelectedCourse] = useState(null);

  if (selectedCourse) {
    return <CourseDetail course={selectedCourse} onClose={() => setSelectedCourse(null)} />;
  }

  return (
    <div>
      <div className="tab-header">
        <h2>Стоимость</h2>
        <p>Актуальные цены на курсы</p>
      </div>
      {DATA.courses.map(course => (
        <div key={course.id} className="price-card" onClick={() => setSelectedCourse(course)}>
          <div className="name">
            {course.name}
            <span className="hours">{course.hours} · {course.form}</span>
          </div>
          <div className="price">{course.price}</div>
        </div>
      ))}
    </div>
  );
}
