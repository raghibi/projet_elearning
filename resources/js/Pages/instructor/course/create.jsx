import { useForm } from '@inertiajs/react';
import { PlusCircle, Trash2 } from 'lucide-react';

export default function CreateCourse() {
  const { data, setData, post, errors, processing } = useForm({
    title: '',
    description: '',
    price: '',
    is_premium: false,
    category: '',
    image: null,
    chapters: [
      {
        title: '',
        description: '',
        sections: [
          {
            title: '',
            content: '',
            medias: [],
          },
        ],
      },
    ],
  });

  const handleImageChange = (e) => setData('image', e.target.files[0]);

  const addChapter = () => {
    setData('chapters', [
      ...data.chapters,
      { title: '', description: '', sections: [{ title: '', content: '', medias: [] }] },
    ]);
  };

  const removeChapter = (index) => {
    setData('chapters', data.chapters.filter((_, i) => i !== index));
  };

  const updateChapter = (index, field, value) => {
    const chapters = [...data.chapters];
    chapters[index][field] = value;
    setData('chapters', chapters);
  };

  const addSection = (chapterIndex) => {
    const chapters = [...data.chapters];
    chapters[chapterIndex].sections.push({ title: '', content: '', medias: [] });
    setData('chapters', chapters);
  };

  const removeSection = (chapterIndex, sectionIndex) => {
    const chapters = [...data.chapters];
    chapters[chapterIndex].sections = chapters[chapterIndex].sections.filter((_, i) => i !== sectionIndex);
    setData('chapters', chapters);
  };

  const updateSection = (chapterIndex, sectionIndex, field, value) => {
    const chapters = [...data.chapters];
    chapters[chapterIndex].sections[sectionIndex][field] = value;
    setData('chapters', chapters);
  };

  const addMedia = (chapterIndex, sectionIndex) => {
    const chapters = [...data.chapters];
    chapters[chapterIndex].sections[sectionIndex].medias.push({ type: 'image', file: null });
    setData('chapters', chapters);
  };

  const removeMedia = (chapterIndex, sectionIndex, mediaIndex) => {
    const chapters = [...data.chapters];
    chapters[chapterIndex].sections[sectionIndex].medias =
      chapters[chapterIndex].sections[sectionIndex].medias.filter((_, i) => i !== mediaIndex);
    setData('chapters', chapters);
  };

  const updateMedia = (chapterIndex, sectionIndex, mediaIndex, field, value) => {
    const chapters = [...data.chapters];
    chapters[chapterIndex].sections[sectionIndex].medias[mediaIndex][field] = value;
    setData('chapters', chapters);
  };

  const submit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', data.title);
    formData.append('description', data.description);
    formData.append('price', data.price);
    formData.append('is_premium', data.is_premium ? '1' : '0');
    formData.append('category', data.category);
    if (data.image) formData.append('image', data.image);

    data.chapters.forEach((chapter, i) => {
      formData.append(`chapters[${i}][title]`, chapter.title);
      formData.append(`chapters[${i}][description]`, chapter.description || '');

      chapter.sections.forEach((section, j) => {
        formData.append(`chapters[${i}][sections][${j}][title]`, section.title);
        formData.append(`chapters[${i}][sections][${j}][content]`, section.content);

        section.medias.forEach((media, k) => {
          formData.append(`chapters[${i}][sections][${j}][medias][${k}][type]`, media.type);
          if (media.file) {
            formData.append(`chapters[${i}][sections][${j}][medias][${k}][file]`, media.file);
          }
        });
      });
    });

    post(route('instructor.courses.store'), {
      data: formData,
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md mt-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Créer un cours</h1>

      <form onSubmit={submit} encType="multipart/form-data" className="space-y-6">

        {/* Titre & Prix */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 uppercase mb-1">Titre</label>
            <input
              type="text"
              value={data.title}
              onChange={(e) => setData('title', e.target.value)}
              placeholder="Titre du cours"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            {errors.title && <p className="text-xs text-red-600 mt-1">{errors.title}</p>}
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 uppercase mb-1">Prix</label>
            <input
              type="number"
              step="0.01"
              value={data.price}
              onChange={(e) => setData('price', e.target.value)}
              placeholder="Ex: 29.99"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            {errors.price && <p className="text-xs text-red-600 mt-1">{errors.price}</p>}
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-medium text-gray-600 uppercase mb-1">Description</label>
          <textarea
            rows="3"
            value={data.description}
            onChange={(e) => setData('description', e.target.value)}
            placeholder="Décrivez brièvement le cours"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          ></textarea>
          {errors.description && <p className="text-xs text-red-600 mt-1">{errors.description}</p>}
        </div>

        {/* Premium & Catégorie */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={data.is_premium}
              onChange={(e) => setData('is_premium', e.target.checked)}
              id="premium"
              className="h-4 w-4 text-purple-600 focus:ring-purple-500 rounded"
            />
            <label htmlFor="premium" className="text-sm text-gray-700">Premium</label>
          </div>

          <div className="flex-1">
            <label className="block text-xs font-medium text-gray-600 uppercase mb-1">Catégorie</label>
            <input
              type="text"
              value={data.category}
              onChange={(e) => setData('category', e.target.value)}
              placeholder="Programmation, Design..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>

        {/* Image */}
        <div>
          <label className="block text-xs font-medium text-gray-600 uppercase mb-1">Image du cours</label>
          <input
            type="file"
            onChange={handleImageChange}
            accept="image/*"
            className="px-3 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          {errors.image && <p className="text-xs text-red-600 mt-1">{errors.image}</p>}
        </div>

        {/* Chapitres */}
        <div className="space-y-6">
          {data.chapters.map((chapter, ci) => (
            <div key={ci} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-semibold text-purple-700">Chapitre {ci + 1}</h3>
                <button
                  type="button"
                  onClick={() => removeChapter(ci)}
                  className="text-red-600 hover:text-red-800 text-sm flex items-center"
                >
                  <Trash2 size={14} className="mr-1" /> Supprimer
                </button>
              </div>

              <div className="space-y-3">
                <input
                  type="text"
                  value={chapter.title}
                  onChange={(e) => updateChapter(ci, 'title', e.target.value)}
                  placeholder="Titre du chapitre"
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                {errors[`chapters.${ci}.title`] && <p className="text-xs text-red-600">{errors[`chapters.${ci}.title`]}</p>}

                <textarea
                  rows="2"
                  value={chapter.description}
                  onChange={(e) => updateChapter(ci, 'description', e.target.value)}
                  placeholder="Description du chapitre"
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
                />

                {/* Sections */}
                {chapter.sections.map((section, si) => (
                  <div key={si} className="mt-4 border border-gray-300 rounded p-3 bg-white">
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="text-sm font-semibold text-purple-600">Section {si + 1}</h4>
                      <button
                        type="button"
                        onClick={() => removeSection(ci, si)}
                        className="text-red-600 hover:text-red-800 text-xs"
                      >
                        Supprimer
                      </button>
                    </div>

                    <input
                      type="text"
                      value={section.title}
                      onChange={(e) => updateSection(ci, si, 'title', e.target.value)}
                      placeholder="Titre de la section"
                      className="w-full px-3 py-2 border border-gray-300 rounded mb-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />

                    <textarea
                      rows="3"
                      value={section.content}
                      onChange={(e) => updateSection(ci, si, 'content', e.target.value)}
                      placeholder="Contenu de la section"
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />

                    {/* Médias */}
                    <div className="mt-3 space-y-2">
                      {section.medias.map((media, mi) => (
                        <div key={mi} className="flex items-center space-x-2 bg-purple-50 p-2 rounded">
                          <select
                            value={media.type}
                            onChange={(e) => updateMedia(ci, si, mi, 'type', e.target.value)}
                            className="text-xs border border-gray-300 rounded px-2 py-1"
                          >
                            <option value="image">Image</option>
                            <option value="video">Vidéo</option>
                          </select>
                          <input
                            type="file"
                            accept={media.type === 'image' ? 'image/*' : 'video/*'}
                            onChange={(e) => updateMedia(ci, si, mi, 'file', e.target.files[0])}
                            className="text-xs border border-gray-300 rounded px-2 py-1"
                          />
                          <button
                            type="button"
                            onClick={() => removeMedia(ci, si, mi)}
                            className="text-red-600 hover:text-red-800"
                            aria-label="Supprimer média"
                          >
                            ✖
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() => addMedia(ci, si)}
                        className="text-xs text-purple-700 hover:text-purple-900"
                      >
                        + Ajouter un média
                      </button>
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => addSection(ci)}
                  className="text-xs text-purple-700 hover:text-purple-900"
                >
                  + Ajouter une section
                </button>
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={addChapter}
            className="inline-flex items-center text-sm text-purple-700 hover:text-purple-900 font-medium"
          >
            <PlusCircle size={16} className="mr-1" /> Ajouter un chapitre
          </button>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={processing}
          className="w-full py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition"
        >
          {processing ? 'Enregistrement...' : 'Créer le cours'}
        </button>
      </form>
    </div>
  );
}
