import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import { Review } from '../types';
import Asynch_Prof from './ProfSelector'
import Asynch_Class from './ClassSelector'
import RatingSlider from './RatingSlider'
import "./form.css";

function MyButton({ title }: { title: string }) {
  return (
    <button>{title}</button>
  );
}

function RatingForm() {
  const { courseID } = useParams();
  const navigate = useNavigate();
  const [overall, setOverall] = useState<string>("3.0");
  const [difficulty, setDifficulty] = useState<string>("3.0");
  const [learning, setLearning] = useState<string>("3.0");
  const [participation, setParticipation] = useState<string>("3.0");
  const [workload, setWorkload] = useState<string>("3.0");
  const [text, setText] = useState<string>("");
  const [prof, setProf] = useState<string | null>(null);
  const [professors, setProfessors] = useState<[]>([]);
  const [showConfirm, setShowConfirm] = useState(false);

  const overallMarks = [
    { value: 1, label: 'Would not recommend' },
    { value: 5, label: 'Would recommend' }
  ];
  const difficultyMarks = [
    { value: 1, label: 'Easy' },
    { value: 5, label: 'Hard' }
  ];
  const learningMarks = [
    { value: 1, label: 'Learned nothing' },
    { value: 5, label: 'Learned a lot' }
  ];
  const participationMarks = [
    { value: 1, label: 'Low in-class participation' },
    { value: 5, label: 'High in-class participation' }
  ];
  const workloadMarks = [
    { value: 1, label: 'Light' },
    { value: 5, label: 'Heavy' }
  ];

  const changeOverall = (event: Event, value: number) => {
    setOverall(value.toFixed(1));
  }
  const changeDifficulty = (event: Event, value: number) => {
    setDifficulty(value.toFixed(1));
  }
  const changeLearning = (event: Event, value: number) => {
    setLearning(value.toFixed(1));
  }
  const changeParticipation = (event: Event, value: number) => {
    setParticipation(value.toFixed(1));
  }
  const changeWorkload = (event: Event, value: number) => {
    setWorkload(value.toFixed(1));
  }
  const getText = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value)
  }

  const handleProfChange = (e: React.SyntheticEvent<Element, Event>, value: null) => {
    e.preventDefault();
    setProf(value);
  };
  const handleCancel = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/reviews/${courseID}`);
  };
  const handleSubmission = (e: React.FormEvent) => {
    e.preventDefault();

    const rev: Review = {
      course: courseID ?? "",
      review: text,
      name: "Anonymous Student",
      date: new Date(), // returns current date
      professor: prof ?? "",
      overall: overall,
      difficulty: difficulty,
      learning: learning,
      participation: participation,
      workload: workload
    }

    fetch('http://localhost:4000/api/form/submit', {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(rev), // send review to backend
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error('Network not responding');
        }
        return res.json();
      })
      .catch((err) => {
        console.error('Fetch error:', err);
      });

    navigate(`/reviews/${courseID}`);
  };

  // get list of possible professors from backend
  useEffect(() => {
    fetch('http://localhost:4000/api/form/professors')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Network not responding');
        }
        return res.json();
      })
      .then((data) => {
        // Map backend rows to ClassItem; backend provides fields like subject_course and course_title.
        const professors = (data.profs || []);
        setProfessors(professors);
      })
      .catch((err) => {
        console.error('Fetch error:', err);
      });
  }, []);

  return (
    <div className='form-container'>
      <div className='form-card'>
        <h1 className='form-title'>Review Form for {courseID}</h1>
        {/* <br />
        <br />
        <Asynch_Class className="form-dropdown"/> */}
        <br />
        <br />
        <Asynch_Prof handleChange={handleProfChange} profs={professors}/>
        <h2>Overall rating:</h2>
        <RatingSlider title="Overall" marks={overallMarks} handleChange={changeOverall}/>
        {/* <MyButton title="1- Would not recommend" /> 
        <MyButton title="2"/>
        <MyButton title="3"/>
        <MyButton title="4"/>
        <MyButton title="5- Would recommend" /> */}

        <br />
        <br />

        <h2>Difficulty:</h2>
        <RatingSlider title="Difficulty" marks={difficultyMarks} handleChange={changeDifficulty}/>
        {/* <MyButton title="1- easy" /> 
        <MyButton title="2"/>
        <MyButton title="3"/>
        <MyButton title="4"/>
        <MyButton title="5- very hard" /> */}

        <br />
        <br />

        <h2>Learning:</h2>
        <RatingSlider title="Learning" marks={learningMarks} handleChange={changeLearning}/>
        {/* <MyButton title="1- Learned nothing" /> 
        <MyButton title="2"/>
        <MyButton title="3"/>
        <MyButton title="4"/>
        <MyButton title="5- Learned a lot" /> */}

        <br />
        <br />

        <h2>Participation:</h2>
        <RatingSlider title="Participation" marks={participationMarks} handleChange={changeParticipation}/>
        {/* <MyButton title="1- Low in class participation" /> 
        <MyButton title="2"/>
        <MyButton title="3"/>
        <MyButton title="4"/>
        <MyButton title="5- High in class participation" /> */}

        <br />
        <br />

        <h2>Workload:</h2>
        <RatingSlider title="Workload" marks={workloadMarks} handleChange={changeWorkload}/>
        {/* <MyButton title="1- Light" /> 
        <MyButton title="2"/>
        <MyButton title="3"/>
        <MyButton title="4"/>
        <MyButton title="Heavy" /> */}

        <br />
        <br />

        <h3>Additional input </h3>
        <textarea placeholder="Write your review" onChange={getText} className="form-text" />
        <br />
        <br />

        <div className='form-buttons'>
          <button className='form-cancel' onClick={handleCancel}>
            Cancel
          </button>
          <button
            className='form-submit'
            onClick={(e) => {
              e.preventDefault();
              setShowConfirm(true); // opens popup
            }}
          >
            Submit
          </button>
        </div>
{showConfirm && (
  <div className="modal-overlay">
    <div className="modal-card">
      <h3>Are you sure you want to add this review?</h3>

      <div className="modal-buttons">
        <button
          className="modal-cancel"
          onClick={() => setShowConfirm(false)}
        >
          Cancel
        </button>

        <button
          className="modal-confirm"
          onClick={handleSubmission}
        >
          Yes, submit
        </button>
      </div>
    </div>
  </div>
)}

      </div>
    </div>
  );
}

export default RatingForm