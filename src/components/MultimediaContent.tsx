import React, { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAppContext } from '@/contexts/AppContext';
import { Play, Headphones, BookOpen, Camera, Users, MapPin, Video, FileText, X } from 'lucide-react';

function VideoWithOverlay({ file, thumbnail, title, cartoonIndex, playingCartoon, setPlayingCartoon }) {
  const [showPlayer, setShowPlayer] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [realDuration, setRealDuration] = useState(null);
  const videoRef = useRef(null);

  React.useEffect(() => {
    if (cartoonIndex !== undefined && playingCartoon !== null && cartoonIndex !== playingCartoon && videoRef.current) {
      videoRef.current.pause && videoRef.current.pause();
    }
  }, [playingCartoon, cartoonIndex]);

  const formatDuration = (seconds) => {
    if (!seconds) return 'Loading...';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="relative w-full flex flex-col items-center">
      {!showPlayer ? (
        <div
          className="relative w-full cursor-pointer group bg-gradient-to-br from-orange-100 to-red-100 border-2 border-orange-300 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105"
          style={{ aspectRatio: '16/9', maxWidth: 480 }}
          onClick={() => {
            setShowPlayer(true);
            if (cartoonIndex !== undefined && setPlayingCartoon) setPlayingCartoon(cartoonIndex);
          }}
        >
          <img
            src={imgError ? '/placeholder.svg' : thumbnail}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            onError={() => setImgError(true)}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white/90 backdrop-blur-sm rounded-full p-6 group-hover:scale-110 transition-transform duration-300 shadow-2xl border-2 border-white/50">
              <Play className="w-8 h-8 text-orange-600" fill="currentColor" />
            </div>
          </div>
          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="text-white font-bold text-lg drop-shadow-lg">{title}</h3>
          </div>
        </div>
      ) : !videoError ? (
        <video
          ref={videoRef}
          width="100%"
          height="auto"
          controls
          autoPlay
          className="rounded-3xl shadow-2xl border-2 border-orange-300"
          style={{ maxWidth: 480 }}
          onError={() => setVideoError(true)}
          onPlay={() => {
            if (cartoonIndex !== undefined && setPlayingCartoon) setPlayingCartoon(cartoonIndex);
          }}
          onLoadedMetadata={e => setRealDuration((e.target as HTMLVideoElement).duration)}
        >
          <source src={file} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      ) : (
        <div className="w-full h-48 flex items-center justify-center bg-gradient-to-br from-orange-100 to-red-100 rounded-3xl border-2 border-orange-300">
          <span className="text-orange-700 font-bold">Video not found. Please check the file.</span>
        </div>
      )}
      {showPlayer && realDuration && (
        <div className="mt-3 text-sm text-orange-600 font-bold bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full">
          Duration: {formatDuration(realDuration)}
        </div>
      )}
    </div>
  );
}

