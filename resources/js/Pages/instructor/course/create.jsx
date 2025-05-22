// resources/js/Pages/Instructor/CreateCourse.jsx
import { useForm } from '@inertiajs/react';

export default function CreateCourse() {
    const { data, setData, post, errors, processing } = useForm({
        title: '',
        description: '',
        price: '',
        image: null,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('instructor.courses.store'));
    };

    return (
        <div className="max-w-3xl mx-auto mt-8 p-6 bg-white rounded-2xl shadow">
            <h1 className="text-2xl font-bold mb-4">Créer un cours</h1>
            <form onSubmit={submit} encType="multipart/form-data">
                <div className="mb-4">
                    <label className="block text-sm font-medium">Titre</label>
                    <input
                        type="text"
                        value={data.title}
                        onChange={e => setData('title', e.target.value)}
                        className="w-full mt-1 p-2 border rounded"
                    />
                    {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}
                </div>

                <div className="mb-4">
                    <label className="block text-sm font-medium">Description</label>
                    <textarea
                        value={data.description}
                        onChange={e => setData('description', e.target.value)}
                        className="w-full mt-1 p-2 border rounded"
                    />
                    {errors.description && <p className="text-red-500 text-sm">{errors.description}</p>}
                </div>

                <div className="mb-4">
                    <label className="block text-sm font-medium">Prix</label>
                    <input
                        type="number"
                        step="0.01"
                        value={data.price}
                        onChange={e => setData('price', e.target.value)}
                        className="w-full mt-1 p-2 border rounded"
                    />
                    {errors.price && <p className="text-red-500 text-sm">{errors.price}</p>}
                </div>

                <div className="mb-4">
                    <label className="block text-sm font-medium">Image</label>
                    <input
                        type="file"
                        onChange={e => setData('image', e.target.files[0])}
                        className="mt-1"
                    />
                    {errors.image && <p className="text-red-500 text-sm">{errors.image}</p>}
                </div>

                <button
                    type="submit"
                    disabled={processing}
                    className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
                >
                    Créer
                </button>
            </form>
        </div>
    );
}
