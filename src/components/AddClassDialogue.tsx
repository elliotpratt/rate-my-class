interface AddClassDialogProps {
    open: boolean;
    onClose: () => void;
}

function AddClassDialogue({ open, onClose }: AddClassDialogProps) {
    if (!open) return null;
    
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg max-w-md w-full">
                <h1 className="text-xl font-bold mb-4">Add Class</h1>
                <p className="text-gray-600 mb-4">Class addition functionality coming soon...</p>
                <button 
                    onClick={onClose}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                    Close
                </button>
            </div>
        </div>
    );
}

export default AddClassDialogue