function CulturalVideoWithOverlay({ file, thumbnail, title }) {
  const [showPlayer, setShowPlayer] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [realDuration, setRealDuration] = useState(null);
  const videoRef = useRef(null);

  let poster = thumbnail;
  if (thumbnail && (thumbnail.endsWith('.mp4') || imgError)) {
    const jpg = file.replace(/\.mp4$/, '.jpg');
    const png = file.replace(/\.mp4$/, '.png');
    poster = !imgError ? jpg : png;
  }

  const formatDuration = (seconds) => {
    if (!seconds) return 'Loading...';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="relative w-full flex flex-col items-center">
      {!showPlayer ? (
        <div
          className="relative w-full cursor-pointer group bg-plant-pale border-2 border-plant-medium rounded-xl"
          style={{ aspectRatio: '16/9', maxWidth: 480 }}
          onClick={() => setShowPlayer(true)}
        >
          <img
            src={poster}
            alt={title}
            className="w-full h-full object-cover rounded-xl shadow-md"
            onError={() => setImgError(true)}
            style={{ aspectRatio: '16/9', maxWidth: 480, minHeight: 120 }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-plant-medium bg-opacity-90 rounded-full p-8 group-hover:scale-110 transition-transform shadow-lg" style={{ boxShadow: '0 0 32px 8px rgba(0,0,0,0.25)' }}>
              <svg width="72" height="72" viewBox="0 0 72 72" fill="white">
                <circle cx="36" cy="36" r="36" fill="rgba(0,0,0,0.25)" />
                <polygon points="28,20 56,36 28,52" fill="white" />
              </svg>
            </div>
          </div>
        </div>
      ) : !videoError ? (
        <video
          ref={videoRef}
          width="100%"
          height="auto"
          controls
          autoPlay
          className="rounded-xl shadow-md"
          style={{ maxWidth: 480 }}
          onError={() => setVideoError(true)}
          onLoadedMetadata={e => setRealDuration((e.target as HTMLVideoElement).duration)}
        >
          <source src={file} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      ) : (
        <div className="w-full h-48 flex items-center justify-center bg-plant-pale rounded-xl border-2 border-plant-medium">
          <span className="text-plant-deep font-bold">Video not found. Please check the file.</span>
        </div>
      )}
      {showPlayer && realDuration && (
        <div className="mt-2 text-xs text-plant-medium font-nunito">Duration: {formatDuration(realDuration)}</div>
      )}
    </div>
  );
}

export const multimediaContent = {
  cultural: [
    {
      id: 'bura-dance',
      title: 'Bura Cultural Dance',
      type: 'video',
      duration: '',
      language: 'English',
      location: 'Borno',
      description: 'A vibrant traditional dance of the Bura people, performed at festivals and celebrations.',
      culturalValue: 'Showcases Bura heritage and community spirit.',
      file: '/videos/DANCES/Bura Cultural Dance.mp4',
      thumbnail: '/videos/DANCES/Bura Cultural Dance.mp4'
    },
    {
      id: 'chibok-dance',
      title: 'Chibok Cultural Dance',
      type: 'video',
      duration: '',
      language: 'English',
      location: 'Borno',
      description: 'A colorful dance from Chibok, known for its energetic moves and costumes.',
      culturalValue: 'Celebrates Chibok identity and tradition.',
      file: '/videos/DANCES/Chibok Cultural Dance.mp4',
      thumbnail: '/videos/DANCES/Chibok Cultural Dance.mp4'
    },
    {
      id: 'gwoza-dance',
      title: 'Gwoza Cultural Dance',
      type: 'video',
      duration: '',
      language: 'English',
      location: 'Borno',
      description: 'A traditional dance from Gwoza, performed during important community events.',
      culturalValue: 'Represents unity and joy in Gwoza culture.',
      file: '/videos/DANCES/Gwoza Cultural Dance.mp4',
      thumbnail: '/videos/DANCES/Gwoza Cultural Dance.mp4'
    },
    {
      id: 'kanuri-shuwa-dance',
      title: 'Kanuri Shuwa Arab Cultural Dance',
      type: 'video',
      duration: '',
      language: 'English',
      location: 'Borno',
      description: 'A graceful dance of the Kanuri and Shuwa Arab people, featuring unique rhythms and attire.',
      culturalValue: 'Highlights Kanuri and Shuwa Arab cultural pride.',
      file: '/videos/DANCES/Kanuri Shuwa Arab Cultural Dance.mp4',
      thumbnail: '/videos/DANCES/Kanuri Shuwa Arab Cultural Dance.mp4'
    }
  ],
  cooking: [
    {
      id: 'cook1',
      title: 'How to Make Tuwo and Miyan Kuka',
      type: 'video',
      duration: '2:50',
      language: 'English',
      location: 'Maiduguri',
      description: 'A step-by-step video on preparing Tuwo and Miyan Kuka, a popular dish in Borno.',
      culturalValue: 'Preserves local culinary traditions and teaches healthy cooking.',
      file: '/videos/cooking/Tuwo.mp4',
      thumbnail: '/videos/cooking/Tuwo.jpg'
    }
  ]
};

const MultimediaContent: React.FC = () => {
  const { language } = useAppContext();
  const [selectedCategory, setSelectedCategory] = useState('cultural');
  const [activeTab, setActiveTab] = useState('videos');
  const [playingCartoon, setPlayingCartoon] = useState<number | null>(null);
  const [showCartoonEpisodes, setShowCartoonEpisodes] = useState(false);
  const [cartoonSeries, setCartoonSeries] = useState<'tomjerry' | 'akili' | null>(null);
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);
  const [showEpisodesModal, setShowEpisodesModal] = useState(false);
  const [modalEpisodes, setModalEpisodes] = useState<Array<{
    id: string;
    title: string;
    file: string;
    thumbnail: string;
    cartoonIndex: number;
  }>>([]);
  const [modalTitle, setModalTitle] = useState('');

  const translations = {
    en: {
      multimedia: 'Multimedia Center',
      videos: 'Videos',
      cultural: 'Cultural Content',
      cooking: 'Cooking',
      cartoons: 'Cartoons',
      play: 'Play',
      listen: 'Listen',
      watch: 'Watch',
      explore: 'Explore',
      duration: 'Duration',
      language: 'Language',
      location: 'Location',
      educational: 'Educational',
      entertainment: 'Entertainment',
      recent: 'Recent',
      popular: 'Popular',
      featured: 'Featured',
      all: 'All Content',
      search: 'Search content...',
      filter: 'Filter by type',
      sort: 'Sort by',
      size: 'Size',
      date: 'Date',
      title: 'Title'
    },
    ha: {
      multimedia: 'Cibiyar Multimedia',
      videos: 'Bidiyo',
      cultural: 'Abun Al\'adu',
      cooking: 'Girman Abinci',
      cartoons: 'Kundin Kwalliya',
      play: 'Kunna',
      listen: 'Saurara',
      watch: 'Kallo',
      explore: 'Bincika',
      duration: 'Tsawon lokaci',
      language: 'Harshe',
      location: 'Wuri',
      educational: 'Ilimi',
      entertainment: 'Nishadi',
      recent: 'Kwanan nan',
      popular: 'Shahararri',
      featured: 'Fitattun',
      all: 'Dukkan Abun',
      search: 'Nemo abun...',
      filter: 'Tace ta hanyar',
      sort: 'Tsara ta',
      size: 'Girman',
      date: 'Kwanan',
      title: 'Take'
    },
    kr: {
      multimedia: 'Cibiyar Multimedia',
      videos: 'Bidiyo',
      cultural: 'Abun Al\'adu',
      cooking: 'Girman Abinci',
      cartoons: 'Kundin Kwalliya',
      play: 'Kunna',
      listen: 'Saurara',
      watch: 'Kallo',
      explore: 'Bincika',
      duration: 'Lokaci',
      language: 'Harshe',
      location: 'Wuri',
      educational: 'Ilimi',
      entertainment: 'Nishadi',
      recent: 'Kwanan nan',
      popular: 'Shahararri',
      featured: 'Fitattun',
      all: 'Dukkan Abun',
      search: 'Nemo abun...',
      filter: 'Tace ta hanyar',
      sort: 'Tsara ta',
      size: 'Girman',
      date: 'Kwanan',
      title: 'Take'
    }
  };

  const t = translations[language];

  const cartoonDurations = [
    '07:30','07:30','07:30','07:30','07:30','07:30','07:30','07:30','07:30','07:30',
    '07:30','07:30','07:30','07:30','07:30','07:30','07:30','07:30','07:30','07:30',
    '07:30','07:30','07:30','07:30','07:30','07:30','07:30','07:30','07:30','07:30',
    '07:30','07:30','07:30','07:30','07:30','07:30','07:30','07:30','07:30','07:30',
    '07:30','07:30','07:30','07:30','07:30','07:30','07:30','07:30','07:30','07:30',
  ];

  const tomAndJerryEpisodes = Array.from({ length: 50 }, (_, i) => ({
    id: `tomjerry${i + 1}`,
    title: `Tom and Jerry Episode ${i + 1}`,
    type: 'video',
    language: 'English',
    location: 'Local',
    description: 'Classic Tom and Jerry cartoon episode.',
    culturalValue: 'Fun and entertainment for all ages.',
    file: `/videos/${i + 1}.mp4`,
    thumbnail: '/videos/tom.jpg',
    cartoonIndex: i
  }));

  const akiliFilenames = [
    'a.mp4','b.mp4','c.mp4','d.mp4','e.mp4','f.mp4','g.mp4','h.mp4','i.mp4','j.mp4','k.mp4','l.mp4','m.mp4','n.mp4','o.mp4','p.mp4','q.mp4','r.mp4','s.mp4','t.mp4','u.mp4','v.mp4','w.mp4','x.mp4','y.mp4','z.mp4','ab.mp4','ac.mp4','ad.mp4'
  ];
  const akiliEpisodes = akiliFilenames.map((filename, i) => ({
    id: `akili${i + 1}`,
    title: `Akili and Me Episode ${i + 1}`,
    type: 'video',
    language: 'English',
    location: 'Local',
    description: 'Akili and Me educational cartoon episode.',
    culturalValue: 'Fun, learning, and local relevance for all ages.',
    file: `/videos/AKILI AKILI/${filename}`,
    thumbnail: '/videos/AKILI AKILI/akili.png',
    cartoonIndex: 100 + i
  }));

  const getIcon = (type: string) => {
    switch (type) {
      case 'audio': return <Headphones className="h-5 w-5" />;
      case 'video': return <Play className="h-5 w-5" />;
      case 'interactive': return <Camera className="h-5 w-5" />;
      default: return <BookOpen className="h-5 w-5" />;
    }
  };

  const getActionText = (type: string) => {
    switch (type) {
      case 'video': return t.watch;
      case 'interactive': return t.explore;
      default: return t.play;
    }
  };

  const openEpisodesModal = (episodes: Array<{
    id: string;
    title: string;
    file: string;
    thumbnail: string;
    cartoonIndex: number;
  }>, title: string) => {
    setModalEpisodes(episodes);
    setModalTitle(title);
    setShowEpisodesModal(true);
  };

  return (
    <div className="space-y-8 px-8 py-6">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-500 via-red-500 to-pink-600 p-8 text-white shadow-2xl">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24"></div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-3">
                🎵 {t.multimedia}
              </h1>
              <p className="text-xl text-white/90 font-medium">
                Explore rich multimedia content and cultural resources
              </p>
            </div>
            <div className="hidden md:block">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30">
                <span className="text-3xl">🎬</span>
              </div>
            </div>
          </div>
          
          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white/15 backdrop-blur-sm rounded-3xl p-4 text-center border border-white/20">
              <div className="text-2xl font-bold">{tomAndJerryEpisodes.length + akiliEpisodes.length}</div>
              <div className="text-sm text-white/80 font-medium">{t.videos}</div>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-3xl p-4 text-center border border-white/20">
              <div className="text-2xl font-bold">{multimediaContent.cultural.length}</div>
              <div className="text-sm text-white/80 font-medium">{t.cultural}</div>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-3xl p-4 text-center border border-white/20">
              <div className="text-2xl font-bold">{multimediaContent.cooking.length}</div>
              <div className="text-sm text-white/80 font-medium">{t.cooking}</div>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-3xl p-4 text-center border border-white/20">
              <div className="text-2xl font-bold">⭐</div>
              <div className="text-sm text-white/80 font-medium">Premium</div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Tabs */}
      <div className="bg-white rounded-3xl shadow-xl p-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-gradient-to-r from-orange-100 to-red-100 p-2 rounded-2xl">
            <TabsTrigger 
              value="videos" 
              className="data-[state=active]:bg-white data-[state=active]:text-orange-600 data-[state=active]:shadow-lg rounded-xl font-bold transition-all duration-300"
            >
              <Video className="w-5 h-5 mr-2" />
              {t.videos}
            </TabsTrigger>
            <TabsTrigger 
              value="cultural" 
              className="data-[state=active]:bg-white data-[state=active]:text-orange-600 data-[state=active]:shadow-lg rounded-xl font-bold transition-all duration-300"
            >
              <Users className="w-5 h-5 mr-2" />
              {t.cultural}
            </TabsTrigger>
            <TabsTrigger 
              value="cooking" 
              className="data-[state=active]:bg-white data-[state=active]:text-orange-600 data-[state=active]:shadow-lg rounded-xl font-bold transition-all duration-300"
            >
              <Camera className="w-5 h-5 mr-2" />
              {t.cooking}
            </TabsTrigger>
        </TabsList>

          <TabsContent value="videos" className="mt-6">
            <div className="space-y-8">
              {/* Tom and Jerry Section */}
              <div>
                <h3 className="text-2xl font-bold text-plant-dark mb-4 flex items-center gap-2">
                  🐱 Tom and Jerry Series
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {tomAndJerryEpisodes.slice(0, 6).map((episode) => (
                    <div key={episode.id} className="group bg-gradient-to-br from-orange-50 to-red-50 rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-orange-200 transform hover:-translate-y-2">
                      {playingVideo === episode.id ? (
                        <div className="mb-4">
                          <VideoWithOverlay 
                            file={episode.file} 
                            thumbnail={episode.thumbnail} 
                            title={episode.title}
                            cartoonIndex={episode.cartoonIndex}
                            playingCartoon={playingCartoon}
                            setPlayingCartoon={setPlayingCartoon}
                          />
                          <Button 
                            onClick={() => setPlayingVideo(null)}
                            className="mt-2 bg-gray-500 hover:bg-gray-600 text-white font-bold rounded-xl"
                          >
                            Close Player
                          </Button>
                        </div>
                      ) : (
                        <>
                          <div className="relative mb-4">
                            <div className="w-full h-48 bg-gradient-to-br from-orange-200 to-red-200 rounded-2xl flex items-center justify-center overflow-hidden">
                              <img 
                                src={episode.thumbnail} 
                                alt={episode.title}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                onError={(e) => {
                                  const target = e.target as HTMLImageElement;
                                  target.style.display = 'none';
                                  const nextSibling = target.nextSibling as HTMLElement;
                                  if (nextSibling) nextSibling.style.display = 'flex';
                                }}
                              />
                              <div className="hidden w-full h-full bg-gradient-to-br from-orange-200 to-red-200 rounded-2xl items-center justify-center">
                                <Play className="w-12 h-12 text-orange-600" />
                              </div>
                            </div>
                            <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-bold text-orange-600">
                              {cartoonDurations[episode.cartoonIndex] || '07:30'}
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent rounded-2xl"></div>
                          </div>
                          <h3 className="font-bold text-plant-dark text-lg mb-2">{episode.title}</h3>
                          <p className="text-plant-deep text-sm mb-4">{episode.description}</p>
                          <div className="bg-orange-100/50 p-3 rounded-xl mb-4">
                            <p className="text-xs text-orange-700 font-medium">
                              🌍 <strong>Cultural Value:</strong> {episode.culturalValue}
                          </p>
                        </div>
                          <div className="flex items-center justify-between">
                            <Badge className="bg-orange-100 text-orange-700 border-orange-300">
                              {episode.language}
                            </Badge>
                            <Button 
                              onClick={() => setPlayingVideo(episode.id)}
                              className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold rounded-xl"
                            >
                              {getActionText('video')}
                            </Button>
                          </div>
                        </>
                      )}
                        </div>
                  ))}
                </div>
                {tomAndJerryEpisodes.length > 6 && (
                  <div className="text-center mt-6">
                    <Button 
                      onClick={() => openEpisodesModal(tomAndJerryEpisodes, 'Tom and Jerry - All Episodes')}
                      className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold rounded-xl px-8 py-3"
                    >
                      View All {tomAndJerryEpisodes.length} Episodes
                    </Button>
                  </div>
                )}
              </div>

              {/* Akili and Me Section */}
              <div>
                <h3 className="text-2xl font-bold text-plant-dark mb-4 flex items-center gap-2">
                  🎓 Akili and Me Series
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {akiliEpisodes.slice(0, 6).map((episode) => (
                    <div key={episode.id} className="group bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-blue-200 transform hover:-translate-y-2">
                      {playingVideo === episode.id ? (
                        <div className="mb-4">
                          <VideoWithOverlay 
                            file={episode.file} 
                            thumbnail={episode.thumbnail} 
                            title={episode.title}
                            cartoonIndex={episode.cartoonIndex}
                            playingCartoon={playingCartoon}
                            setPlayingCartoon={setPlayingCartoon}
                          />
                          <Button 
                            onClick={() => setPlayingVideo(null)}
                            className="mt-2 bg-gray-500 hover:bg-gray-600 text-white font-bold rounded-xl"
                          >
                            Close Player
                  </Button>
                        </div>
                      ) : (
                        <>
                          <div className="relative mb-4">
                            <div className="w-full h-48 bg-gradient-to-br from-blue-200 to-indigo-200 rounded-2xl flex items-center justify-center overflow-hidden">
                              <img 
                                src={episode.thumbnail} 
                                alt={episode.title}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                onError={(e) => {
                                  const target = e.target as HTMLImageElement;
                                  target.style.display = 'none';
                                  const nextSibling = target.nextSibling as HTMLElement;
                                  if (nextSibling) nextSibling.style.display = 'flex';
                                }}
                              />
                              <div className="hidden w-full h-full bg-gradient-to-br from-blue-200 to-indigo-200 rounded-2xl items-center justify-center">
                                <Play className="w-12 h-12 text-blue-600" />
                              </div>
                            </div>
                            <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-bold text-blue-600">
                              {cartoonDurations[episode.cartoonIndex - 100] || '07:30'}
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent rounded-2xl"></div>
                          </div>
                          <h3 className="font-bold text-plant-dark text-lg mb-2">{episode.title}</h3>
                          <p className="text-plant-deep text-sm mb-4">{episode.description}</p>
                          <div className="bg-blue-100/50 p-3 rounded-xl mb-4">
                            <p className="text-xs text-blue-700 font-medium">
                              🌍 <strong>Cultural Value:</strong> {episode.culturalValue}
                            </p>
                          </div>
                          <div className="flex items-center justify-between">
                            <Badge className="bg-blue-100 text-blue-700 border-blue-300">
                              {episode.language}
                            </Badge>
                            <Button 
                              onClick={() => setPlayingVideo(episode.id)}
                              className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white font-bold rounded-xl"
                            >
                              {getActionText('video')}
                            </Button>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
                {akiliEpisodes.length > 6 && (
                  <div className="text-center mt-6">
                    <Button 
                      onClick={() => openEpisodesModal(akiliEpisodes, 'Akili and Me - All Episodes')}
                      className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white font-bold rounded-xl px-8 py-3"
                    >
                      View All {akiliEpisodes.length} Episodes
                    </Button>
                  </div>
                )}
                  </div>
                </div>
          </TabsContent>

          <TabsContent value="cultural" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {multimediaContent.cultural.map((item) => (
                <div key={item.id} className="group bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-green-200 transform hover:-translate-y-2">
                  {playingVideo === item.id ? (
                    <div className="mb-4">
                      <CulturalVideoWithOverlay 
                        file={item.file} 
                        thumbnail={item.thumbnail} 
                        title={item.title} 
                      />
                      <Button 
                        onClick={() => setPlayingVideo(null)}
                        className="mt-2 bg-gray-500 hover:bg-gray-600 text-white font-bold rounded-xl"
                      >
                        Close Player
                      </Button>
                    </div>
                  ) : (
                    <>
                      <div className="relative mb-4">
                        <div className="w-full h-48 bg-gradient-to-br from-green-200 to-emerald-200 rounded-2xl flex items-center justify-center overflow-hidden">
                          <img 
                            src={item.thumbnail} 
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.style.display = 'none';
                              const nextSibling = target.nextSibling as HTMLElement;
                              if (nextSibling) nextSibling.style.display = 'flex';
                            }}
                          />
                          <div className="hidden w-full h-full bg-gradient-to-br from-green-200 to-emerald-200 rounded-2xl items-center justify-center">
                            <Play className="w-12 h-12 text-green-600" />
                          </div>
                        </div>
                        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-bold text-green-600">
                          {item.duration || '05:00'}
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent rounded-2xl"></div>
                      </div>
                      <h3 className="font-bold text-plant-dark text-lg mb-2">{item.title}</h3>
                      <p className="text-plant-deep text-sm mb-4">{item.description}</p>
                      <div className="bg-green-100/50 p-3 rounded-xl mb-4">
                        <p className="text-xs text-green-700 font-medium">
                        🌍 <strong>Cultural Value:</strong> {item.culturalValue}
                      </p>
                    </div>
                      <div className="flex items-center justify-between">
                        <Badge className="bg-green-100 text-green-700 border-green-300">
                          {item.language}
                        </Badge>
                        <Button 
                          onClick={() => setPlayingVideo(item.id)}
                          className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-bold rounded-xl"
                        >
                          {getActionText('video')}
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="cooking" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {multimediaContent.cooking.map((item) => (
                <div key={item.id} className="group bg-gradient-to-br from-yellow-50 to-orange-50 rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-yellow-200 transform hover:-translate-y-2">
                  {playingVideo === item.id ? (
                    <div className="mb-4">
                      <CulturalVideoWithOverlay 
                        file={item.file} 
                        thumbnail={item.thumbnail} 
                        title={item.title} 
                      />
                      <Button 
                        onClick={() => setPlayingVideo(null)}
                        className="mt-2 bg-gray-500 hover:bg-gray-600 text-white font-bold rounded-xl"
                      >
                        Close Player
                      </Button>
                    </div>
                  ) : (
                    <>
                      <div className="relative mb-4">
                        <div className="w-full h-48 bg-gradient-to-br from-yellow-200 to-orange-200 rounded-2xl flex items-center justify-center overflow-hidden">
                          <img 
                            src={item.thumbnail} 
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.style.display = 'none';
                              const nextSibling = target.nextSibling as HTMLElement;
                              if (nextSibling) nextSibling.style.display = 'flex';
                            }}
                          />
                          <div className="hidden w-full h-full bg-gradient-to-br from-yellow-200 to-orange-200 rounded-2xl items-center justify-center">
                            <Play className="w-12 h-12 text-yellow-600" />
                          </div>
                        </div>
                        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-bold text-yellow-600">
                          {item.duration}
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent rounded-2xl"></div>
                      </div>
                      <h3 className="font-bold text-plant-dark text-lg mb-2">{item.title}</h3>
                      <p className="text-plant-deep text-sm mb-4">{item.description}</p>
                      <div className="bg-yellow-100/50 p-3 rounded-xl mb-4">
                        <p className="text-xs text-yellow-700 font-medium">
                          🌍 <strong>Cultural Value:</strong> {item.culturalValue}
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <Badge className="bg-yellow-100 text-yellow-700 border-yellow-300">
                          {item.language}
                        </Badge>
                        <Button 
                          onClick={() => setPlayingVideo(item.id)}
                          className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-bold rounded-xl"
                        >
                          {getActionText('video')}
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </TabsContent>
      </Tabs>
      </div>

      {/* Episodes Modal */}
      {showEpisodesModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-plant-dark">{modalTitle}</h2>
              <Button 
                onClick={() => {
                  setShowEpisodesModal(false);
                  setPlayingVideo(null);
                }}
                className="bg-gray-500 hover:bg-gray-600 text-white rounded-full p-2"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {modalEpisodes.map((episode) => (
                  <div key={episode.id} className="group bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 border border-orange-200 transform hover:-translate-y-1">
                    {playingVideo === episode.id ? (
                      <div className="mb-3">
                        <VideoWithOverlay 
                          file={episode.file} 
                          thumbnail={episode.thumbnail} 
                          title={episode.title}
                          cartoonIndex={episode.cartoonIndex}
                          playingCartoon={playingCartoon}
                          setPlayingCartoon={setPlayingCartoon}
                        />
                        <Button 
                          onClick={() => setPlayingVideo(null)}
                          className="mt-2 w-full bg-gray-500 hover:bg-gray-600 text-white font-bold rounded-xl text-sm"
                        >
                          Close Player
                        </Button>
                      </div>
                    ) : (
                      <>
                        <div className="relative mb-3">
                          <div className="w-full h-32 bg-gradient-to-br from-orange-200 to-red-200 rounded-xl flex items-center justify-center overflow-hidden">
                            <img 
                              src={episode.thumbnail} 
                              alt={episode.title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.style.display = 'none';
                                const nextSibling = target.nextSibling as HTMLElement;
                                if (nextSibling) nextSibling.style.display = 'flex';
                              }}
                            />
                            <div className="hidden w-full h-full bg-gradient-to-br from-orange-200 to-red-200 rounded-xl items-center justify-center">
                              <Play className="w-8 h-8 text-orange-600" />
                            </div>
                          </div>
                          <div className="absolute top-1 right-1 bg-white/90 backdrop-blur-sm px-1 py-0.5 rounded-full text-xs font-bold text-orange-600">
                            {cartoonDurations[episode.cartoonIndex % 100] || '07:30'}
                          </div>
                        </div>
                        <h3 className="font-bold text-plant-dark text-sm mb-2 line-clamp-2">{episode.title}</h3>
                        <Button 
                          onClick={() => setPlayingVideo(episode.id)}
                          className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold rounded-xl text-sm"
                        >
                          {getActionText('video')}
                        </Button>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MultimediaContent;
