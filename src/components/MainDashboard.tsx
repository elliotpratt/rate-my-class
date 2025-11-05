import React, {useState, useEffect} from "react";
import ClassCard from "./ClassCard";

function MainDashboard() {
    const exampleClass = {
        title: 'Introduction to Biology',
        code: 'BIO 100',
        instructor: 'Dr. Sarah Johnson',
        department: 'Science',
        description: 'Fundamental concepts in biology including cell structure, genetics, and evolution.',
        rating: 4.3,
        reviewCount: 45,
    };

    const [classes, setClasses] = useState([{fcc_requirement: "", fcc_requirement_group: "", subject_course: "", subject_course2: "", course_title: ""}]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:3000/api/main')
        .then((res) => {
            if (!res.ok) {
            throw new Error('Network not responding');
            }
            return res.json();
        })
        .then((data) => {
            setClasses(data);
            setLoading(false);
        })
        .catch((err) => {
            console.error('Fetch error:', err);
            setLoading(false);
        });
    }, []);

    if (loading) return <p>Loading classes...</p>;

    return (
        <div>
        <ul>
            {classes.map((cls) => (
            <ClassCard title={cls.course_title} code={cls.subject_course} department={cls.fcc_requirement} rating={5} reviewCount={67} />
            ))}
        </ul>
        </div>
    );
}

export default MainDashboard