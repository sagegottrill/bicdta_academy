import React, { useState } from "react";
import ReactMarkdown from 'react-markdown';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { UserCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const modules = [
  {
    name: 'Patriotism and National Unity',
    lessons: [
      {
        title: 'What is Patriotism?',
        content: (
          <ReactMarkdown>
            {`
# What is Patriotism?

**Objective**: To understand the concept of patriotism and how it relates to being a good citizen.

**Patriotism** means having a strong love and pride for your country. A patriot is someone who cares about their country and works to make it a better place.

* **Examples of Patriotism**:
  * Singing the **national anthem** at school assemblies in Maiduguri.
  * Participating in national events and festivals like Independence Day.
  * Supporting local businesses and industries in Borno State.

**Exercise**:
1. What does patriotism mean to you?
2. How can you show love for your country?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'National Unity',
        content: (
          <ReactMarkdown>
            {`
# National Unity

**Objective**: To understand the importance of national unity in Nigeria.

**National unity** means coming together as one country despite our differences in **language**, **ethnicity**, and **religion**. In Nigeria, we are united in diversity, and it is important to respect each other's differences.

* **Examples of Unity in Nigeria**:
  * Working together to solve national problems, like keeping Maiduguri clean.
  * Celebrating **Unity Day** and **National Independence Day** together.

**Exercise**:
1. Why is national unity important for Nigeria?
2. What are some ways we can promote unity in our communities?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Respect for Others',
    lessons: [
      {
        title: 'What is Respect?',
        content: (
          <ReactMarkdown>
            {`
# What is Respect?

**Objective**: To understand what respect means and why it is important.

**Respect** means treating others the way you want to be treated. It includes listening to others, being kind, and valuing their opinions and rights. When you respect others, you create peaceful and positive relationships.

* **Examples of Respect**:
  * Listening to your parents and teachers at school in Maiduguri.
  * Saying "thank you" and "please" to others.
  * Avoiding name-calling or bullying.

**Exercise**:
1. Write down three ways you can show respect to your friends.
2. Why should we always respect our teachers and elders?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Tolerance and Understanding',
        content: (
          <ReactMarkdown>
            {`
# Tolerance and Understanding

**Objective**: To understand the importance of being tolerant and understanding of others.

**Tolerance** is the ability to accept and respect differences in others, whether in opinions, culture, or religion. It is important to understand that everyone is different and that these differences should be celebrated, not feared.

* **Examples of Tolerance**:
  * Being kind to people from different tribes or religions in Borno State.
  * Allowing others to express their opinions, even if you disagree.

**Exercise**:
1. Give an example of how you have shown tolerance at school or at home.
2. Why is it important to be understanding of others?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Integrity and Responsibility',
    lessons: [
      {
        title: 'What is Integrity?',
        content: (
          <ReactMarkdown>
            {`
# What is Integrity?

**Objective**: To learn about integrity and why it is important for being a responsible citizen.

**Integrity** means being honest and having strong moral principles. A person with integrity does the right thing, even when no one is watching. It involves:

* **Being honest** in all situations.
* **Keeping promises**.
* **Admitting mistakes** and learning from them.

**Exercise**:
1. Why is integrity important in everyday life?
2. Can you think of a time when someone showed integrity? Share the story.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Responsibility and Accountability',
        content: (
          <ReactMarkdown>
            {`
# Responsibility and Accountability

**Objective**: To understand personal responsibility and being accountable for one's actions.

**Responsibility** means taking care of your duties and being answerable for your actions. It also means fulfilling the roles expected of you in your family, school, and society.

* **Examples of Responsibility**:
  * Completing your schoolwork on time at a Maiduguri school.
  * Taking care of your personal belongings.
  * Helping others in need.

**Exercise**:
1. Write down **three responsibilities** you have at home.
2. Why is it important to be accountable for your actions?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Environmental Responsibility',
    lessons: [
      {
        title: 'Taking Care of the Environment',
        content: (
          <ReactMarkdown>
            {`
# Taking Care of the Environment

**Objective**: To learn the importance of caring for the environment.

Our environment includes everything around us: air, water, plants, animals, and land. **Environmental responsibility** means taking care of these natural resources so that future generations can enjoy them too.

* **Ways to Take Care of the Environment**:
  * **Planting trees** in Maiduguri to help clean the air.
  * **Recycling** waste materials.
  * **Saving water** by turning off taps when not in use.

**Exercise**:
1. What are some ways you can help keep the environment clean at home and school?
2. Why is it important to plant trees?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Waste Management and Recycling',
        content: (
          <ReactMarkdown>
            {`
# Waste Management and Recycling

**Objective**: To understand the importance of recycling and managing waste.

**Waste management** is the process of reducing, reusing, and recycling materials to keep the environment clean. Instead of throwing everything away, we should try to **recycle** things like paper, plastic, and glass.

* **Examples of Waste Management**:
  * **Recycling paper** to make new paper products.
  * **Composting** food waste to create fertilizer for farms in Borno.
  * Using **reusable bags** instead of plastic bags at the market.

**Exercise**:
1. What is recycling, and why should we do it?
2. Name three things you can recycle at home.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'National Symbols and Citizenship',
    lessons: [
      {
        title: 'National Symbols',
        content: (
          <ReactMarkdown>
            {`
# National Symbols

**Objective**: To understand the importance of national symbols in Nigeria.

National symbols represent the **identity** and **heritage** of a country. In Nigeria, some important national symbols are:

* **The National Flag**: Represents the unity of the country.
* **The National Anthem**: A song that expresses the nation's patriotism and unity.
* **The Coat of Arms**: Represents Nigeria’s history, resources, and unity.

**Exercise**:
1. What does the **green** color in the Nigerian flag represent?
2. Why do you think the **National Anthem** is important?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Being a Good Citizen',
        content: (
          <ReactMarkdown>
            {`
# Being a Good Citizen

**Objective**: To learn the role of good citizenship and how to contribute positively to society.

Being a **good citizen** means following the laws of the country, respecting others, and contributing to the community. Good citizens are involved in their community and work towards making the country a better place.

* **Examples of Being a Good Citizen**:
  * **Voting** when you are old enough.
  * Helping to **maintain peace** in the community.
  * **Volunteering** to help others, like cleaning up Maiduguri streets.

**Exercise**:
1. What are three things you can do to be a good citizen?
2. Why is it important to follow the **laws** of the country?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
];

const moduleList = modules.map((m) => ({ emoji: '🇳🇬', name: m.name }));

export default function NationalValuesSubject() {
  const [currentModuleIdx, setCurrentModuleIdx] = useState(0);
  const [currentLessonIdx, setCurrentLessonIdx] = useState(0);
  const getModuleIdxByName = (name) => modules.findIndex(m => m.name === name);
  const navigate = useNavigate();

  return (
    <div className="flex flex-col md:flex-row min-h-[80vh] w-full bg-gradient-to-br from-plant-pale to-plant-light">
      {/* Sidebar: Only modules, no lesson dropdowns */}
      <aside className="sticky top-0 h-screen w-full md:w-80 bg-white/90 border-r border-sidebar-border p-6 flex-shrink-0 font-poppins shadow-xl z-10 flex flex-col gap-6">
        {/* Mascot/Avatar and Course Title */}
        <div className="flex flex-col items-center gap-2 mb-2">
          <div className="bg-plant-medium rounded-full p-3 shadow-lg mb-1 animate-bounce-slow">
            <UserCircle className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-2xl font-extrabold text-plant-dark drop-shadow mb-0">National Values Education</h2>
        </div>
        <div className="border-t border-plant-pale my-2" />
        <h3 className="font-extrabold text-lg mb-2 text-plant-dark flex items-center gap-2">Modules</h3>
        <ul className="space-y-2 overflow-y-auto flex-1">
          {moduleList.map((mod, idx) => {
            const mIdx = getModuleIdxByName(mod.name);
            return (
              <li key={mod.name}>
                <Button
                  variant={mIdx === currentModuleIdx ? 'default' : 'outline'}
                  size="lg"
                  className="w-full flex items-center gap-4 text-lg font-bold py-4 rounded-2xl justify-start px-6"
                  onClick={() => {
                    if (mIdx !== -1) {
                      setCurrentModuleIdx(mIdx);
                      setCurrentLessonIdx(0);
                    }
                  }}
                >
                  <span className="text-2xl mr-2">{mod.emoji}</span>
                  <span>{mod.name}</span>
                </Button>
              </li>
            );
          })}
        </ul>
        <div className="border-t border-plant-pale my-4" />
        <div className="text-center text-xs text-muted-foreground font-semibold mt-2">🇳🇬 Values shape our future! 🇳🇬</div>
      </aside>
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col items-center p-4 md:p-8 bg-background">
        {/* Back to Subjects Button */}
        <div className="w-full max-w-3xl mb-4 flex justify-start">
          <Button variant="outline" size="sm" className="rounded-xl" onClick={() => navigate('/')}>← Back to Subjects</Button>
        </div>
        {/* Welcome Section */}
        <div className="w-full max-w-3xl mb-8">
          <div className="bg-gradient-to-r from-plant-medium to-plant-deep text-white p-8 rounded-3xl shadow-lg flex flex-col gap-2 mb-4">
            <h1 className="text-4xl font-extrabold mb-2 flex items-center gap-3 drop-shadow-lg">
              🇳🇬 Welcome to National Values Education!
            </h1>
            <p className="text-lg font-semibold">Learn about the values that make Nigeria strong, united, and peaceful. Practice good citizenship every day in Maiduguri and beyond!</p>
          </div>
        </div>
        {/* Breadcrumb */}
        <nav className="w-full max-w-3xl mb-4 text-sm text-primary flex flex-wrap items-center gap-2">
          <Button variant="link" size="sm" className="p-0 h-auto" onClick={() => { setCurrentModuleIdx(0); setCurrentLessonIdx(0); }}>National Values Education</Button>
          <span>/</span>
          <Button variant="link" size="sm" className="p-0 h-auto" onClick={() => setCurrentLessonIdx(0)}>{modules[currentModuleIdx].name}</Button>
          <span>/</span>
          <span className="font-semibold">{modules[currentModuleIdx].lessons[currentLessonIdx].title}</span>
        </nav>
        {/* Lesson Content */}
        <Card className="w-full max-w-3xl mb-8 bg-white/90 shadow-2xl border-2 border-plant-pale rounded-3xl">
          <CardHeader>
            <CardTitle className="text-2xl mb-2 font-poppins text-plant-dark drop-shadow">{modules[currentModuleIdx].lessons[currentLessonIdx].title}</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-base max-w-none font-poppins">
            {modules[currentModuleIdx].lessons[currentLessonIdx].content}
          </CardContent>
        </Card>
        {/* Navigation Buttons */}
        <div className="flex gap-4 w-full max-w-3xl justify-between">
          <Button
            variant="outline"
            size="lg"
            onClick={() => {
              if (currentLessonIdx > 0) setCurrentLessonIdx(currentLessonIdx - 1);
              else if (currentModuleIdx > 0) {
                setCurrentModuleIdx(currentModuleIdx - 1);
                setCurrentLessonIdx(modules[currentModuleIdx - 1].lessons.length - 1);
              }
            }}
            disabled={currentModuleIdx === 0 && currentLessonIdx === 0}
          >
            Previous
          </Button>
          <Button
            variant="default"
            size="lg"
            onClick={() => {
              if (currentLessonIdx < modules[currentModuleIdx].lessons.length - 1) setCurrentLessonIdx(currentLessonIdx + 1);
              else if (currentModuleIdx < modules.length - 1) {
                setCurrentModuleIdx(moduleList.length - 1);
                setCurrentLessonIdx(0);
              }
            }}
            disabled={currentModuleIdx === modules.length - 1 && currentLessonIdx === modules[currentModuleIdx].lessons.length - 1}
          >
            Next
          </Button>
        </div>
      </main>
    </div>
  );
} 