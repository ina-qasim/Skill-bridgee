import React, { useState } from 'react';

function Enrolled({ course, setPage }) {
    const [isEnrolled, setIsEnrolled] = useState(false);
    const [isWishlisted, setIsWishlisted] = useState(false);

    if (!course) {
        return (
            <div className="task-page" style={{ textAlign: 'center', padding: '100px' }}>
                <h2>No course selected</h2>
                <button className="task-btn" onClick={() => setPage('courses')}>Back to Courses</button>
            </div>
        );
    }

    const modules = [
        { title: "Introduction to React", lessons: "5 lessons" },
        { title: "Components & JSX", lessons: "6 lessons" },
        { title: "Hooks Deep Dive", lessons: "8 lessons" },
        { title: "State Management", lessons: "7 lessons" },
        { title: "Routing & Navigation", lessons: "5 lessons" },
        { title: "Building Projects", lessons: "10 lessons" },
    ];

    return (
        <div className="task-page" style={{ maxWidth: '900px', margin: '0 auto', padding: '24px 20px' }}>
            {/* BACK BUTTON */}
            <button
                onClick={() => setPage('courses')}
                style={{
                    background: 'none',
                    border: 'none',
                    color: '#ff7e1d',
                    fontWeight: '700',
                    fontSize: '14px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    marginBottom: '20px',
                    padding: '0'
                }}
            >
                ← Back to Courses
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: '24px', alignItems: 'start' }}>

                {/* MAIN CONTENT */}
                <div>
                    {/* HERO IMAGE */}
                    <div style={{
                        width: '100%',
                        height: '240px',
                        borderRadius: '16px',
                        overflow: 'hidden',
                        marginBottom: '24px',
                        boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
                    }}>
                        <img
                            src={course.image}
                            alt={course.title}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    </div>

                    {/* COURSE INFO */}
                    <div className="task-card" style={{ padding: '24px', marginBottom: '24px' }}>
                        <h1 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '16px', color: '#0f172a' }}>{course.title}</h1>

                        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '20px', color: '#64748b', fontWeight: '600', fontSize: '13px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <span>👨‍🏫</span> {course.instructor}
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                ⭐ {course.rating}
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                👥 {course.students.split(' ')[0]}
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                ⏱️ {course.duration}
                            </div>
                        </div>

                        <p style={{ fontSize: '15px', lineHeight: '1.6', color: '#475569', marginBottom: '16px' }}>
                            {course.description}
                        </p>

                        <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>What you'll learn:</h3>
                        <ul style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr',
                            gap: '8px',
                            listStyle: 'none',
                            padding: '0',
                            color: '#475569',
                            fontSize: '14px'
                        }}>
                            {["JSX and component fundamentals", "Hooks (useState, useEffect, useContext)", "Props and state management"].map((item, i) => (
                                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <span style={{ color: '#4caf50' }}>✓</span> {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* MODULES SECTION */}
                    <h2 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '16px', color: '#0f172a' }}>Modules</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {modules.slice(0, 4).map((module, index) => (
                            <div
                                key={index}
                                className="task-card"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '16px',
                                    padding: '14px 18px',
                                    cursor: 'pointer'
                                }}
                            >
                                <div style={{
                                    width: '32px',
                                    height: '32px',
                                    borderRadius: '50%',
                                    background: '#ff7e1d',
                                    color: 'white',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontWeight: '800',
                                    fontSize: '14px'
                                }}>
                                    {index + 1}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <h4 style={{ fontSize: '15px', fontWeight: '700' }}>{module.title}</h4>
                                    <span style={{ fontSize: '12px', color: '#64748b' }}>{module.lessons}</span>
                                </div>
                                <span style={{ fontSize: '16px', color: '#cbd5e1' }}>▶</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* SIDEBAR */}
                <div style={{ position: 'sticky', top: '24px' }}>
                    <div className="task-card" style={{ padding: '20px' }}>
                        <div style={{ fontSize: '24px', fontWeight: '800', marginBottom: '16px', color: '#0f172a' }}>$49.99</div>

                        <button
                            className="task-btn"
                            onClick={() => setIsEnrolled(!isEnrolled)}
                            style={{
                                width: '100%',
                                height: '48px',
                                padding: '12px',
                                fontSize: '16px',
                                marginBottom: '12px',
                                background: isEnrolled ? '#00a651' : '#ff7e1d'
                            }}
                        >
                            {isEnrolled ? 'Enrolled' : 'Enroll Now'}
                        </button>
                        <button
                            onClick={() => setIsWishlisted(!isWishlisted)}
                            style={{
                                width: '100%',
                                height: '48px',
                                padding: '12px',
                                fontSize: '16px',
                                background: isWishlisted ? '#e30613' : '#e2e8f0',
                                border: 'none',
                                borderRadius: '12px',
                                color: isWishlisted ? 'white' : '#0f172a',
                                fontWeight: '700',
                                cursor: 'pointer'
                            }}
                        >
                            {isWishlisted ? 'Remove' : 'Wishlist'}
                        </button>

                        <div style={{ marginTop: '20px' }}>
                            <p style={{ fontWeight: '700', marginBottom: '12px', color: '#475569', fontSize: '14px' }}>Includes:</p>
                            <ul style={{ listStyle: 'none', padding: '0', display: 'flex', flexDirection: 'column', gap: '8px', color: '#64748b', fontSize: '13px' }}>
                                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <span style={{ color: '#4caf50' }}>✓</span> Video lessons
                                </li>
                                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <span style={{ color: '#4caf50' }}>✓</span> Coding exercises
                                </li>
                                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <span style={{ color: '#4caf50' }}>✓</span> Certificate
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Enrolled;

