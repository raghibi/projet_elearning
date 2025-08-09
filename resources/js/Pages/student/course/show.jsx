import React, { useState, useEffect, useRef } from 'react';
import { ChevronRight, ChevronDown, Book, CheckCircle, Play, Image } from 'lucide-react';

const CourseViewer = ({ course }) => {
    console.log(course);
  const [viewedSections, setViewedSections] = useState(new Set());
  const [expandedChapters, setExpandedChapters] = useState(new Set([0]));
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const sectionRefs = useRef({});
  const courseData = course || defaultCourse;

  // Observer pour détecter quand les sections sont visibles
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
            const sectionId = entry.target.getAttribute('data-section-id');
            if (sectionId) {
              setViewedSections(prev => new Set([...prev, sectionId]));
            }
          }
        });
      },
      {
        threshold: 0.5,
        rootMargin: '-100px 0px -100px 0px'
      }
    );

    Object.values(sectionRefs.current).forEach(ref => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const toggleChapter = (chapterIndex) => {
    const newExpanded = new Set(expandedChapters);
    if (newExpanded.has(chapterIndex)) {
      newExpanded.delete(chapterIndex);
    } else {
      newExpanded.add(chapterIndex);
    }
    setExpandedChapters(newExpanded);
  };

  const isSectionViewed = (chapterIndex, sectionIndex) => {
    const sectionId = `${chapterIndex}-${sectionIndex}`;
    return viewedSections.has(sectionId);
  };

  const getTotalSections = () => {
    return courseData.chapters.reduce((total, chapter) => total + chapter.sections.length, 0);
  };

  const getViewedCount = () => {
    return viewedSections.size;
  };

  const getProgressPercentage = () => {
    const total = getTotalSections();
    const viewed = getViewedCount();
    return total > 0 ? Math.round((viewed / total) * 100) : 0;
  };

  const scrollToSection = (chapterIndex, sectionIndex) => {
    const sectionId = `${chapterIndex}-${sectionIndex}`;
    const element = sectionRefs.current[sectionId];
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const MediaComponent = ({ media }) => {
    if (!media) return null;

    // Construction du chemin vers le fichier média
    const getMediaPath = (path) => {
      // Si l'URL contient déjà http/https, on l'utilise directement (pour la démo
      // Sinon, on construit le chemin vers storage/medias
      return `/storage/${path}`;
    };

    if (media.type === 'video') {
      return (
        <div className="mb-6">
          <video
            controls
            className="w-full rounded-2xl shadow-md"
            preload="metadata"
          >
            <source src={getMediaPath(media.path)} type="video/mp4" />
            Votre navigateur ne supporte pas la lecture vidéo.
          </video>
        </div>
      );
    }

    if (media.type === 'image') {
      return (
        <div className="mb-6">
          <img
            src={getMediaPath(media.path)}
            alt="Contenu du cours"
            className="w-full rounded-2xl shadow-md"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/600x300/E5E7EB/9CA3AF?text=Image+non+disponible';
            }}
          />
        </div>
      );
    }

    return null;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <div className={`${sidebarOpen ? 'w-80' : 'w-16'} transition-all duration-300 bg-white min-h-screen sticky top-0 shadow-lg border-r border-gray-200`}>
          <div className="p-4">
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 hover:bg-purple-50 rounded-xl transition-colors"
              >
                <Book className="w-6 h-6 text-purple-600" />
              </button>
              {sidebarOpen && (
                <div className="text-right">
                  <div className="text-2xl font-bold text-purple-600">
                    {getProgressPercentage()}%
                  </div>
                  <div className="text-sm text-gray-500">Progression</div>
                </div>
              )}
            </div>

            {sidebarOpen && (
              <nav className="space-y-3">
                {courseData.chapters.map((chapter, chapterIndex) => {
                  const chapterViewedCount = chapter.sections.filter((_, sectionIndex) =>
                    isSectionViewed(chapterIndex, sectionIndex)
                  ).length;
                  const isChapterComplete = chapterViewedCount === chapter.sections.length;

                  return (
                    <div key={chapterIndex} className="bg-gray-50 rounded-2xl overflow-hidden">
                      <button
                        onClick={() => toggleChapter(chapterIndex)}
                        className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex items-center flex-1">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm font-bold ${
                            isChapterComplete ? 'bg-green-500 text-white' : 'bg-purple-100 text-purple-600'
                          }`}>
                            {isChapterComplete ? '✓' : chapterIndex + 1}
                          </div>
                          <div className="font-medium text-gray-800 text-sm">
                            {chapter.title}
                          </div>
                        </div>
                        {expandedChapters.has(chapterIndex) ? (
                          <ChevronDown className="w-4 h-4 text-gray-400" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-gray-400" />
                        )}
                      </button>

                      {expandedChapters.has(chapterIndex) && (
                        <div className="bg-white border-t border-gray-100">
                          {chapter.sections.map((section, sectionIndex) => {
                            const isViewed = isSectionViewed(chapterIndex, sectionIndex);
                            return (
                              <button
                                key={sectionIndex}
                                onClick={() => scrollToSection(chapterIndex, sectionIndex)}
                                className={`w-full flex items-center p-3 pl-6 text-sm text-left transition-colors ${
                                  isViewed
                                    ? 'bg-green-50 text-green-700 border-l-4 border-green-500'
                                    : 'text-gray-600 hover:bg-gray-50'
                                }`}
                              >
                                <div className={`w-5 h-5 rounded-full mr-3 flex items-center justify-center ${
                                  isViewed ? 'bg-green-500' : 'bg-gray-200'
                                }`}>
                                  {isViewed && <CheckCircle className="w-3 h-3 text-white" />}
                                </div>
                                <span className="flex-1 font-medium">{section.title}</span>
                                {section.media && (
                                  <div className="ml-2">
                                    {section.media.type === 'video' ? (
                                      <Play className="w-3 h-3 text-purple-500" />
                                    ) : (
                                      <Image className="w-3 h-3 text-purple-500" />
                                    )}
                                  </div>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </nav>
            )}
          </div>
        </div>

        {/* Contenu principal */}
        <div className="flex-1">
          {/* En-tête simplifié */}
          <header className="bg-white border-b border-gray-200 p-6 sticky top-0 z-10 shadow-sm">
            <div className="max-w-4xl">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                {courseData.title}
              </h1>
              <p className="text-gray-600">
                {courseData.description}
              </p>
            </div>
          </header>

          {/* Contenu des sections */}
          <main className="p-6">
            <div className="max-w-4xl space-y-8">
              {courseData.chapters.map((chapter, chapterIndex) => (
                <div key={chapterIndex}>
                  <div className="mb-6">
                    <h2 className="text-xl font-bold text-purple-600 mb-2">
                      Chapitre {chapterIndex + 1}: {chapter.title}
                    </h2>
                  </div>

                  <div className="space-y-8">
                    {chapter.sections.map((section, sectionIndex) => {
                      const sectionId = `${chapterIndex}-${sectionIndex}`;
                      const isViewed = isSectionViewed(chapterIndex, sectionIndex);

                      return (
                        <div
                          key={sectionIndex}
                          ref={el => sectionRefs.current[sectionId] = el}
                          data-section-id={sectionId}
                          className={`p-6 rounded-2xl border-2 transition-all ${
                            isViewed
                              ? 'border-green-200 bg-green-50'
                              : 'border-gray-200 bg-white hover:border-purple-200 hover:shadow-md'
                          }`}
                        >
                          <div className="flex items-center mb-4">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm font-bold ${
                              isViewed ? 'bg-green-500 text-white' : 'bg-purple-100 text-purple-600'
                            }`}>
                              {isViewed ? '✓' : sectionIndex + 1}
                            </div>
                            <h3 className="text-lg font-bold text-gray-900">
                              {section.title}
                            </h3>
                          </div>

                          <MediaComponent media={section.media} />

                          <div
                            className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-code:bg-purple-100 prose-code:text-purple-800 prose-code:px-2 prose-code:py-1 prose-code:rounded"
                            dangerouslySetInnerHTML={{ __html: section.content }}
                          />

                          {isViewed && (
                            <div className="mt-4 flex items-center text-green-600 font-medium">
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Section terminée
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Message de félicitations */}
            {getProgressPercentage() === 100 && (
              <div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-4 text-center">
                <div className="flex items-center justify-center text-green-600 mb-2">
                  <CheckCircle className="w-5 h-5 mr-2" />
                  <span className="font-semibold">Cours terminé</span>
                </div>
                <p className="text-green-700 text-sm">Félicitations pour avoir complété ce cours !</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default CourseViewer;
