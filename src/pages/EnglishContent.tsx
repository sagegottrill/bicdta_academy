import React from 'react';
import { useNavigate } from 'react-router-dom';

const EnglishContent: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div>
      <button onClick={() => navigate('/')} style={{ margin: 16, padding: 10, fontSize: 18 }}>
        ← Back to Subjects
      </button>
  <div className="max-w-3xl mx-auto p-6 space-y-6 text-lg">
    <h1 className="text-3xl font-bold mb-4">Unified English Learning Content (Ages ~12, Maiduguri, Borno State)</h1>
    <section>
      <h2 className="text-2xl font-semibold mb-2">Introduction</h2>
      <p>Welcome! This English Studies course is for pupils around 12 years old in Maiduguri, Borno State. You will learn to listen, speak, read, write, and use English in real life. The lessons use examples from your community and daily life.</p>
    </section>
    <section>
      <h2 className="text-xl font-semibold mt-4 mb-2">1. Listening and Speaking</h2>
      <ul className="list-disc ml-6 space-y-1">
        <li><b>Greetings and Politeness:</b> “Good morning, sir.” / “Good afternoon, ma.” “Please may I come in?” / “Thank you.” / “You’re welcome.”</li>
        <li><b>Classroom Instructions:</b> “Stand up.” “Sit down.” “Open your book.” “Who is your teacher?” “What is your name?”</li>
        <li><b>Describing Things:</b> “The goat is big.” “My dress is blue.” “That is a round plate.”</li>
        <li><b>Telling Stories and Events:</b> “Yesterday, I went to the market with my mother.” “We saw many cows near Lake Chad.”</li>
      </ul>
    </section>
    <section>
      <h2 className="text-xl font-semibold mt-4 mb-2">2. Reading and Vocabulary</h2>
      <ul className="list-disc ml-6 space-y-1">
        <li><b>Sight Words and Thematic Words:</b> Colors: red, blue, green, yellow. Animals: goat, cow, camel, fish. People: teacher, father, nurse, friend. Objects: book, table, bucket, phone. Local places: Maiduguri, Monday Market, Lake Chad.</li>
        <li><b>Reading Sentences:</b> “Aisha goes to school every day.” “The sun is hot in Maiduguri.” “He has a big bicycle.”</li>
        <li><b>Short Comprehension Practice:</b> “Fatima and Musa went to the market. They bought rice and onions. Their mother was happy.”<br/>Questions: Who went to the market? What did they buy? How did their mother feel?</li>
      </ul>
    </section>
    <section>
      <h2 className="text-xl font-semibold mt-4 mb-2">3. Grammar and Usage</h2>
      <ul className="list-disc ml-6 space-y-1">
        <li><b>Nouns & Pronouns:</b> girl, chair, Borno, goat. Pronouns: I, you, he, she, it, we, they. Example: “Amina is my sister. She is kind.”</li>
        <li><b>Verbs and Tenses:</b> Present: walk, go, eat, read. Past: walked, went, ate, read. Future: will walk, will go. Example: “I will go to school tomorrow.”</li>
        <li><b>Articles:</b> Use “a” before consonants: a dog, a book. Use “an” before vowels: an egg, an orange.</li>
        <li><b>Adjectives:</b> Describing size, color, feeling: big, small, red, happy. Example: “The red car is fast.”</li>
        <li><b>Prepositions:</b> in, on, under, beside, behind. “The cat is under the table.”</li>
        <li><b>Conjunctions:</b> and, but, because, so. “I like rice and beans.” “He was tired, so he slept.”</li>
      </ul>
    </section>
    <section>
      <h2 className="text-xl font-semibold mt-4 mb-2">4. Writing and Composition</h2>
      <ul className="list-disc ml-6 space-y-1">
        <li><b>Writing Names and Sentences:</b> “My name is Umar.” “I live in Maiduguri.” “We have two goats and a dog.”</li>
        <li><b>Simple Paragraph Writing:</b> <i>My School:</i> “I attend Shehu Primary School. It is big and clean. We have six classrooms. My teacher is kind. I love my school.”</li>
        <li><b>Descriptive Writing:</b> <i>Describe your mother:</i> “My mother’s name is Amina. She is tall and beautiful. She cooks delicious food. I love her.”</li>
        <li><b>Informal Letter Writing:</b><br/>
          <pre className="bg-gray-100 p-2 rounded text-base">No. 4 Gwange Street,
Maiduguri.
18th July, 2025.

Dear Aisha,
How are you? I hope you are fine. I miss you. Please greet your parents.
Your friend,
Musa</pre>
        </li>
        <li><b>Correcting Sentences:</b> Incorrect: “She go to school.” → Correct: “She goes to school.” Incorrect: “We was playing.” → Correct: “We were playing.”</li>
      </ul>
    </section>
    <section>
      <h2 className="text-xl font-semibold mt-4 mb-2">LMS-Friendly Notes</h2>
      <ul className="list-disc ml-6 space-y-1">
        <li>Each topic can be a separate module.</li>
        <li>Videos, pictures, and quizzes should reflect Maiduguri context (e.g., goats, sandals, dust roads, NEPA light, mangoes).</li>
        <li>Add local voiceovers for reading fluency.</li>
        <li>Role-play greetings and letters.</li>
      </ul>
    </section>
      </div>
  </div>
);
};

export default EnglishContent; 