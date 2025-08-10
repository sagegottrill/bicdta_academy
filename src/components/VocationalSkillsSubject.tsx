import React, { useState } from "react";
import ReactMarkdown from 'react-markdown';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { UserCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const modules = [
  {
    name: 'Introduction to Vocational Skills',
    lessons: [
      {
        title: 'What are Vocational Skills?',
        content: (
          <ReactMarkdown>
            {`
# What are Vocational Skills?

**Objective**: To understand the concept of vocational skills and their importance.

**Vocational skills** are practical skills that people use in different kinds of work. These skills are important because they help people perform jobs that require physical activity, creativity, or technical knowledge.

* Examples of **vocational skills**:
  * **Carpentry** (working with wood to make furniture)
  * **Sewing** (making clothes and other items)
  * **Cooking** (preparing food)
  * **Gardening** (growing plants and vegetables)

**Exercise**:
1. Name **three vocational skills** you have seen people use in your community.
2. Why do you think it’s important to learn vocational skills?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Why Learn Vocational Skills?',
        content: (
          <ReactMarkdown>
            {`
# Why Learn Vocational Skills?

**Objective**: To understand why learning vocational skills is important.

Learning vocational skills helps you become **self-reliant**, **creative**, and **useful** to your community. Vocational skills can also help you earn money and support your family.

**Examples of Benefits**:
* **Self-reliance**: You can make or repair things on your own.
* **Creativity**: You can design your own clothes, furniture, or gardens.
* **Job opportunities**: Many jobs require practical skills like cooking, tailoring, or farming.

**Exercise**:
1. Write down **two reasons** why learning a vocational skill is important.
2. Which vocational skill would you like to learn more about? Why?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Basic Sewing Skills',
    lessons: [
      {
        title: 'Introduction to Sewing',
        content: (
          <ReactMarkdown>
            {`
# Introduction to Sewing

**Objective**: To learn the basics of sewing.

**Sewing** is the art of joining pieces of fabric together using a needle and thread. It is used to make clothes, bags, and other items.

**Essential Tools for Sewing**:
* **Needle**: Used to sew fabric together.
* **Thread**: The material used to stitch fabric.
* **Scissors**: Used to cut fabric.
* **Measuring tape**: Helps to measure fabric accurately.
* **Pins**: Used to hold fabric in place before sewing.

**Activity**:
* Practice threading a needle.
* Use a piece of fabric to practice **stitching** in a straight line.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Making a Simple Handkerchief',
        content: (
          <ReactMarkdown>
            {`
# Making a Simple Handkerchief

**Objective**: To learn how to make a simple handkerchief by hand sewing.

A **handkerchief** is a small piece of cloth used for wiping the face or hands. Making a handkerchief is a simple project to practice basic sewing skills.

**Steps**:
1. **Cut the fabric**: Cut a square piece of fabric (around 30 cm x 30 cm).
2. **Fold the edges**: Fold each edge of the fabric slightly to prevent fraying.
3. **Sew the edges**: Use a simple stitch to sew along the edges, keeping the fabric together.

**Activity**:
* Sew a small handkerchief using fabric and a needle.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Basic Cooking Skills',
    lessons: [
      {
        title: 'Introduction to Cooking',
        content: (
          <ReactMarkdown>
            {`
# Introduction to Cooking

**Objective**: To learn basic cooking skills and safety in the kitchen.

**Cooking** is the process of preparing food to make it safe to eat. It involves using heat to cook food like vegetables, meat, and grains.

**Kitchen Safety**:
* Always **wash your hands** before cooking.
* Use **knives carefully** to avoid cutting yourself.
* Keep the kitchen clean to avoid foodborne illnesses.

**Common Kitchen Tools**:
* **Stove**: Used to cook food using heat.
* **Knife**: Used for cutting vegetables, fruits, and meat.
* **Cutting board**: Used as a surface to cut food safely.
* **Cooking pot**: Used to boil or cook food.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Making a Simple Sandwich',
        content: (
          <ReactMarkdown>
            {`
# Making a Simple Sandwich

**Objective**: To learn how to make a simple sandwich.

A **sandwich** is a simple meal made by placing fillings (like meat, vegetables, or cheese) between two slices of bread.

**Steps**:
1. **Choose your bread**: Use two slices of bread.
2. **Add fillings**: Place your favorite fillings like cheese, lettuce, tomatoes, and cucumber on one slice.
3. **Put the slices together**: Place the second slice of bread on top.

**Activity**:
* Make a sandwich with your favorite fillings.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Basic Gardening Skills',
    lessons: [
      {
        title: 'Introduction to Gardening',
        content: (
          <ReactMarkdown>
            {`
# Introduction to Gardening

**Objective**: To understand the basics of gardening and growing plants.

**Gardening** is the practice of growing plants like flowers, vegetables, and fruits. It is an enjoyable activity that also helps to beautify our environment and provide food.

**Essential Gardening Tools**:
* **Shovel**: Used to dig and move soil.
* **Watering can**: Used to water plants.
* **Seeds**: The starting point of growing a plant.
* **Garden gloves**: Protect hands while working in the garden.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Planting a Simple Plant',
        content: (
          <ReactMarkdown>
            {`
# Planting a Simple Plant

**Objective**: To learn how to plant a seed and care for it.

Planting a seed involves placing the seed into the soil, covering it with earth, and watering it regularly. Over time, the seed will grow into a plant.

**Steps**:
1. **Choose a seed**: For beginners, choose easy-to-grow seeds like beans or sunflower.
2. **Prepare the soil**: Dig a small hole in the soil and place the seed inside.
3. **Water regularly**: Water the seed every day but not too much to avoid drowning the plant.

**Activity**:
* Plant a seed in a small pot or garden, and observe its growth over time.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Basic Carpentry Skills',
    lessons: [
      {
        title: 'Introduction to Carpentry',
        content: (
          <ReactMarkdown>
            {`
# Introduction to Carpentry

**Objective**: To learn the basics of carpentry.

**Carpentry** is the skill of making things from wood, like furniture and toys. It requires tools such as hammers, nails, and saws to cut and shape the wood.

**Carpentry Tools**:
* **Hammer**: Used to drive nails into wood.
* **Saw**: Used to cut wood.
* **Nails**: Small metal pins used to fasten wood together.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Making a Simple Wooden Toy',
        content: (
          <ReactMarkdown>
            {`
# Making a Simple Wooden Toy

**Objective**: To learn how to make a simple toy from wood.

Making a wooden toy involves cutting, sanding, and painting the wood. For beginners, you can make simple toys like **wooden cars** or **wooden blocks**.

**Activity**:
* With adult supervision, make a simple wooden toy using small blocks of wood.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Local Crafts',
    lessons: [
      {
        title: 'Making Beads and Bracelets',
        content: (
          <ReactMarkdown>
            {`
# Making Beads and Bracelets

**Objective:** Learn how to make simple jewelry using beads.

In Maiduguri, children and adults make colorful beads and bracelets for festivals and daily wear.

**Example:**
- Use string and plastic beads to make a bracelet for Sallah.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Weaving Mats',
        content: (
          <ReactMarkdown>
            {`
# Weaving Mats

**Objective:** Learn about weaving mats from local grasses.

Mats are used for sitting, sleeping, and praying. Local artisans weave mats using dried grass and colorful threads.

**Example:**
- Mats are sold in Maiduguri markets and used in many homes.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Maiduguri Cooking',
    lessons: [
      {
        title: 'Making Tuwo and Miyan Kuka',
        content: (
          <ReactMarkdown>
            {`
# Making Tuwo and Miyan Kuka

**Objective:** Learn how to cook local dishes.

Tuwo is a soft food made from maize or millet. Miyan Kuka is a soup made from baobab leaves. These are favorite foods in Maiduguri.

**Example:**
- Families eat tuwo and miyan kuka together, especially during festivals.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Cooking with Firewood',
        content: (
          <ReactMarkdown>
            {`
# Cooking with Firewood

**Objective:** Learn about traditional cooking methods.

Many families in Maiduguri use firewood or charcoal to cook food. It is important to cook safely and keep the kitchen clean.

**Example:**
- Always cook outside or in a well-ventilated kitchen.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Local Farming',
    lessons: [
      {
        title: 'Planting Millet and Beans',
        content: (
          <ReactMarkdown>
            {`
# Planting Millet and Beans

**Objective:** Learn how to plant and care for local crops.

Farmers in Maiduguri plant millet and beans during the rainy season. They use hoes and watering cans to care for the crops.

**Example:**
- Millet is used to make tuwo. Beans are cooked in stews.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Harvesting and Storing Crops',
        content: (
          <ReactMarkdown>
            {`
# Harvesting and Storing Crops

**Objective:** Learn how crops are harvested and stored in Maiduguri.

After crops are harvested, they are dried in the sun and stored in sacks or silos to keep them safe from pests.

**Example:**
- Farmers store millet in large sacks for use during the dry season.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Local Trades & Services',
    lessons: [
      {
        title: 'Barbering and Hairdressing',
        content: (
          <ReactMarkdown>
            {`
# Barbering and Hairdressing

**Objective:** Learn about local trades like barbering and hairdressing.

Barbers and hairdressers help people look neat. They use clippers, scissors, and combs. Many children in Maiduguri visit the barber before Eid.

**Practice:**
- What tools does a barber use?
- Why is it important to keep hair clean?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Shoe Repair and Tailoring',
        content: (
          <ReactMarkdown>
            {`
# Shoe Repair and Tailoring

**Objective:** Learn about shoe repair and tailoring in Maiduguri.

Cobbler repairs shoes using glue and thread. Tailors sew clothes for Sallah and school.

**Practice:**
- Who repairs your shoes at home?
- What does a tailor do?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Entrepreneurship & Business',
    lessons: [
      {
        title: 'Starting a Small Business',
        content: (
          <ReactMarkdown>
            {`
# Starting a Small Business

**Objective:** Learn how to start a small business in Maiduguri.

Children can help their families sell goods in the market. They learn to count money, give change, and talk to customers.

**Example:**
- Amina helps her mother sell groundnuts at Monday Market.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Saving and Budgeting',
        content: (
          <ReactMarkdown>
            {`
# Saving and Budgeting

**Objective:** Learn how to save money and plan spending.

It is important to save part of your money for future needs. Budgeting helps you plan how to spend and save.

**Example:**
- Musa saves ₦50 every week to buy a new school bag.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Home Management',
    lessons: [
      {
        title: 'Cleaning and Organizing',
        content: (
          <ReactMarkdown>
            {`
# Cleaning and Organizing

**Objective:** Learn how to keep your home clean and organized.

Sweep the floor, wash dishes, and arrange clothes. A clean home is healthy and happy.

**Practice:**
- What chores do you do at home?
- Why is it important to keep your room tidy?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Cooking Safety',
        content: (
          <ReactMarkdown>
            {`
# Cooking Safety

**Objective:** Learn how to stay safe in the kitchen.

Use knives and fire carefully. Always ask an adult for help with hot pots and stoves.

**Practice:**
- What should you do if you burn your hand?
- Why is kitchen safety important?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Technology in Work',
    lessons: [
      {
        title: 'Using Phones and Computers',
        content: (
          <ReactMarkdown>
            {`
# Using Phones and Computers

**Objective:** Learn how technology helps in work and business.

Phones are used to call customers. Computers help with record-keeping and design.

**Practice:**
- How does your family use a phone for work?
- What can you do with a computer?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Solar Power for Work',
        content: (
          <ReactMarkdown>
            {`
# Solar Power for Work

**Objective:** Learn how solar energy is used in Maiduguri businesses.

Solar panels provide electricity for shops and homes. They help barbers, tailors, and students study at night.

**Practice:**
- Where have you seen solar panels in Maiduguri?
- Why is solar power useful?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Teamwork & Communication',
    lessons: [
      {
        title: 'Working Together',
        content: (
          <ReactMarkdown>
            {`
# Working Together

**Objective:** Learn about teamwork in vocational activities.

People work together to build houses, cook food, and clean the environment. Teamwork makes work easier and faster.

**Practice:**
- Name a time you worked with others.
- Why is teamwork important?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Good Communication',
        content: (
          <ReactMarkdown>
            {`
# Good Communication

**Objective:** Learn how to communicate well at work and home.

Speak clearly, listen to others, and ask questions. Good communication helps avoid mistakes.

**Practice:**
- How do you ask for help at home?
- Why is listening important?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Local Business Stories',
    lessons: [
      {
        title: 'A Market Day Story',
        content: (
          <ReactMarkdown>
            {`
# A Market Day Story

**Objective:** Read a story about business in Maiduguri.

Fatima helps her mother sell tomatoes at the market. She learns to count money and greet customers. At the end of the day, they save some money for school fees.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'A Craft Success Story',
        content: (
          <ReactMarkdown>
            {`
# A Craft Success Story

**Objective:** Read a story about making and selling crafts.

Musa makes bracelets with his friends. They sell them at the market and use the money to buy school supplies.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Fun Vocational Facts',
    lessons: [
      {
        title: 'Amazing Skills Facts',
        content: (
          <ReactMarkdown>
            {`
# Amazing Skills Facts

**Objective:** Discover fun and surprising facts about vocational skills.

- The world’s largest mat was woven in Nigeria!
- Some tailors in Maiduguri can sew a dress in one day.
- Cooking competitions are held during Sallah festivals.

**Practice:**
- Which skill would you like to learn?
- Share a fun skill fact with your class.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Vocational Riddles',
        content: (
          <ReactMarkdown>
            {`
# Vocational Riddles

**Objective:** Solve fun riddles about work and skills.

Riddle: I fix shoes and bags. Who am I? (Cobbler)

Riddle: I cook food for many people. Who am I? (Cook)

**Practice:**
- Can you make your own vocational riddle?
- Try to stump your friends with a question!
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
];

export { modules };

const moduleList = modules.map((m) => ({ emoji: '🛠️', name: m.name }));

export default function VocationalSkillsSubject() {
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
              <span className="text-xs font-bold text-white">🛠️</span>
            </div>
          </div>
          <div className="text-center">
            <h2 className="text-2xl font-black text-gray-900 mb-1">Vocational Skills</h2>
            <p className="text-sm text-gray-500 font-medium">Master practical skills for life</p>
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
          🛠️ Practical skills for life! 🛠️
        </div>
      </aside>
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col p-6 lg:p-8">
        {/* Back to Subjects Button */}
        {/* Welcome Section */}
        <div className="w-full mb-8">
          <div className="bg-gradient-to-r from-green-500 via-emerald-600 to-teal-600 text-white p-8 rounded-3xl shadow-2xl shadow-green-500/25 flex flex-col gap-3">
            <h1 className="text-4xl font-black mb-2 flex items-center gap-3">
              <span className="text-5xl">🛠️</span>
              Welcome to Vocational Skills!
            </h1>
            <p className="text-xl font-semibold text-green-100">Learn practical skills for daily life and future careers. Start sewing, cooking, gardening, and building in Maiduguri and beyond!</p>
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
            Vocational Skills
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