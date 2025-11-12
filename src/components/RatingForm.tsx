import Slider from '@mui/material/Slider'
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import "./form.css";

function MyButton({ title }: { title: string }) {
  return (
    <button>{title}</button>
  );
}

function MySlider({ title, marks }: { title: string, marks: { value: number; label: string; }[] }) {
  return <Slider
    aria-label={title}
    defaultValue={3}
    valueLabelDisplay="auto"
    shiftStep={0.5}
    step={0.1}
    min={1}
    max={5}
    marks={marks}
  />
}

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

function RatingForm() {
  const { courseID } = useParams();
  const navigate = useNavigate();

  const handleCancel = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/reviews/${courseID}`);
  };
  const handleSubmission = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/reviews/${courseID}`);
  };

  return (
    <div className='form-container'>
      <div className='form-card'>
        <h1>FORM FOR {courseID}</h1>
        <h2>Overall rating:</h2>
        <MySlider title="Overall" marks={overallMarks} />
        {/* <MyButton title="1- Would not recommend" /> 
        <MyButton title="2"/>
        <MyButton title="3"/>
        <MyButton title="4"/>
        <MyButton title="5- Would recommend" /> */}

        <br />
        <br />

        <h2>Difficulty:</h2>
        <MySlider title="Difficulty" marks={difficultyMarks} />
        {/* <MyButton title="1- easy" /> 
        <MyButton title="2"/>
        <MyButton title="3"/>
        <MyButton title="4"/>
        <MyButton title="5- very hard" /> */}

        <br />
        <br />

        <h2>Learning:</h2>
        <MySlider title="Learning" marks={learningMarks} />
        {/* <MyButton title="1- Learned nothing" /> 
        <MyButton title="2"/>
        <MyButton title="3"/>
        <MyButton title="4"/>
        <MyButton title="5- Learned a lot" /> */}

        <br />
        <br />

        <h2>Participation:</h2>
        <MySlider title="Participation" marks={participationMarks} />
        {/* <MyButton title="1- Low in class participation" /> 
        <MyButton title="2"/>
        <MyButton title="3"/>
        <MyButton title="4"/>
        <MyButton title="5- High in class participation" /> */}

        <br />
        <br />

        <h2>Workload:</h2>
        <MySlider title="Workload" marks={workloadMarks} />
        {/* <MyButton title="1- Light" /> 
        <MyButton title="2"/>
        <MyButton title="3"/>
        <MyButton title="4"/>
        <MyButton title="Heavy" /> */}

        <br />
        <br />

        <h3>Additional input </h3>
        <textarea className="form-text" />

        <br />
        <br />

        <span>
          <button onClick={handleCancel}>
            Cancel
          </button>
          <button onClick={handleSubmission}>
            Submit
          </button>
        </span>
      </div>
    </div>
  );
}

export default RatingForm