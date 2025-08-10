import React, { useState } from "react";
import ReactMarkdown from 'react-markdown';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { UserCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const modules = [
  {
    name: 'Introduction to Digital Literacy',
    lessons: [
      {
        title: 'What is Digital Literacy?',
        content: (
          <ReactMarkdown>
            {`
# What is Digital Literacy?

**Objective**: To understand what **digital literacy** is and why it is important.

**Digital literacy** means having the knowledge and skills to use digital tools like **computers**, **smartphones**, and **tablets** effectively and responsibly. In today’s world, digital literacy is very important for learning, communication, and creativity.

**Examples of Digital Tools**:

* **Computers**: Used for learning, writing, and research.
* **Smartphones**: Used for communication, learning, and entertainment.
* **Tablets**: Used for reading e-books and online learning.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'The Importance of Technology in Our Lives',
        content: (
          <ReactMarkdown>
            {`
# The Importance of Technology in Our Lives

**Objective**: To learn how technology impacts our daily lives.

Technology helps us in many ways. It makes communication faster, helps us **search for information** online, and allows us to **study** from anywhere in the world. It also helps us **create things** like pictures, music, and videos.

* **Communication**: We can use **emails** and **social media** to stay in touch with friends and family.
* **Education**: We can use the internet to **research** and learn new things.
* **Entertainment**: Technology lets us watch **movies**, listen to **music**, and play **games**.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Using Digital Devices',
    lessons: [
      {
        title: 'Using a Computer and Tablet',
        content: (
          <ReactMarkdown>
            {`
# Using a Computer and Tablet

**Objective**: To learn how to use a **computer** or **tablet** for basic tasks.

A **computer** or **tablet** is an important tool for learning. You can use these devices to:

* **Type** documents (e.g., letters, essays).
* **Search the internet** for information.
* **Create and edit pictures or videos**.
* **Listen to music** and watch videos.

**Basic Functions of a Computer**:

* **Mouse**: Used to click on things.
* **Keyboard**: Used to type.
* **Screen**: Where you see everything you are working on.
* **Touchscreen (for tablets)**: Touching the screen to select or type.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Using the Internet Safely',
        content: (
          <ReactMarkdown>
            {`
# Using the Internet Safely

**Objective**: To understand how to use the internet safely and responsibly.

The **internet** is a powerful tool for learning, but it is important to use it **safely**. Here are some rules for using the internet safely:

* **Never share personal information** (like your full name, address, or phone number) online.
* **Be careful with strangers** on the internet. Don’t talk to people you don’t know.
* **Ask an adult** if you find something that makes you uncomfortable.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Searching and Researching Online',
    lessons: [
      {
        title: 'How to Search the Internet',
        content: (
          <ReactMarkdown>
            {`
# How to Search the Internet

**Objective**: To learn how to use **search engines** to find information.

A **search engine** like **Google** helps you find information on the internet. You can search for topics like “How to plant a tree” or “History of Nigeria” by typing your question or keywords into the search box.

**Steps to Search**:

1. Go to the search engine (like **Google**).
2. Type your question or keywords in the search box.
3. Click on the search button (usually marked **“Search”** or **“Enter”**).
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Evaluating Online Information',
        content: (
          <ReactMarkdown>
            {`
# Evaluating Online Information

**Objective**: To learn how to evaluate if the information you find online is reliable.

When searching the internet, it’s important to make sure the information you find is **accurate** and **reliable**. Here’s how to tell if information is trustworthy:

* **Check the source**: Is the website from a **reliable organization** (e.g., a school or government)?
* **Look for evidence**: Does the website give **facts** or just opinions?
* **Be careful with unknown websites**: Not all websites give correct information.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Creating Digital Content',
    lessons: [
      {
        title: 'Making a Simple Document',
        content: (
          <ReactMarkdown>
            {`
# Making a Simple Document

**Objective**: To learn how to create a **text document** on a computer.

A **text document** is where you can write, edit, and save your work. You can use programs like **Microsoft Word** or **Google Docs** to create documents.

**Steps to Create a Simple Document**:

1. Open a word processor (like **Microsoft Word** or **Google Docs**).
2. Click the **new document** button.
3. Start typing your text (e.g., write a story or a report).
4. Save your document by clicking on **File** → **Save**.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Making a Simple Presentation',
        content: (
          <ReactMarkdown>
            {`
# Making a Simple Presentation

**Objective**: To learn how to create a simple **presentation** using a computer.

A **presentation** is a series of slides that you can use to show information in a fun way. Programs like **Microsoft PowerPoint** or **Google Slides** can be used to create presentations.

**Steps to Make a Simple Presentation**:

1. Open **PowerPoint** or **Google Slides**.
2. Choose a **theme** for your slides (like colorful or plain).
3. Add a title slide and write something like “My Family”.
4. Add new slides and write about different family members.
5. Save and share your presentation.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Online Communication and Collaboration',
    lessons: [
      {
        title: 'Communicating Online',
        content: (
          <ReactMarkdown>
            {`
# Communicating Online

**Objective**: To understand how to communicate effectively online.

**Online communication** involves using emails, messaging apps, and social media to talk to others. Here are some tips:

* Always be **polite** when communicating online.
* **Respond** to emails and messages in a timely manner.
* Use **appropriate language** and avoid using all caps (it can seem like shouting!).
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Working Together Online',
        content: (
          <ReactMarkdown>
            {`
# Working Together Online

**Objective**: To learn how to collaborate with others using digital tools.

You can **work together** with others using digital tools like **Google Docs**, **Google Sheets**, or **shared folders**. These tools let multiple people work on the same project at the same time.

**Example**:
You and your friends can create a shared document to **write a story together**.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
];

// Add new modules for Maiduguri/Borno context and expand lesson count
modules.push(
  {
    name: 'Local Tech Stories',
    lessons: [
      {
        title: 'A Computer in the Market',
        content: (
          <ReactMarkdown>
            {`
# A Computer in the Market

**Objective:** Learn how computers are used in Maiduguri markets.

Some shops in Monday Market use computers to keep records and print receipts. Children see computers in cyber cafes and schools.

**Example:**
- Musa visits a cyber cafe to check his school results online.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Mobile Phones in Maiduguri',
        content: (
          <ReactMarkdown>
            {`
# Mobile Phones in Maiduguri

**Objective:** Learn how mobile phones are used for business and learning.

People use phones to call family, send money, and learn new things. Many students use phones to join WhatsApp study groups.

**Example:**
- Amina’s mother uses her phone to check market prices.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Digital Skills for Maiduguri',
    lessons: [
      {
        title: 'Learning to Type in School',
        content: (
          <ReactMarkdown>
            {`
# Learning to Type in School

**Objective:** Learn how students in Maiduguri practice typing.

Many schools have computer labs where students learn to type. Typing helps with writing stories and doing homework.

**Example:**
- Musa types his name and school on the computer.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Using the Internet for Homework',
        content: (
          <ReactMarkdown>
            {`
# Using the Internet for Homework

**Objective:** Learn how to use the internet to find information for school.

Students use Google to search for facts, watch science videos, and read news about Maiduguri.

**Example:**
- Hauwa searches for “history of Borno State” for her homework.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Internet Safety in Nigeria',
    lessons: [
      {
        title: 'Staying Safe on Social Media',
        content: (
          <ReactMarkdown>
            {`
# Staying Safe on Social Media

**Objective:** Learn how to use social media safely in Maiduguri.

Children use WhatsApp, Facebook, and Instagram to chat and share pictures. It is important to keep accounts private and not talk to strangers.

**Example:**
- Musa only accepts friend requests from people he knows.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Avoiding Scams Online',
        content: (
          <ReactMarkdown>
            {`
# Avoiding Scams Online

**Objective:** Learn how to avoid scams and fake news.

Some people try to trick others online. Never send money or share personal information with strangers.

**Example:**
- Amina checks with her teacher before clicking on links in messages.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Digital Creativity',
    lessons: [
      {
        title: 'Making Posters and Cards',
        content: (
          <ReactMarkdown>
            {`
# Making Posters and Cards

**Objective:** Learn how to use computers to make posters and cards.

Children use drawing apps to make birthday cards and posters for school events.

**Example:**
- Musa designs a poster for his school’s cultural day.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Recording Audio and Video',
        content: (
          <ReactMarkdown>
            {`
# Recording Audio and Video

**Objective:** Learn how to record and share audio and video.

Phones and computers can record songs, stories, and lessons. Students share their recordings with friends and teachers.

**Example:**
- Hauwa records a poem and sends it to her teacher on WhatsApp.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Social Media in Maiduguri',
    lessons: [
      {
        title: 'Joining WhatsApp Study Groups',
        content: (
          <ReactMarkdown>
            {`
# Joining WhatsApp Study Groups

**Objective:** Learn how students use WhatsApp to study together.

Many students in Maiduguri join WhatsApp groups to share notes, ask questions, and help each other with homework.

**Example:**
- Musa asks his friends for help with a maths problem in the group.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Sharing Local News Online',
        content: (
          <ReactMarkdown>
            {`
# Sharing Local News Online

**Objective:** Learn how to share and find news about Maiduguri online.

Students use Facebook and WhatsApp to read and share news about their community, school events, and local heroes.

**Example:**
- Hauwa shares a story about a new library opening in Maiduguri.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Digital Citizenship',
    lessons: [
      {
        title: 'Being a Good Digital Citizen',
        content: (
          <ReactMarkdown>
            {`
# Being a Good Digital Citizen

**Objective:** Learn how to behave responsibly and kindly online.

A good digital citizen is polite, respects others, and follows rules online. Never bully or spread rumors. Report bad behavior to an adult.

**Practice:**
- How can you be kind online?
- Why is it important to follow rules on the internet?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Protecting Your Privacy',
        content: (
          <ReactMarkdown>
            {`
# Protecting Your Privacy

**Objective:** Learn how to keep your information safe online.

Never share your password or personal details. Use strong passwords and log out after using public computers.

**Practice:**
- What is a strong password?
- Why should you log out after using a computer?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Coding Basics',
    lessons: [
      {
        title: 'What is Coding?',
        content: (
          <ReactMarkdown>
            {`
# What is Coding?

**Objective:** Learn the basics of computer programming.

Coding is telling a computer what to do using special languages. Kids can learn coding with games and apps.

**Practice:**
- Name one thing you would like to make with coding.
- Why is coding important for the future?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Fun with Scratch',
        content: (
          <ReactMarkdown>
            {`
# Fun with Scratch

**Objective:** Learn about Scratch, a coding tool for kids.

Scratch lets you make stories, games, and animations by snapping blocks together. Many schools in Maiduguri use Scratch for coding clubs.

**Practice:**
- What story would you like to make in Scratch?
- Can you draw a character in Scratch?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Troubleshooting & Problem Solving',
    lessons: [
      {
        title: 'Fixing Simple Tech Problems',
        content: (
          <ReactMarkdown>
            {`
# Fixing Simple Tech Problems

**Objective:** Learn how to solve common computer and phone problems.

If your computer freezes, try restarting it. If your phone won’t charge, check the cable. Ask an adult for help if you are stuck.

**Practice:**
- What should you do if your computer won’t turn on?
- Who can help you fix a tech problem at home?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Staying Safe from Viruses',
        content: (
          <ReactMarkdown>
            {`
# Staying Safe from Viruses

**Objective:** Learn how to protect your devices from viruses.

Do not open unknown links or download strange files. Use antivirus software if possible.

**Practice:**
- What is a computer virus?
- How can you keep your device safe?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Local Tech Jobs & Opportunities',
    lessons: [
      {
        title: 'Tech Jobs in Maiduguri',
        content: (
          <ReactMarkdown>
            {`
# Tech Jobs in Maiduguri

**Objective:** Learn about technology jobs in your community.

People work as computer teachers, phone repairers, cyber cafe operators, and graphic designers. Tech jobs are growing in Maiduguri.

**Practice:**
- Name a tech job you know in Maiduguri.
- Why are tech jobs important for the future?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Becoming a Digital Leader',
        content: (
          <ReactMarkdown>
            {`
# Becoming a Digital Leader

**Objective:** Learn how to help others with technology.

You can teach friends to use computers, help elders with phones, or start a tech club at school.

**Practice:**
- How can you help others learn about technology?
- Would you like to start a tech club?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Digital Fun Facts',
    lessons: [
      {
        title: 'Amazing Digital Facts',
        content: (
          <ReactMarkdown>
            {`
# Amazing Digital Facts

**Objective:** Discover fun and surprising facts about technology.

- The first computer was as big as a room!
- Nigeria has over 100 million internet users.
- The word “robot” comes from a Czech word meaning “work”.

**Practice:**
- Which fact surprised you most?
- Share a digital fun fact with your class.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Digital Riddles',
        content: (
          <ReactMarkdown>
            {`
# Digital Riddles

**Objective:** Solve fun riddles about computers and technology.

Riddle: I help you search for things online. What am I? (Search engine)

Riddle: I am a small computer you can carry in your pocket. What am I? (Smartphone)

**Practice:**
- Can you make your own digital riddle?
- Try to stump your friends with a question!
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
);

export { modules };

const moduleList = modules.map((m) => ({ emoji: '💻', name: m.name }));

export default function DigitalLiteracySubject() {
  const [currentModuleIdx, setCurrentModuleIdx] = useState(0);
  const [currentLessonIdx, setCurrentLessonIdx] = useState(0);
  const getModuleIdxByName = (name) => modules.findIndex(m => m.name === name);
  const navigate = useNavigate();

  return (
    <div className="flex flex-col lg:flex-row min-h-[80vh] w-full">
      {/* Premium Sidebar */}
      <aside className="sticky top-0 h-screen w-full lg:w-80 bg-white/95 backdrop-blur-md border-r border-gray-200 p-6 flex-shrink-0 font-poppins shadow-lg z-10 flex flex-col gap-6">
        {/* Course Header */}
        <div className="flex flex-col items-center gap-3 mb-4">
          <div className="relative">
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-4 shadow-lg">
              <UserCircle className="w-12 h-12 text-white" />
            </div>
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full border-2 border-white flex items-center justify-center">
              <span className="text-xs font-bold text-white">💻</span>
            </div>
          </div>
          <div className="text-center">
            <h2 className="text-2xl font-black text-gray-900 mb-1">Digital Literacy</h2>
            <p className="text-sm text-gray-500 font-medium">Master technology for the future</p>
          </div>
        </div>
        
        <div className="border-t border-gray-200 my-2" />
        
        <h3 className="font-black text-lg mb-4 text-gray-900 flex items-center gap-2">
          <span className="text-xl">📚</span>
          Course Modules
        </h3>
        
        <ul className="space-y-3 overflow-y-auto flex-1">
          {moduleList.map((mod, idx) => {
            const mIdx = getModuleIdxByName(mod.name);
            const isActive = mIdx === currentModuleIdx;
            
            return (
              <li key={mod.name}>
                <button
                  className={`w-full flex items-center gap-4 text-left p-4 rounded-2xl transition-all duration-200 font-semibold ${
                    isActive 
                      ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg shadow-green-500/25' 
                      : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 hover:border-green-300 hover:shadow-md'
                  }`}
                  onClick={() => {
                    if (mIdx !== -1) {
                      setCurrentModuleIdx(mIdx);
                      setCurrentLessonIdx(0);
                    }
                  }}
                >
                  <span className="text-2xl">{mod.emoji}</span>
                  <span className="flex-1">{mod.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
        
        <div className="border-t border-gray-200 my-4" />
        <div className="text-center text-xs text-gray-500 font-medium bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-3 border border-green-100">
          💻 Digital skills for the future! 💻
        </div>
      </aside>
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col p-6 lg:p-8">
        {/* Back to Subjects Button */}
        {/* Welcome Section */}
        <div className="w-full mb-8">
          <div className="bg-gradient-to-r from-green-500 via-emerald-600 to-teal-600 text-white p-8 rounded-3xl shadow-2xl shadow-green-500/25 flex flex-col gap-3">
            <h1 className="text-4xl font-black mb-2 flex items-center gap-3">
              <span className="text-5xl">💻</span>
              Welcome to Digital Literacy!
            </h1>
            <p className="text-xl font-semibold text-green-100">Learn how to use computers and the internet safely and smartly. Digital skills open doors for your future in Maiduguri and beyond!</p>
            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center gap-2 bg-white/20 rounded-xl px-4 py-2">
                <span className="text-2xl">🎯</span>
                <span className="font-semibold">Current Module: {modules[currentModuleIdx].name}</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 rounded-xl px-4 py-2">
                <span className="text-2xl">📝</span>
                <span className="font-semibold">Lesson {currentLessonIdx + 1} of {modules[currentModuleIdx].lessons.length}</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Breadcrumb */}
        <nav className="w-full mb-6 text-sm flex flex-wrap items-center gap-2 bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-gray-200">
          <button 
            className="text-green-600 hover:text-green-700 font-semibold transition-colors" 
            onClick={() => { setCurrentModuleIdx(0); setCurrentLessonIdx(0); }}
          >
            Digital Literacy
          </button>
          <span className="text-gray-400">/</span>
          <button 
            className="text-green-600 hover:text-green-700 font-semibold transition-colors" 
            onClick={() => setCurrentLessonIdx(0)}
          >
            {modules[currentModuleIdx].name}
          </button>
          <span className="text-gray-400">/</span>
          <span className="font-bold text-gray-900">{modules[currentModuleIdx].lessons[currentLessonIdx].title}</span>
        </nav>
        
        {/* Lesson Content */}
        <Card className="w-full mb-8 bg-white/95 backdrop-blur-sm shadow-2xl border border-gray-200 rounded-3xl overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b border-green-100">
            <CardTitle className="text-3xl font-black text-gray-900 mb-3">{modules[currentModuleIdx].lessons[currentLessonIdx].title}</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-lg max-w-none font-poppins p-8">
            {modules[currentModuleIdx].lessons[currentLessonIdx].content}
          </CardContent>
        </Card>
        {/* Navigation Buttons */}
        <div className="flex gap-6 w-full justify-between">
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