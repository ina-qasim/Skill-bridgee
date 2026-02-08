import { useState } from "react";

function Courses({ setPage, onCourseClick }) {

  const courses = [
    {
      id: 1,
      title: "React.js Fundamentals",
      category: "web",
      image: "/react-course.jpg",
      instructor: "Sarah Chen",
      duration: "8 weeks",
      students: "2450 students",
      rating: 4.8,
      level: "Beginner",
      description: "Master the basics of React with hands-on projects and real-world examples.",
    },
    {
      id: 2,
      title: "Advanced TypeScript",
      category: "web",
      image: "/typescript-course.jpg",
      instructor: "John Smith",
      duration: "6 weeks",
      students: "1820 students",
      rating: 4.9,
      level: "Advanced",
      description: "Deep dive into TypeScript advanced features and best practices.",
    },
    {
      id: 3,
      title: "Mobile App Development",
      category: "mobile",
      image: "/mobile-app-development.png",
      instructor: "Emma Wilson",
      duration: "12 weeks",
      students: "1640 students",
      rating: 4.7,
      level: "Intermediate",
      description: "Build native mobile apps with React Native from scratch.",
    },
    {
      id: 4,
      title: "AI & Machine Learning",
      category: "ai",
      image: "/ai-machine-learning.jpg",
      instructor: "Dr. Michael Lee",
      duration: "10 weeks",
      students: "980 students",
      rating: 4.9,
      level: "Advanced",
      description: "Introduction to AI and ML algorithms with practical implementations.",
    },
    {
      id: 5,
      title: "Data Science 101",
      category: "data",
      image: "/data-science-concept.png",
      instructor: "Lisa Brown",
      duration: "8 weeks",
      students: "2100 students",
      rating: 4.6,
      level: "Beginner",
      description: "Learn data analysis and visualization with Python and popular libraries.",
    },
    {
      id: 6,
      title: "Web Design Mastery",
      category: "web",
      image: "/web-design.jpg",
      instructor: "Alex Martinez",
      duration: "7 weeks",
      students: "1540 students",
      rating: 4.8,
      level: "Intermediate",
      description: "Create beautiful and functional websites with modern design principles.",
    },
  ];

  const categories = ["all", "web", "mobile", "ai", "data"];
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredCourses =
    selectedCategory === "all"
      ? courses
      : courses.filter((course) => course.category === selectedCategory);

  const getBadgeColor = (level) => {
    switch (level) {
      case 'Beginner': return '#4caf50';
      case 'Intermediate': return '#ff9800';
      case 'Advanced': return '#f44336';
      default: return '#64748b';
    }
  };

  return (
    <div className="task-page">
      <div style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '36px', marginBottom: '8px' }}>Explore Courses</h1>
        <p style={{ color: '#64748b', fontSize: '18px' }}>Learn new skills from industry experts</p>
      </div>

      {/* CATEGORIES */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '40px', flexWrap: 'wrap' }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              padding: '10px 24px',
              borderRadius: '100px',
              border: 'none',
              background: selectedCategory === cat ? '#ff7e1d' : '#e2e8f0',
              color: selectedCategory === cat ? 'white' : '#475569',
              fontWeight: '700',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* GRID */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
        gap: '32px'
      }}>
        {filteredCourses.map((course) => (
          <div
            className="task-card"
            key={course.id}
            onClick={() => onCourseClick(course)}
            style={{ padding: '0', overflow: 'hidden', cursor: 'pointer' }}
          >
            {/* CARD IMAGE */}
            <div style={{ position: 'relative', height: '220px' }}>
              <img src={course.image} alt={course.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                background: getBadgeColor(course.level),
                color: 'white',
                padding: '6px 14px',
                borderRadius: '8px',
                fontSize: '12px',
                fontWeight: '800'
              }}>
                {course.level}
              </div>
            </div>

            {/* CARD BODY */}
            <div style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '20px', marginBottom: '12px' }}>{course.title}</h3>
              <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '20px', lineHeight: '1.6' }}>{course.description}</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px', color: '#475569', fontSize: '14px', fontWeight: '500' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span>👨‍🏫</span> {course.instructor}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span>⏱️</span> {course.duration}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span>👥</span> {course.students}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '20px', borderTop: '1px solid #f1f5f9' }}>
                <span style={{ color: '#ff7e1d', fontWeight: '800', fontSize: '18px' }}>{course.rating} ★</span>
                <button
                  className="task-btn"
                  style={{ padding: '10px 24px' }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onCourseClick(course);
                  }}
                >
                  Enroll
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


export default Courses;
