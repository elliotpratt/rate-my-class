import React, {useState, useEffect} from "react";
import ClassCard from "./ClassCard";

function MainDashboard() {
    const [classes, setClasses] = useState([{
        fcc_requirement: "", 
        fcc_requirement_group: "", 
        subject_course: "", 
        subject_course2: "", 
        course_title: "",
        avg_rating: 0,
        num_reviews: 0
    }]);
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
            <ClassCard title={cls.course_title} code={cls.subject_course} group={cls.fcc_requirement} subgroup={cls.fcc_requirement_group} rating={cls.avg_rating} reviewCount={cls.num_reviews} />
            ))}
        </ul>
        </div>
    );
}

export default MainDashboard