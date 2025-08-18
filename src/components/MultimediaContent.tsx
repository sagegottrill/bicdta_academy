import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAppContext } from '@/contexts/AppContext';

const YOUTUBE_TOM_AND_JERRY = "https://www.youtube.com/embed/videoseries?list=PLkJs2Z779O4Y4AnRziAHBGMHpITKbStlk";
const YOUTUBE_AKILI = "https://www.youtube.com/embed/videoseries?si=sA9kWZ_4R9x8aNSG&list=PLUoeSQw-JuBnd1qsPdKzTahvAdtaMceuT";

const MultimediaContent: React.FC = () => {
  const { language } = useAppContext();
  const [activeTab, setActiveTab] = useState('videos');
  const t = {
    en: { multimedia: 'Multimedia Center', videos: 'Videos', cultural: 'Cultural Content', cooking: 'Cooking' },
    ha: { multimedia: 'Cibiyar Multimedia', videos: 'Bidiyo', cultural: 'Abun Al\'adu', cooking: 'Girman Abinci' },
    kr: { multimedia: 'Cibiyar Multimedia', videos: 'Bidiyo', cultural: 'Abun Al\'adu', cooking: 'Girman Abinci' }
  }[language];

  return (
    <div className="space-y-8 px-8 py-6">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-500 via-red-500 to-pink-600 p-8 text-white shadow-2xl">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-3">🎵 {t.multimedia}</h1>
      </div>
      <div className="bg-white rounded-3xl shadow-xl p-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-1 bg-gradient-to-r from-orange-100 to-red-100 p-2 rounded-2xl">
            <TabsTrigger value="videos" className="data-[state=active]:bg-white data-[state=active]:text-orange-600 data-[state=active]:shadow-lg rounded-xl font-bold transition-all duration-300">
              Videos
            </TabsTrigger>
          </TabsList>
          <TabsContent value="videos" className="mt-6">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-plant-dark mb-4 flex items-center gap-2">
                  🐱 Tom and Jerry
                </h3>
                <div className="flex justify-center">
                  <div className="bg-gradient-to-br from-orange-100 to-red-100 rounded-3xl shadow-2xl p-4" style={{ width: '100%', maxWidth: 900 }}>
                    <iframe 
                      width="800" 
                      height="450" 
                      src={YOUTUBE_TOM_AND_JERRY} 
                      title="Tom and Jerry Playlist" 
                      frameBorder="0" 
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                      allowFullScreen 
                      className="rounded-2xl"
                    ></iframe>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-plant-dark mb-4 flex items-center gap-2">
                  🎓 Akili and Me
                </h3>
                <div className="flex justify-center">
                  <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-3xl shadow-2xl p-4" style={{ width: '100%', maxWidth: 900 }}>
                    <iframe 
                      width="800" 
                      height="450" 
                      src={YOUTUBE_AKILI} 
                      title="Akili and Me Playlist" 
                      frameBorder="0" 
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                      allowFullScreen 
                      className="rounded-2xl"
                    ></iframe>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MultimediaContent;
