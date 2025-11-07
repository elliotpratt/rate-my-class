function MyButton({ title }: { title: string }) {
  return (
    <button>{title}</button>
  );
}

const TextField = () => {
  return <input name="text response" />;
};

function RatingForm() {
  return (
    <div>
      <h1>FORM</h1>
      <h2>Overall rating:</h2>
      <MyButton title="1- Would not recommend" /> 
      <MyButton title="2"/>
      <MyButton title="3"/>
      <MyButton title="4"/>
      <MyButton title="5- Would recommend" />
      <br/>
      <br/>
       <h2>Difficulty:</h2>
      <MyButton title="1- easy" /> 
      <MyButton title="2"/>
      <MyButton title="3"/>
      <MyButton title="4"/>
      <MyButton title="5- very hard" />

      <br/>
      <br/>
       <h2>Learning:</h2>
      <MyButton title="1- Learned nothing" /> 
      <MyButton title="2"/>
      <MyButton title="3"/>
      <MyButton title="4"/>
      <MyButton title="5- Learned a lot" />

      <br/>
      <br/>
       <h2>Participation:</h2>
      <MyButton title="1- Low in class participation" /> 
      <MyButton title="2"/>
      <MyButton title="3"/>
      <MyButton title="4"/>
      <MyButton title="5- High in class participation" />

      <br/>
      <br/>
       <h2>Work load:</h2>
      <MyButton title="1- Light" /> 
      <MyButton title="2"/>
      <MyButton title="3"/>
      <MyButton title="4"/>
      <MyButton title="Heavy" />

      
      <br/>
      <br/>
      <h3>Additional input </h3>
      <TextField />
      
    </div>
  );
}


export default RatingForm