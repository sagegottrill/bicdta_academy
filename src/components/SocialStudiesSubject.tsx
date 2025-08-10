import React, { useState } from "react";
import ReactMarkdown from 'react-markdown';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { UserCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const modules = [
  {
    name: 'Our Community',
    lessons: [
      {
        title: 'What is a Community?',
        content: (
          <ReactMarkdown>
            {`
# What is a Community?

**Objective**: To understand what a community is and its importance.

A **community** is a group of people who live in the same area and share common interests. Communities can be **small**, like a village, or **large**, like a city. People in a community work together to solve problems and make their lives better.

* **Types of Communities**:
  * **Rural communities**: Villages or towns with fewer people and more open space (e.g., villages around Maiduguri).
  * **Urban communities**: Large cities with more people, buildings, and businesses (e.g., Maiduguri city).
  * **Suburban communities**: Areas on the outskirts of cities, usually quieter with fewer people than urban areas.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'The Role of People in the Community',
        content: (
          <ReactMarkdown>
            {`
# The Role of People in the Community

**Objective**: To understand the different roles people play in the community.

In a community, every person has a role to play. People in the community help each other to make it a better place. Roles can include:

* **Teachers**: Educate children and help them learn.
* **Doctors**: Take care of people’s health.
* **Farmers**: Grow food and provide it to the community (e.g., farmers in Borno State).
* **Leaders**: Guide and make decisions for the community’s welfare.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Our Country – Nigeria',
    lessons: [
      {
        title: 'The Geography of Nigeria',
        content: (
          <ReactMarkdown>
            {`
# The Geography of Nigeria

**Objective**: To learn about the geography of Nigeria.

Nigeria is located in **West Africa**. It has many different types of **landforms** such as:

* **Mountains**: Nigeria has the **Jos Plateau** and the **Chappal Waddi** mountain.
* **Rivers**: The **Niger River** and **Benue River** are important for transport and water supply.
* **Lakes**: The **Chad Lake** in the northeastern part of Nigeria, near Maiduguri.

Nigeria also has different **climates**, from **tropical** in the south to **semi-arid** in the north (like Borno State).
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Nigeria’s States and Capitals',
        content: (
          <ReactMarkdown>
            {`
# Nigeria’s States and Capitals

**Objective**: To learn about the states and capitals of Nigeria.

Nigeria is made up of **36 states** and **1 Federal Capital Territory** (FCT), where the capital city, **Abuja**, is located. Each state has its own **capital city**.

* Example:
  * **Lagos** is the commercial capital of Nigeria.
  * **Kaduna** is the capital of Kaduna State.
  * **Borno** is the state where Maiduguri is the capital.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Citizenship and National Identity',
    lessons: [
      {
        title: 'What is Citizenship?',
        content: (
          <ReactMarkdown>
            {`
# What is Citizenship?

**Objective**: To understand the concept of citizenship and what it means to be a good citizen.

**Citizenship** means being a member of a country and having the rights and responsibilities that come with it. Good citizens:

* **Respect** the law.
* **Vote** when they are old enough.
* **Help** others in their community.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'National Symbols of Nigeria',
        content: (
          <ReactMarkdown>
            {`
# National Symbols of Nigeria

**Objective**: To learn about the national symbols of Nigeria.

National symbols represent the identity of the country. In Nigeria, these symbols include:

* **The National Flag**: Green and white stripes represent the country's agricultural and peace efforts.
* **The National Anthem**: A patriotic song that represents national unity.
* **The Coat of Arms**: Symbolizes the country’s resources and history.
* **The National Pledge**: A promise to serve Nigeria with loyalty.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Nigeria’s Cultural Diversity',
    lessons: [
      {
        title: 'Ethnic Groups in Nigeria',
        content: (
          <ReactMarkdown>
            {`
# Ethnic Groups in Nigeria

**Objective**: To understand the diversity of ethnic groups in Nigeria.

Nigeria is made up of over **250 ethnic groups**. The three largest groups are:

* **Hausa-Fulani** in the North (including Borno State).
* **Yoruba** in the West.
* **Igbo** in the East.

Each ethnic group has its own language, traditions, and cultures, but we are all **Nigerians** and must live together in harmony.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Languages in Nigeria',
        content: (
          <ReactMarkdown>
            {`
# Languages in Nigeria

**Objective**: To learn about the many languages spoken in Nigeria.

Nigeria has over **500 languages** spoken across the country. Some of the major languages include:

* **Hausa** (spoken in the North, including Maiduguri).
* **Yoruba** (spoken in the West).
* **Igbo** (spoken in the East).
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Community Challenges and Solutions',
    lessons: [
      {
        title: 'Common Problems in Nigerian Communities',
        content: (
          <ReactMarkdown>
            {`
# Common Problems in Nigerian Communities

**Objective**: To identify some common problems in Nigerian communities.

Communities in Nigeria face several challenges, including:

* **Poor sanitation** and waste management.
* **Lack of good roads**.
* **Limited access to education** in some areas.
* **Unemployment** among young people.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Working Together to Solve Problems',
        content: (
          <ReactMarkdown>
            {`
# Working Together to Solve Problems

**Objective**: To understand how working together can help solve problems in communities.

When people work together, they can solve problems more easily. For example, cleaning up the community, building better roads, or helping each other find jobs are ways to improve life for everyone.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Global Connections',
    lessons: [
      {
        title: 'Nigeria and the World',
        content: (
          <ReactMarkdown>
            {`
# Nigeria and the World

**Objective**: To learn about Nigeria’s connections to the world.

Nigeria is part of the world and interacts with other countries in many ways. Nigeria exports goods like **oil**, **cocoa**, and **agricultural products** to other countries. Nigeria also participates in global organizations like the **United Nations** (UN) and the **African Union** (AU).
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'How Technology Connects Us',
        content: (
          <ReactMarkdown>
            {`
# How Technology Connects Us

**Objective**: To understand how technology helps Nigeria connect with the world.

Technology allows us to communicate, share information, and do business with people in other countries. Nigeria is using technology in areas like **education**, **business**, and **healthcare** to make life better for its people.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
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
    name: 'Maiduguri History',
    lessons: [
      {
        title: 'The Founding of Maiduguri',
        content: (
          <ReactMarkdown>
            {`
# The Founding of Maiduguri

**Objective:** Learn about how Maiduguri became the capital of Borno State.

Maiduguri was founded over 100 years ago. It grew from a small village to a big city. Today, it is the center of trade, education, and culture in Borno.

**Example:**
- The Shehu’s Palace is a famous place in Maiduguri.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Borno’s Ancient Kingdoms',
        content: (
          <ReactMarkdown>
            {`
# Borno’s Ancient Kingdoms

**Objective:** Learn about the Kanem-Borno Empire and its importance.

The Kanem-Borno Empire was one of Africa’s oldest kingdoms. It was known for trade, learning, and strong leaders.

**Example:**
- The Kanuri people are proud of their history and traditions.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Local Heroes & Leaders',
    lessons: [
      {
        title: 'Famous People from Borno',
        content: (
          <ReactMarkdown>
            {`
# Famous People from Borno

**Objective:** Learn about local heroes and leaders.

Borno has many heroes, like the Shehu of Borno, teachers, doctors, and community leaders who help others.

**Example:**
- The Shehu helps keep peace and tradition in Maiduguri.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Community Helpers',
        content: (
          <ReactMarkdown>
            {`
# Community Helpers

**Objective:** Learn about people who help in Maiduguri.

Nurses, police officers, and market women all help make Maiduguri a better place.

**Example:**
- Market women help feed the city. Nurses care for the sick.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Borno Festivals & Culture',
    lessons: [
      {
        title: 'Local Festivals',
        content: (
          <ReactMarkdown>
            {`
# Local Festivals

**Objective:** Learn about festivals celebrated in Maiduguri and Borno.

People celebrate Eid, Sallah, and local harvest festivals. There are dances, music, and special foods.

**Example:**
- During Eid, families share food and visit friends.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Traditional Music & Dance',
        content: (
          <ReactMarkdown>
            {`
# Traditional Music & Dance

**Objective:** Learn about music and dance in Borno.

Drums, flutes, and songs are part of celebrations. Children learn dances from their elders.

**Example:**
- The Bura and Kanuri people have special dances for festivals.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Local Government & Peace',
    lessons: [
      {
        title: 'How Maiduguri is Governed',
        content: (
          <ReactMarkdown>
            {`
# How Maiduguri is Governed

**Objective:** Learn about local government in Maiduguri.

Maiduguri has a local government chairman, councillors, and traditional leaders. They help make rules and solve problems.

**Example:**
- The local government builds roads and schools.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Peace & Conflict in Borno',
        content: (
          <ReactMarkdown>
            {`
# Peace & Conflict in Borno

**Objective:** Learn about peace and how to solve conflicts.

People in Maiduguri work together to keep peace. Elders help solve arguments. Children are taught to respect others.

**Example:**
- Community meetings help solve problems peacefully.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Local Stories & Proverbs',
    lessons: [
      {
        title: 'A Story from Maiduguri',
        content: (
          <ReactMarkdown>
            {`
# A Story from Maiduguri

**Objective:** Read a local story.

Amina helped her mother at the market. She learned to count money and greet customers. Her mother was proud of her.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'A Local Proverb',
        content: (
          <ReactMarkdown>
            {`
# A Local Proverb

**Objective:** Learn a proverb from Borno.

"A single broom cannot sweep the floor."

**Meaning:** We are stronger when we work together.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Local Government & Participation',
    lessons: [
      {
        title: 'How Local Government Works',
        content: (
          <ReactMarkdown>
            {`
# How Local Government Works

**Objective:** Learn about local government in Maiduguri and Borno.

Local government is the closest government to the people. It builds roads, schools, and markets. The chairman, councillors, and traditional leaders work together.

**Practice:**
- Who is the chairman of your local government?
- What does local government do in your area?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'How to Participate',
        content: (
          <ReactMarkdown>
            {`
# How to Participate

**Objective:** Learn how you can take part in your community.

You can join school clubs, help clean your street, and attend community meetings. Children can share ideas and help solve problems.

**Practice:**
- Name one way you can help your community.
- Why is participation important?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Rights and Responsibilities',
    lessons: [
      {
        title: 'Children’s Rights',
        content: (
          <ReactMarkdown>
            {`
# Children’s Rights

**Objective:** Learn about the rights of children in Nigeria.

Children have the right to education, health, and protection from harm. The government and families must protect these rights.

**Practice:**
- What is one right you have as a child?
- Why is education a right?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Being Responsible',
        content: (
          <ReactMarkdown>
            {`
# Being Responsible

**Objective:** Learn about your responsibilities at home and school.

Children must respect elders, do their homework, and help at home. Being responsible makes the community better.

**Practice:**
- Name one responsibility you have at home.
- How can you be responsible at school?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Local Economy & Trade',
    lessons: [
      {
        title: 'Markets in Maiduguri',
        content: (
          <ReactMarkdown>
            {`
# Markets in Maiduguri

**Objective:** Learn about local markets and trade.

Monday Market is the biggest market in Maiduguri. People buy and sell food, clothes, and animals. Trade helps the community grow.

**Practice:**
- What do you buy at the market?
- Why are markets important?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Jobs and Occupations',
        content: (
          <ReactMarkdown>
            {`
# Jobs and Occupations

**Objective:** Learn about jobs in Maiduguri and Borno.

People work as teachers, farmers, traders, and drivers. Each job is important for the community.

**Practice:**
- What job do you want when you grow up?
- Name two jobs in your family.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Social Values',
    lessons: [
      {
        title: 'Honesty and Trust',
        content: (
          <ReactMarkdown>
            {`
# Honesty and Trust

**Objective:** Learn why honesty and trust are important.

Honest people tell the truth and keep promises. Trust makes families and communities strong.

**Practice:**
- Why is honesty important?
- How can you build trust with friends?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Helping Others',
        content: (
          <ReactMarkdown>
            {`
# Helping Others

**Objective:** Learn about helping and sharing in the community.

People help by sharing food, caring for the sick, and teaching children. Helping others brings happiness.

**Practice:**
- Name one way you can help someone today.
- Why is sharing important?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Family and Kinship',
    lessons: [
      {
        title: 'Family Structure',
        content: (
          <ReactMarkdown>
            {`
# Family Structure

**Objective:** Learn about families in Maiduguri and Borno.

Families can be large or small. Extended families include grandparents, uncles, and aunts. Families support each other.

**Practice:**
- Who is in your family?
- Why is family important?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Kinship and Respect',
        content: (
          <ReactMarkdown>
            {`
# Kinship and Respect

**Objective:** Learn about kinship and respect for elders.

Kinship means being related by blood or marriage. Respecting elders is a strong value in Borno.

**Practice:**
- How do you show respect to elders?
- Why is kinship important?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Local Geography',
    lessons: [
      {
        title: 'Landforms in Borno',
        content: (
          <ReactMarkdown>
            {`
# Landforms in Borno

**Objective:** Learn about the land and water in Borno State.

Borno has Lake Chad, rivers, and flat plains. The land is good for farming and raising animals.

**Practice:**
- Name one landform in Borno.
- Why is Lake Chad important?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Weather and Seasons',
        content: (
          <ReactMarkdown>
            {`
# Weather and Seasons

**Objective:** Learn about the weather in Maiduguri.

There is a dry season (Harmattan) and a rainy season. Farmers plant crops at the start of the rainy season.

**Practice:**
- When does the rainy season start?
- What do farmers do during the dry season?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Migration and Settlement',
    lessons: [
      {
        title: 'Why People Move',
        content: (
          <ReactMarkdown>
            {`
# Why People Move

**Objective:** Learn why people move from one place to another.

People move for work, education, or safety. Some move from villages to Maiduguri for school or jobs.

**Practice:**
- Why might a family move to Maiduguri?
- What is migration?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Settling in a New Place',
        content: (
          <ReactMarkdown>
            {`
# Settling in a New Place

**Objective:** Learn about settling in a new community.

Newcomers make friends, find work, and join community activities. Communities welcome new people.

**Practice:**
- How can you welcome a new student?
- Why is it good to help newcomers?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Social Problems & Solutions',
    lessons: [
      {
        title: 'Social Problems in Maiduguri',
        content: (
          <ReactMarkdown>
            {`
# Social Problems in Maiduguri

**Objective:** Learn about problems and how to solve them.

Problems include waste, poor roads, and lack of water. People work together to find solutions.

**Practice:**
- Name one problem in your area.
- How can you help solve it?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Peacebuilding',
        content: (
          <ReactMarkdown>
            {`
# Peacebuilding

**Objective:** Learn how to build peace in your community.

Peacebuilding means solving arguments, respecting others, and working together. Elders and leaders help keep peace.

**Practice:**
- How can you help build peace?
- Why is peace important?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Local Crafts & Occupations',
    lessons: [
      {
        title: 'Traditional Crafts',
        content: (
          <ReactMarkdown>
            {`
# Traditional Crafts

**Objective:** Learn about crafts in Maiduguri and Borno.

People make mats, pots, and baskets. Crafts are sold in the market and used at home.

**Practice:**
- Name one craft made in Maiduguri.
- Why are crafts important?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Modern Occupations',
        content: (
          <ReactMarkdown>
            {`
# Modern Occupations

**Objective:** Learn about new jobs in Maiduguri.

People work as teachers, doctors, engineers, and computer experts. New jobs help the community grow.

**Practice:**
- What new job do you know in Maiduguri?
- Why are new jobs important?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    name: 'Fun Social Studies Facts',
    lessons: [
      {
        title: 'Amazing Facts',
        content: (
          <ReactMarkdown>
            {`
# Amazing Facts

**Objective:** Discover fun and surprising facts about Maiduguri, Borno, and Nigeria.

- Maiduguri is over 100 years old.
- Lake Chad is one of Africa’s largest lakes.
- Nigeria has over 500 languages!
- The Shehu’s Palace is a famous landmark.

**Practice:**
- Which fact surprised you most?
- Share a fun fact with your class.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Social Studies Riddles',
        content: (
          <ReactMarkdown>
            {`
# Social Studies Riddles

**Objective:** Solve fun riddles about your community and country.

Riddle: I am a place where people buy and sell. What am I? (Market)

Riddle: I am a leader who helps keep peace. Who am I? (Shehu)

**Practice:**
- Can you make your own social studies riddle?
- Try to stump your friends with a question!
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
);

export { modules };

const moduleList = modules.map((m) => ({ emoji: '🌍', name: m.name }));

export default function SocialStudiesSubject() {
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
              <span className="text-xs font-bold text-white">🌍</span>
            </div>
          </div>
          <div className="text-center">
            <h2 className="text-2xl font-black text-gray-900 mb-1">Social Studies</h2>
            <p className="text-sm text-gray-500 font-medium">Understand our world and community</p>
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
          🌍 Social Studies helps us understand our world! 🌍
        </div>
      </aside>
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col p-6 lg:p-8">
        {/* Back to Subjects Button */}
        {/* Welcome Section */}
        <div className="w-full mb-8">
          <div className="bg-gradient-to-r from-green-500 via-emerald-600 to-teal-600 text-white p-8 rounded-3xl shadow-2xl shadow-green-500/25 flex flex-col gap-3">
            <h1 className="text-4xl font-black mb-2 flex items-center gap-3">
              <span className="text-5xl">🌍</span>
              Welcome to Social Studies!
            </h1>
            <p className="text-xl font-semibold text-green-100">Learn about your community, Nigeria, and the world. Discover how you can make a difference in Maiduguri and beyond!</p>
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
            Social Studies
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