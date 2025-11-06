import { useParams } from "react-router-dom";

function ReviewPage() {
    const { courseID } = useParams();

    return (
        <h1>{courseID?.toUpperCase()}</h1>
    );
}

export default ReviewPage