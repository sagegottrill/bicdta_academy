import React, { useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '@/contexts/AppContext';
import { getCourses } from '@/data/courses';


const SubjectModules: React.FC = () => {
  const { language, getProgress, updateProgress, resetProgress } = useAppContext();
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const translations = {
    en: {
      welcome: 'Welcome back',
      subjects: 'Your Learning Journey',
      english: 'English Studies',
      math: 'Mathematics',
      science: 'Basic Science & Technology',
      values: 'National Values Education',
      social: 'Social Studies',
      vocational: 'Vocational Skills',
      explore: 'Start Learning',
      lessons: 'lessons',
    modules: 'modules',
      digital: 'Digital Literacy',
      progress: 'Progress',
      completed: 'Completed',
      inProgress: 'In Progress',
      upcoming: 'Upcoming',
      totalTime: 'Total Time',
      achievements: 'Achievements',
      esTitle: 'Message from the Executive Secretary',
      esMessage: 'Welcome to BICTDA Learning Platform. We\'re building a tech-driven Borno where every learner has the tools to succeed.',
      esValues: 'Our values: Competence, Discipline, Professionalism, Transparency, and Continuous Learning.',
      esName: 'Engr. Mohammed Kabir Wanori, FNSE, FNIEEE',
      esPosition: 'Executive Secretary, BICTDA',
      specializedTitle: '🚀 Advanced Modules',
      entrepreneurshipTitle: 'Digital Entrepreneurship',
      entrepreneurshipDesc: 'Transform traditional crafts with digital marketing and e-commerce.',
      waterTitle: 'Water Conservation Tech',
      waterDesc: 'Sustainable water management for the Sahel region.',
      comingSoon: 'Coming Soon',
      viewAll: 'View All',
      today: 'Today',
      thisWeek: 'This Week'
    },
    ha: {
      welcome: 'Maraba da dawowa',
      subjects: 'Tafiyar Koyo',
      english: 'Karatun Turanci',
      math: 'Lissafi',
      science: 'Kimiyya da Fasaha',
      values: 'Koyarwar Dabi\'u',
      social: 'Ilimin Al\'umma',
      vocational: 'Fasahar Hannu',
      explore: 'Fara Koyo',
      lessons: 'darussa',
      modules: 'sassan',
      digital: 'Ilimin Kwamfuta',
      progress: 'Ci Gaba',
      completed: 'An Kammala',
      inProgress: 'Ana Aiki',
      upcoming: 'Ana Zuwa',
      totalTime: 'Lokacin Gaba',
      achievements: 'Nasarori',
      esTitle: 'Sako daga Sakataren Zartarwa',
      esMessage: 'Maraba da zuwa Dandalin Koyo na BICTDA. Muna gina Borno mai fasaha inda kowane mai koyo yana da kayan aiki don nasara.',
      esValues: 'Dabi\'unmu: Iya, Hali, Ƙwararri, Bayyani, da Ci gaba da Koyo.',
      esName: 'Engr. Mohammed Kabir Wanori, FNSE, FNIEEE',
      esPosition: 'Sakataren Zartarwa, BICTDA',
      specializedTitle: '🚀 Sassa na Musamman',
      entrepreneurshipTitle: 'Kasuwancin Dijital',
      entrepreneurshipDesc: 'Canza sana\'o\'in gargajiya da tallan dijital da kasuwanci ta hanyar dijital.',
      waterTitle: 'Fasahohin Kiyaye Ruwa',
      waterDesc: 'Ayyukan sarrafa ruwa mai dorewa ga yankin Sahel.',
      comingSoon: 'Ana Zuwa',
      viewAll: 'Duba Duka',
      today: 'Yau',
      thisWeek: 'Wannan Makon'
    },
    kr: {
      welcome: 'Barka da zuwa',
      subjects: 'Tafiyar Koyo',
      english: 'Turanci',
      math: 'Lissafi',
      science: 'Kimiyya da Fasaha',
      values: 'Dabi\'un Kasa',
      social: 'Ilimin Zamani',
      vocational: 'Kwarewar Sana\'a',
      explore: 'Fara Koyo',
      lessons: 'darussa',
      modules: 'sassan',
      digital: 'Ilimin Kwamfuta',
      progress: 'Ci Gaba',
      completed: 'An Kammala',
      inProgress: 'Ana Aiki',
      upcoming: 'Ana Zuwa',
      totalTime: 'Lokacin Gaba',
      achievements: 'Nasarori',
      esTitle: 'Sako daga Sakataren Zartarwa',
      esMessage: 'Maraba da zuwa Dandalin Koyo na BICTDA. Muna gina Borno mai fasaha inda kowane mai koyo yana da kayan aiki don nasara.',
      esValues: 'Dabi\'unmu: Iya, Hali, Ƙwararri, Bayyani, da Ci gaba da Koyo.',
      esName: 'Engr. Mohammed Kabir Wanori, FNSE, FNIEEE',
      esPosition: 'Sakataren Zartarwa, BICTDA',
      specializedTitle: '🚀 Sassa na Musamman',
      entrepreneurshipTitle: 'Kasuwancin Dijital',
      entrepreneurshipDesc: 'Canza sana\'o\'in gargajiya da tallan dijital da kasuwanci ta hanyar dijital.',
      waterTitle: 'Fasahohin Kiyaye Ruwa',
      waterDesc: 'Ayyukan sarrafa ruwa mai dorewa ga yankin Sahel.',
      comingSoon: 'Ana Zuwa',
      viewAll: 'Duba Duka',
      today: 'Yau',
      thisWeek: 'Wannan Makon'
    }
  };

  const t = translations[language];
  const subjects = getCourses(t);

  useEffect(() => {
    // Animate welcome section with CSS
    if (containerRef.current) {
      const welcomeText = containerRef.current.querySelector('.welcome-text');
      const statsCards = containerRef.current.querySelectorAll('.stats-card');
      const bgCircles = containerRef.current.querySelectorAll('.bg-circle');
      
      if (welcomeText) {
        welcomeText.classList.add('animate-slide-in-left');
      }
      
      statsCards.forEach((card, index) => {
        setTimeout(() => {
          card.classList.add('animate-scale-in');
        }, index * 200);
      });

      bgCircles.forEach((circle, index) => {
        setTimeout(() => {
          circle.classList.add('animate-fade-in-bg');
        }, index * 300);
      });
    }
  }, []);

  useEffect(() => {
    // Animate cards on scroll with CSS
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in-up');
        }
      });
    }, { threshold: 0.1 });

    const cards = cardsRef.current?.querySelectorAll('.subject-card');
    cards?.forEach(card => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  // Animate progress circles with CSS
  useEffect(() => {
    const progressCircles = document.querySelectorAll('.progress-circle');
    progressCircles.forEach((circle, index) => {
      setTimeout(() => {
        circle.classList.add('animate-progress');
      }, index * 200);
    });
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen bg-plant-pale w-full">
      <div className="w-full space-y-6 px-6 py-4">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-plant-medium via-plant-deep to-plant-dark p-6 text-white shadow-xl">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="bg-circle absolute top-0 right-0 w-64 h-64 bg-plant-light/20 rounded-full -translate-y-32 translate-x-32"></div>
          <div className="bg-circle absolute bottom-0 left-0 w-48 h-48 bg-plant-pale/20 rounded-full translate-y-24 -translate-x-24"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="welcome-text text-4xl md:text-6xl font-extrabold mb-3">
          👋 {t.welcome}
        </h1>
                <p className="text-xl text-white/90 font-medium">
                  Ready to level up your skills?
                </p>
              </div>
              <div className="hidden md:block">
                <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30">
                  <span className="text-4xl">📚</span>
                </div>
              </div>
            </div>
            
            {/* Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {(() => {
                // Calculate real progress statistics
                let totalCompleted = 0;
                let totalInProgress = 0;
                let totalUpcoming = 0;
                let totalTimeSpent = 0;

                subjects.forEach(subject => {
                  const progress = getProgress(subject.id);
                  const totalLessons = subject.lessons;
                  if (progress.totalModules > 0) {
                    if (progress.completedModules === progress.totalModules) {
                      totalCompleted++;
                    } else if (progress.completedModules > 0) {
                      totalInProgress++;
                    } else {
                      totalUpcoming++;
                    }
                    totalTimeSpent += progress.timeSpent;
                  } else {
                    totalUpcoming++;
                  }
                });

                return (
                  <>
                    <div className="stats-card bg-white/15 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/20 opacity-0">
                      <div className="text-2xl font-bold mb-1">{totalCompleted}</div>
                      <div className="text-sm text-white/80 font-medium">{t.completed}</div>
                      <div className="w-full bg-white/20 rounded-full h-1 mt-2">
                        <div className="bg-white h-1 rounded-full" style={{width: `${totalCompleted > 0 ? '100%' : '0%'}`}}></div>
                      </div>
                    </div>
                    <div className="stats-card bg-white/15 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/20 opacity-0">
                      <div className="text-2xl font-bold mb-1">{totalInProgress}</div>
                      <div className="text-sm text-white/80 font-medium">{t.inProgress}</div>
                      <div className="w-full bg-white/20 rounded-full h-1 mt-2">
                        <div className="bg-white h-1 rounded-full" style={{width: `${totalInProgress > 0 ? '100%' : '0%'}`}}></div>
                      </div>
                    </div>
                    <div className="stats-card bg-white/15 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/20 opacity-0">
                      <div className="text-2xl font-bold mb-1">{totalUpcoming}</div>
                      <div className="text-sm text-white/80 font-medium">{t.upcoming}</div>
                      <div className="w-full bg-white/20 rounded-full h-1 mt-2">
                        <div className="bg-white h-1 rounded-full" style={{width: `${totalUpcoming > 0 ? '100%' : '0%'}`}}></div>
                      </div>
                    </div>
                    <div className="stats-card bg-white/15 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/20 opacity-0">
                      <div className="text-2xl font-bold mb-1">{Math.round(totalTimeSpent / 60)}h</div>
                      <div className="text-sm text-white/80 font-medium">{t.totalTime}</div>
                      <div className="w-full bg-white/20 rounded-full h-1 mt-2">
                        <div className="bg-white h-1 rounded-full" style={{width: `${totalTimeSpent > 0 ? '100%' : '0%'}`}}></div>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        </div>

        {/* Subjects Section */}
        <div className="space-y-6">
          <div>
            <h2 className="text-3xl font-bold text-plant-dark mb-2">{t.subjects}</h2>
            <p className="text-plant-deep">Choose your learning path</p>
      </div>

          <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subjects.map((subject, index) => {
          const emoji = {
            english: '📖',
            math: '🔢',
            science: '🔬',
            values: '💡',
            social: '🌍',
            vocational: '🛠️',
            digital: '💻'
          }[subject.id];

              // Use lesson-based progress from subject data
              const totalLessons = subject.lessons; // Total lessons from subject data
              const progressData = getProgress(subject.id);
              
              // Initialize progress with actual lesson count if not set
              if (progressData.totalModules === 0) {
                updateProgress(subject.id, false, 0, totalLessons);
              }
              
              const currentProgressData = getProgress(subject.id);
              const progress = currentProgressData.totalModules > 0 ? Math.min(100, Math.round((currentProgressData.completedModules / currentProgressData.totalModules) * 100)) : 0;
              const isCompleted = progress === 100;
              const isInProgress = progress > 0 && progress < 100;

          return (
                <div 
                  key={subject.id} 
                  className="subject-card group relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-plant-pale/30 transform hover:-translate-y-1 h-full flex flex-col"
                >
                  {/* Progress Bar */}
                  <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-plant-medium to-plant-deep transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"></div>
                  
                  {/* Background Pattern */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-plant-light/10 rounded-full -translate-y-16 translate-x-16"></div>
                  
                  <div className="p-6 relative z-10 flex flex-col flex-1">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-plant-medium to-plant-deep rounded-3xl flex items-center justify-center text-3xl shadow-lg border-4 border-white">
                          {emoji}
                        </div>
                        <div>
                          <h3 className="font-bold text-plant-dark text-xl mb-1">{subject.title}</h3>
                          <p className="text-plant-deep font-medium">{subject.lessons} lessons</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end">
                        {isCompleted && (
                          <Badge className="bg-green-100 text-green-700 border-green-200 px-3 py-1 rounded-full font-semibold">
                            ✓ {t.completed}
                          </Badge>
                        )}
                        {isInProgress && (
                          <Badge className="bg-blue-100 text-blue-700 border-blue-200 px-3 py-1 rounded-full font-semibold">
                            🔄 {progress}%
                          </Badge>
                        )}

                      </div>
                    </div>

                    {/* Progress Circle */}
                    <div className="flex justify-center mb-4">
                      <div className="relative w-24 h-24">
                        <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 36 36">
                          <path
                            className="text-plant-pale"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="none"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          />
                          <path
                            className="progress-circle text-plant-medium"
                            stroke="currentColor"
                            strokeWidth="4"
                            strokeDasharray={`${Math.min(progress, 100)}, 100`}
                            fill="none"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-lg font-bold text-plant-dark">{progress}%</span>
                        </div>
                  </div>
                </div>

                    {/* Modules */}
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-3">
                        {subject.modules.slice(0, 3).map((item, idx) => (
                          <span 
                            key={idx} 
                            className="px-4 py-2 bg-plant-pale text-plant-deep rounded-2xl text-sm font-semibold shadow-sm border border-plant-light/50"
                          >
                            {item.title}
                          </span>
                        ))}
                        {subject.modules.length > 3 && (
                          <span className="px-4 py-2 bg-plant-medium text-white rounded-2xl text-sm font-semibold shadow-sm">
                            +{subject.modules.length - 3}
                          </span>
                        )}
                  </div>
                </div>

                                        {/* Cultural Context */}
                    <div className="bg-plant-pale/40 p-3 rounded-xl mb-4 border border-plant-light/30 mt-auto">
                      <span className="text-sm text-plant-deep font-medium">
                        🌍 <strong>Local Context:</strong> {subject.culturalContent}
                      </span>
                </div>

                    {/* Action Button */}
                <button
                      className="action-button w-full py-3 bg-gradient-to-r from-plant-medium to-plant-deep text-white font-bold text-base rounded-xl hover:from-plant-deep hover:to-plant-dark transition-all duration-300 transform hover:scale-105 shadow-md border border-plant-light/30"
                      onClick={() => {
                        // Initialize progress if not set
                        const currentProgress = getProgress(subject.id);
                        if (currentProgress.totalModules === 0) {
                          updateProgress(subject.id, false, 0, subject.modules.length);
                        }
                        navigate(`/${subject.id}`);
                      }}
                    >
                      {isCompleted ? 'Review' : isInProgress ? 'Continue' : t.explore}
                </button>
              </div>
            </div>
          );
        })}
      </div>
          </div>

        {/* ES Message Section */}
        <Card className="rounded-2xl bg-gradient-to-r from-plant-light to-plant-pale border-0 shadow-xl overflow-hidden">
          <div className="flex flex-col lg:flex-row items-center">
            <div className="flex-shrink-0 p-6 flex items-center justify-center lg:w-1/3">
              <div className="relative">
                <img 
                  src="/es.png" 
                  alt="Executive Secretary" 
                  className="w-80 h-80 rounded-3xl shadow-2xl object-cover border-4 border-white" 
                />
          </div>
        </div>
            <div className="flex-1 p-6 lg:p-8">
              <h2 className="text-3xl font-bold text-plant-dark mb-4">
                {t.esTitle}
              </h2>
              <p className="text-lg text-plant-deep mb-4 leading-relaxed font-medium">
                {t.esMessage}
              </p>
              <p className="text-plant-deep mb-6 leading-relaxed font-semibold text-base">
                {t.esValues}
              </p>
              <div className="space-y-3">
                <div className="font-bold text-2xl text-plant-dark">
                  {t.esName}
                </div>
                <div className="text-plant-deep text-lg font-medium">
                  {t.esPosition}
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Advanced Modules */}
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-plant-dark mb-2">{t.specializedTitle}</h2>
            <p className="text-plant-deep text-sm">Advanced learning opportunities</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="rounded-2xl bg-gradient-to-br from-orange-50 to-red-50 border-0 shadow-lg hover:shadow-xl transition-all duration-300 group border border-orange-200">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-3xl flex items-center justify-center text-3xl text-white shadow-lg">
                    💼
                  </div>
                  <Badge className="bg-orange-100 text-orange-700 border-orange-200 px-4 py-2 rounded-full font-bold">
                    {t.comingSoon}
                  </Badge>
                </div>
                <h3 className="text-2xl font-bold text-plant-dark mb-3">
                  {t.entrepreneurshipTitle}
                </h3>
                <p className="text-plant-deep mb-6 leading-relaxed text-lg">
                  {t.entrepreneurshipDesc}
                </p>
                <div className="flex items-center gap-4 text-sm text-plant-deep font-medium">
                  <span>⏱️ 6 weeks</span>
                  <span>•</span>
                  <span>👥 24 students</span>
                  <span>•</span>
                  <span>⭐ 4.8/5</span>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 border-0 shadow-lg hover:shadow-xl transition-all duration-300 group border border-blue-200">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-3xl flex items-center justify-center text-3xl text-white shadow-lg">
                    💧
                  </div>
                  <Badge className="bg-blue-100 text-blue-700 border-blue-200 px-4 py-2 rounded-full font-bold">
                    {t.comingSoon}
                  </Badge>
                </div>
                <h3 className="text-2xl font-bold text-plant-dark mb-3">
                  {t.waterTitle}
                </h3>
                <p className="text-plant-deep mb-6 leading-relaxed text-lg">
                  {t.waterDesc}
                </p>
                <div className="flex items-center gap-4 text-sm text-plant-deep font-medium">
                  <span>⏱️ 4 weeks</span>
                  <span>•</span>
                  <span>👥 18 students</span>
                  <span>•</span>
                  <span>⭐ 4.9/5</span>
          </div>
        </CardContent>
      </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubjectModules;