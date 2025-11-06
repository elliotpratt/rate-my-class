import { ClassItem } from '../types';

interface ReviewPageProps {
    classItem: ClassItem;
    onBack: () => void;
}

function ReviewPage({ classItem, onBack }: ReviewPageProps) {
    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <button 
                onClick={onBack}
                className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
                ← Back to Dashboard
            </button>
            <h1 className="text-2xl font-bold mb-4">{classItem.code} - {classItem.name}</h1>
            <p className="text-gray-600">Review page for {classItem.name} coming soon...</p>
        </div>
    );
}

export default ReviewPage