import React, { useState } from "react";
import ReactMarkdown from 'react-markdown';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronRight, UserCircle, CheckCircle, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '@/contexts/AppContext';

// Assessment questions for each module
const moduleAssessments = {
  vocab: [
    {
      id: 'v1',
      question: 'What is the largest market in Maiduguri?',
      options: ['Tuesday Market', 'Monday Market', 'Wednesday Market', 'Thursday Market'],
      correctAnswer: 'Monday Market'
    },
    {
      id: 'v2',
      question: 'Which food is made from maize or rice and eaten with soup?',
      options: ['Masa', 'Tuwo', 'Kilishi', 'Fura'],
      correctAnswer: 'Tuwo'
    },
    {
      id: 'v3',
      question: 'What is the traditional greeting in Kanuri?',
      options: ['Sannu', 'Kachalla', 'Barka', 'Hello'],
      correctAnswer: 'Kachalla'
    },
    {
      id: 'v4',
      question: 'Which place is the home of the traditional ruler of Borno?',
      options: ['University of Maiduguri', 'Shehu\'s Palace', 'Lake Alau', 'Custom Area'],
      correctAnswer: 'Shehu\'s Palace'
    },
    {
      id: 'v5',
      question: 'What is a popular drink made from millet balls and fresh milk?',
      options: ['Miyan Kuka', 'Fura da Nono', 'Kilishi', 'Masa'],
      correctAnswer: 'Fura da Nono'
    }
  ],
  grammar: [
    {
      id: 'g1',
      question: 'Which word is a noun in this sentence: "The goat eats grass"?',
      options: ['The', 'Goat', 'Eats', 'Grass'],
      correctAnswer: 'Goat'
    },
    {
      id: 'g2',
      question: 'What is the plural of "child"?',
      options: ['Childs', 'Children', 'Childes', 'Childer'],
      correctAnswer: 'Children'
    },
    {
      id: 'g3',
      question: 'Which word is a verb in this sentence: "I run to school"?',
      options: ['I', 'Run', 'To', 'School'],
      correctAnswer: 'Run'
    },
    {
      id: 'g4',
      question: 'Which word is an adjective in this sentence: "The big market"?',
      options: ['The', 'Big', 'Market', 'All of them'],
      correctAnswer: 'Big'
    },
    {
      id: 'g5',
      question: 'What is the opposite of "big"?',
      options: ['Tall', 'Small', 'Wide', 'Long'],
      correctAnswer: 'Small'
    }
  ],
  reading: [
    {
      id: 'r1',
      question: 'What is the main idea of a story about Eid celebrations?',
      options: ['People eat food', 'Families visit each other and share food', 'Children play games', 'People sleep late'],
      correctAnswer: 'Families visit each other and share food'
    },
    {
      id: 'r2',
      question: 'What is the purpose of a market story?',
      options: ['To teach about buying and selling', 'To scare children', 'To make people laugh', 'To teach about animals'],
      correctAnswer: 'To teach about buying and selling'
    },
    {
      id: 'r3',
      question: 'What is the moral of a story about sharing?',
      options: ['Sharing makes you poor', 'Sharing makes you rich', 'Sharing makes everyone happy', 'Sharing is difficult'],
      correctAnswer: 'Sharing makes everyone happy'
    },
    {
      id: 'r4',
      question: 'What is the setting of a story about Lake Alau?',
      options: ['A school', 'A market', 'A lake', 'A palace'],
      correctAnswer: 'A lake'
    },
    {
      id: 'r5',
      question: 'What is the conflict in a story about a lost goat?',
      options: ['The goat is hungry', 'The goat is lost and needs to be found', 'The goat is sick', 'The goat is angry'],
      correctAnswer: 'The goat is lost and needs to be found'
    }
  ],
  writing: [
    {
      id: 'w1',
      question: 'What is the first step in writing a story?',
      options: ['Start writing immediately', 'Think about the characters and setting', 'Write the ending first', 'Draw pictures'],
      correctAnswer: 'Think about the characters and setting'
    },
    {
      id: 'w2',
      question: 'What makes a good sentence?',
      options: ['It has many words', 'It has a subject and verb', 'It is very long', 'It has big words'],
      correctAnswer: 'It has a subject and verb'
    },
    {
      id: 'w3',
      question: 'What is a paragraph?',
      options: ['A single sentence', 'A group of sentences about one idea', 'A whole story', 'A list of words'],
      correctAnswer: 'A group of sentences about one idea'
    },
    {
      id: 'w4',
      question: 'What is the purpose of a greeting in a letter?',
      options: ['To say goodbye', 'To say hello and show respect', 'To ask questions', 'To give orders'],
      correctAnswer: 'To say hello and show respect'
    },
    {
      id: 'w5',
      question: 'What should you do after writing a story?',
      options: ['Throw it away', 'Read it again to check for mistakes', 'Give it to someone else immediately', 'Forget about it'],
      correctAnswer: 'Read it again to check for mistakes'
    }
  ],
  conversation: [
    {
      id: 'c1',
      question: 'What is the best way to start a conversation?',
      options: ['Start talking immediately', 'Greet the person politely', 'Ask many questions', 'Tell a joke'],
      correctAnswer: 'Greet the person politely'
    },
    {
      id: 'c2',
      question: 'What should you do when someone is speaking?',
      options: ['Interrupt them', 'Listen carefully', 'Look away', 'Talk to someone else'],
      correctAnswer: 'Listen carefully'
    },
    {
      id: 'c3',
      question: 'What is the purpose of asking questions?',
      options: ['To confuse people', 'To learn more information', 'To make people angry', 'To waste time'],
      correctAnswer: 'To learn more information'
    },
    {
      id: 'c4',
      question: 'What is a good way to show you understand?',
      options: ['Nodding your head', 'Looking away', 'Interrupting', 'Changing the subject'],
      correctAnswer: 'Nodding your head'
    },
    {
      id: 'c5',
      question: 'What should you do if you don\'t understand something?',
      options: ['Pretend you understand', 'Ask the person to explain again', 'Walk away', 'Ignore it'],
      correctAnswer: 'Ask the person to explain again'
    }
  ],
  comprehension: [
    {
      id: 'comp1',
      question: 'What is the first step in active listening?',
      options: ['Start talking', 'Pay attention to the speaker', 'Think about what to say next', 'Look at your phone'],
      correctAnswer: 'Pay attention to the speaker'
    },
    {
      id: 'comp2',
      question: 'What should you do when someone is telling a story?',
      options: ['Interrupt with your own story', 'Listen quietly and show interest', 'Tell them to hurry up', 'Walk away'],
      correctAnswer: 'Listen quietly and show interest'
    },
    {
      id: 'comp3',
      question: 'What is the purpose of asking follow-up questions?',
      options: ['To interrupt the speaker', 'To learn more details', 'To change the subject', 'To show off'],
      correctAnswer: 'To learn more details'
    },
    {
      id: 'comp4',
      question: 'What should you do if you miss part of what someone said?',
      options: ['Pretend you heard it', 'Ask them to repeat it', 'Make up what they said', 'Ignore it'],
      correctAnswer: 'Ask them to repeat it'
    },
    {
      id: 'comp5',
      question: 'What is a good way to show you are listening?',
      options: ['Looking at your phone', 'Making eye contact', 'Talking to someone else', 'Walking around'],
      correctAnswer: 'Making eye contact'
    }
  ],
  'advanced-grammar': [
    {
      id: 'ag1',
      question: 'What is the present tense of "walk" in "I walk to Monday Market"?',
      options: ['walk', 'walked', 'will walk', 'walking'],
      correctAnswer: 'walk'
    },
    {
      id: 'ag2',
      question: 'What is the past tense of "go"?',
      options: ['go', 'went', 'gone', 'going'],
      correctAnswer: 'went'
    },
    {
      id: 'ag3',
      question: 'Which article is used before "camel"?',
      options: ['a', 'an', 'the', 'none'],
      correctAnswer: 'a'
    },
    {
      id: 'ag4',
      question: 'Which word is an adverb in "Musa quickly fetched water"?',
      options: ['Musa', 'quickly', 'fetched', 'water'],
      correctAnswer: 'quickly'
    },
    {
      id: 'ag5',
      question: 'What is the future tense of "eat"?',
      options: ['eat', 'ate', 'will eat', 'eating'],
      correctAnswer: 'will eat'
    }
  ],
  'creative-writing': [
    {
      id: 'cw1',
      question: 'What is the first part of a story?',
      options: ['The ending', 'The beginning', 'The middle', 'The title'],
      correctAnswer: 'The beginning'
    },
    {
      id: 'cw2',
      question: 'What should a story have?',
      options: ['Only characters', 'Only setting', 'Characters, setting, and plot', 'Only dialogue'],
      correctAnswer: 'Characters, setting, and plot'
    },
    {
      id: 'cw3',
      question: 'What is dialogue in a story?',
      options: ['The title', 'What characters say', 'The ending', 'The setting'],
      correctAnswer: 'What characters say'
    },
    {
      id: 'cw4',
      question: 'What makes a story interesting?',
      options: ['Long sentences', 'A problem or conflict', 'Many adjectives', 'Short words'],
      correctAnswer: 'A problem or conflict'
    },
    {
      id: 'cw5',
      question: 'What should you do before writing a story?',
      options: ['Start writing immediately', 'Plan your story', 'Draw pictures', 'Ask someone else'],
      correctAnswer: 'Plan your story'
    }
  ],
  'listening-speaking': [
    {
      id: 'ls1',
      question: 'What is the first step in active listening?',
      options: ['Start talking', 'Pay attention to the speaker', 'Think about what to say next', 'Look at your phone'],
      correctAnswer: 'Pay attention to the speaker'
    },
    {
      id: 'ls2',
      question: 'What should you do when someone is telling a story?',
      options: ['Interrupt with your own story', 'Listen quietly and show interest', 'Tell them to hurry up', 'Walk away'],
      correctAnswer: 'Listen quietly and show interest'
    },
    {
      id: 'ls3',
      question: 'What is the purpose of asking follow-up questions?',
      options: ['To interrupt the speaker', 'To learn more details', 'To change the subject', 'To show off'],
      correctAnswer: 'To learn more details'
    },
    {
      id: 'ls4',
      question: 'What should you do if you miss part of what someone said?',
      options: ['Pretend you heard it', 'Ask them to repeat it', 'Make up what they said', 'Ignore it'],
      correctAnswer: 'Ask them to repeat it'
    },
    {
      id: 'ls5',
      question: 'What is a good way to show you are listening?',
      options: ['Looking at your phone', 'Making eye contact', 'Talking to someone else', 'Walking around'],
      correctAnswer: 'Making eye contact'
    }
  ],
  'punctuation-spelling': [
    {
      id: 'ps1',
      question: 'What punctuation mark ends a sentence?',
      options: ['Comma', 'Full stop', 'Question mark', 'Exclamation mark'],
      correctAnswer: 'Full stop'
    },
    {
      id: 'ps2',
      question: 'What punctuation mark is used for questions?',
      options: ['Full stop', 'Comma', 'Question mark', 'Exclamation mark'],
      correctAnswer: 'Question mark'
    },
    {
      id: 'ps3',
      question: 'What punctuation mark shows excitement?',
      options: ['Full stop', 'Comma', 'Question mark', 'Exclamation mark'],
      correctAnswer: 'Exclamation mark'
    },
    {
      id: 'ps4',
      question: 'What punctuation mark separates items in a list?',
      options: ['Full stop', 'Comma', 'Question mark', 'Exclamation mark'],
      correctAnswer: 'Comma'
    },
    {
      id: 'ps5',
      question: 'What letter should start a sentence?',
      options: ['Lowercase letter', 'Uppercase letter', 'Number', 'Symbol'],
      correctAnswer: 'Uppercase letter'
    }
  ],
  'synonyms-antonyms': [
    {
      id: 'sa1',
      question: 'What are synonyms?',
      options: ['Words that mean the same', 'Words that mean the opposite', 'Words that rhyme', 'Words that sound the same'],
      correctAnswer: 'Words that mean the same'
    },
    {
      id: 'sa2',
      question: 'What are antonyms?',
      options: ['Words that mean the same', 'Words that mean the opposite', 'Words that rhyme', 'Words that sound the same'],
      correctAnswer: 'Words that mean the opposite'
    },
    {
      id: 'sa3',
      question: 'Which pair are synonyms?',
      options: ['big/small', 'happy/glad', 'hot/cold', 'up/down'],
      correctAnswer: 'happy/glad'
    },
    {
      id: 'sa4',
      question: 'Which pair are antonyms?',
      options: ['big/large', 'happy/glad', 'hot/cold', 'fast/quick'],
      correctAnswer: 'hot/cold'
    },
    {
      id: 'sa5',
      question: 'What is a synonym for "big"?',
      options: ['small', 'large', 'tiny', 'little'],
      correctAnswer: 'large'
    }
  ],
  'idioms-proverbs': [
    {
      id: 'ip1',
      question: 'What are idioms?',
      options: ['Regular sentences', 'Phrases with special meanings', 'Poems', 'Stories'],
      correctAnswer: 'Phrases with special meanings'
    },
    {
      id: 'ip2',
      question: 'What does "It\'s raining cats and dogs" mean?',
      options: ['Animals are falling from the sky', 'It\'s raining heavily', 'Cats and dogs are fighting', 'The weather is nice'],
      correctAnswer: 'It\'s raining heavily'
    },
    {
      id: 'ip3',
      question: 'What are proverbs?',
      options: ['Long stories', 'Short, wise sayings', 'Poems', 'Songs'],
      correctAnswer: 'Short, wise sayings'
    },
    {
      id: 'ip4',
      question: 'What does "Honesty is the best policy" mean?',
      options: ['Being honest is expensive', 'Being honest is the right thing to do', 'Being honest is difficult', 'Being honest is optional'],
      correctAnswer: 'Being honest is the right thing to do'
    },
    {
      id: 'ip5',
      question: 'What does "Break a leg" mean?',
      options: ['Get hurt', 'Good luck', 'Go to sleep', 'Run fast'],
      correctAnswer: 'Good luck'
    }
  ],
  poetry: [
    {
      id: 'p1',
      question: 'What is poetry?',
      options: ['A long story', 'A type of writing with rhythm and sometimes rhyme', 'A news article', 'A letter'],
      correctAnswer: 'A type of writing with rhythm and sometimes sometimes rhyme'
    },
    {
      id: 'p2',
      question: 'What makes a poem special?',
      options: ['It has many words', 'It has rhythm and sometimes rhyme', 'It is always long', 'It has pictures'],
      correctAnswer: 'It has rhythm and sometimes rhyme'
    },
    {
      id: 'p3',
      question: 'What is rhyme in poetry?',
      options: ['Words that sound the same at the end', 'Words that mean the same', 'Words that are long', 'Words that are short'],
      correctAnswer: 'Words that sound the same at the end'
    },
    {
      id: 'p4',
      question: 'What is rhythm in poetry?',
      options: ['A beat or pattern', 'The meaning', 'The length', 'The color'],
      correctAnswer: 'A beat or pattern'
    },
    {
      id: 'p5',
      question: 'What can you write a poem about?',
      options: ['Only animals', 'Only people', 'Anything you want', 'Only nature'],
      correctAnswer: 'Anything you want'
    }
  ],
  'story-sequencing': [
    {
      id: 'ss1',
      question: 'What is story sequencing?',
      options: ['Writing a story', 'Putting events in the correct order', 'Drawing pictures', 'Reading a story'],
      correctAnswer: 'Putting events in the correct order'
    },
    {
      id: 'ss2',
      question: 'What comes first in a story?',
      options: ['The ending', 'The middle', 'The beginning', 'The title'],
      correctAnswer: 'The beginning'
    },
    {
      id: 'ss3',
      question: 'What comes last in a story?',
      options: ['The beginning', 'The middle', 'The ending', 'The title'],
      correctAnswer: 'The ending'
    },
    {
      id: 'ss4',
      question: 'What is the middle of a story?',
      options: ['The title', 'The events that happen', 'The ending', 'The author'],
      correctAnswer: 'The events that happen'
    },
    {
      id: 'ss5',
      question: 'Why is order important in a story?',
      options: ['To make it longer', 'To make it make sense', 'To make it shorter', 'To make it funny'],
      correctAnswer: 'To make it make sense'
    }
  ],
  'dialogue-practice': [
    {
      id: 'dp1',
      question: 'What is dialogue?',
      options: ['A story', 'What characters say to each other', 'A poem', 'A description'],
      correctAnswer: 'What characters say to each other'
    },
    {
      id: 'dp2',
      question: 'What punctuation shows dialogue?',
      options: ['Full stops', 'Commas', 'Quotation marks', 'Question marks'],
      correctAnswer: 'Quotation marks'
    },
    {
      id: 'dp3',
      question: 'What is a greeting?',
      options: ['A way to say goodbye', 'A way to say hello', 'A way to ask a question', 'A way to give an order'],
      correctAnswer: 'A way to say hello'
    },
    {
      id: 'dp4',
      question: 'What should you do when someone greets you?',
      options: ['Ignore them', 'Greet them back', 'Walk away', 'Look down'],
      correctAnswer: 'Greet them back'
    },
    {
      id: 'dp5',
      question: 'What is a polite way to ask a question?',
      options: ['Shout the question', 'Say "please"', 'Don\'t ask', 'Ask someone else'],
      correctAnswer: 'Say "please"'
    }
  ],
  'reading-inference': [
    {
      id: 'ri1',
      question: 'What is inference?',
      options: ['Reading words', 'Guessing meaning from clues', 'Writing words', 'Speaking words'],
      correctAnswer: 'Guessing meaning from clues'
    },
    {
      id: 'ri2',
      question: 'What are clues in a story?',
      options: ['Only the title', 'Information that helps you understand', 'Only the ending', 'Only the pictures'],
      correctAnswer: 'Information that helps you understand'
    },
    {
      id: 'ri3',
      question: 'What can you infer if someone is shivering?',
      options: ['They are hot', 'They are cold', 'They are happy', 'They are angry'],
      correctAnswer: 'They are cold'
    },
    {
      id: 'ri4',
      question: 'What can you infer if someone is smiling?',
      options: ['They are sad', 'They are happy', 'They are angry', 'They are tired'],
      correctAnswer: 'They are happy'
    },
    {
      id: 'ri5',
      question: 'What is evidence in a story?',
      options: ['Your opinion', 'Facts that support your answer', 'Your feelings', 'Your guess'],
      correctAnswer: 'Facts that support your answer'
    }
  ],
  summarizing: [
    {
      id: 'sum1',
      question: 'What is a summary?',
      options: ['A long story', 'A short statement of the main idea', 'A poem', 'A dialogue'],
      correctAnswer: 'A short statement of the main idea'
    },
    {
      id: 'sum2',
      question: 'What should a summary include?',
      options: ['Every detail', 'Only the main points', 'Only the title', 'Only the ending'],
      correctAnswer: 'Only the main points'
    },
    {
      id: 'sum3',
      question: 'What is the main idea?',
      options: ['The title', 'The most important point', 'The ending', 'The author'],
      correctAnswer: 'The most important point'
    },
    {
      id: 'sum4',
      question: 'How long should a summary be?',
      options: ['Longer than the original', 'The same length as the original', 'Shorter than the original', 'As long as possible'],
      correctAnswer: 'Shorter than the original'
    },
    {
      id: 'sum5',
      question: 'What should you do first when summarizing?',
      options: ['Start writing immediately', 'Find the main idea', 'Count the words', 'Draw pictures'],
      correctAnswer: 'Find the main idea'
    }
  ],
  'persuasive-writing': [
    {
      id: 'pw1',
      question: 'What is persuasive writing?',
      options: ['A story', 'Writing that tries to convince someone', 'A poem', 'A letter'],
      correctAnswer: 'Writing that tries to convince someone'
    },
    {
      id: 'pw2',
      question: 'What should you include in persuasive writing?',
      options: ['Only your opinion', 'Your opinion and reasons', 'Only facts', 'Only questions'],
      correctAnswer: 'Your opinion and reasons'
    },
    {
      id: 'pw3',
      question: 'What words show your opinion?',
      options: ['I think', 'The facts are', 'The answer is', 'The question is'],
      correctAnswer: 'I think'
    },
    {
      id: 'pw4',
      question: 'What should you give to support your opinion?',
      options: ['More opinions', 'Reasons and examples', 'Questions', 'Pictures'],
      correctAnswer: 'Reasons and examples'
    },
    {
      id: 'pw5',
      question: 'What is the purpose of persuasive writing?',
      options: ['To tell a story', 'To convince someone', 'To ask questions', 'To give information'],
      correctAnswer: 'To convince someone'
    }
  ],
  'descriptive-writing': [
    {
      id: 'dw1',
      question: 'What is descriptive writing?',
      options: ['A story', 'Writing that describes something in detail', 'A poem', 'A letter'],
      correctAnswer: 'Writing that describes something in detail'
    },
    {
      id: 'dw2',
      question: 'What words help you describe?',
      options: ['Only nouns', 'Adjectives', 'Only verbs', 'Only pronouns'],
      correctAnswer: 'Adjectives'
    },
    {
      id: 'dw3',
      question: 'What should you describe?',
      options: ['Only what you see', 'What you see, hear, smell, taste, and feel', 'Only what you hear', 'Only what you smell'],
      correctAnswer: 'What you see, hear, smell, taste, and feel'
    },
    {
      id: 'dw4',
      question: 'What makes good descriptive writing?',
      options: ['Long sentences', 'Specific details', 'Short words', 'Many questions'],
      correctAnswer: 'Specific details'
    },
    {
      id: 'dw5',
      question: 'What should you describe first?',
      options: ['The ending', 'The most important thing', 'The title', 'The author'],
      correctAnswer: 'The most important thing'
    }
  ],
  'debate-skills': [
    {
      id: 'ds1',
      question: 'What is a debate?',
      options: ['A story', 'A discussion with different opinions', 'A poem', 'A letter'],
      correctAnswer: 'A discussion with different opinions'
    },
    {
      id: 'ds2',
      question: 'What should you do in a debate?',
      options: ['Only talk', 'Listen and speak respectfully', 'Only listen', 'Only argue'],
      correctAnswer: 'Listen and speak respectfully'
    },
    {
      id: 'ds3',
      question: 'What should you give to support your opinion?',
      options: ['More opinions', 'Reasons and examples', 'Questions', 'Pictures'],
      correctAnswer: 'Reasons and examples'
    },
    {
      id: 'ds4',
      question: 'What should you do when someone disagrees with you?',
      options: ['Get angry', 'Listen to their reasons', 'Walk away', 'Ignore them'],
      correctAnswer: 'Listen to their reasons'
    },
    {
      id: 'ds5',
      question: 'What is the purpose of a debate?',
      options: ['To fight', 'To learn from different viewpoints', 'To win', 'To argue'],
      correctAnswer: 'To learn from different viewpoints'
    }
  ],
  'advanced-reading': [
    {
      id: 'ar1',
      question: 'What should you do when reading a longer passage?',
      options: ['Read it all at once', 'Read it slowly and carefully', 'Skip parts', 'Only read the title'],
      correctAnswer: 'Read it slowly and carefully'
    },
    {
      id: 'ar2',
      question: 'What should you do if you don\'t understand a word?',
      options: ['Skip it', 'Look for clues in the sentence', 'Stop reading', 'Ask someone else'],
      correctAnswer: 'Look for clues in the sentence'
    },
    {
      id: 'ar3',
      question: 'What is inference in reading?',
      options: ['Reading words', 'Guessing meaning from clues', 'Writing words', 'Speaking words'],
      correctAnswer: 'Guessing meaning from clues'
    },
    {
      id: 'ar4',
      question: 'What should you do after reading a passage?',
      options: ['Forget about it', 'Think about what you read', 'Start another book', 'Close the book'],
      correctAnswer: 'Think about what you read'
    },
    {
      id: 'ar5',
      question: 'What helps you understand a story better?',
      options: ['Reading fast', 'Reading slowly and thinking', 'Reading only the title', 'Reading only the ending'],
      correctAnswer: 'Reading slowly and thinking'
    }
  ],
  'creative-writing-2': [
    {
      id: 'cw2_1',
      question: 'What is a play?',
      options: ['A story', 'A type of writing with dialogue', 'A poem', 'A letter'],
      correctAnswer: 'A type of writing with dialogue'
    },
    {
      id: 'cw2_2',
      question: 'What is dialogue in a play?',
      options: ['The title', 'What characters say', 'The setting', 'The ending'],
      correctAnswer: 'What characters say'
    },
    {
      id: 'cw2_3',
      question: 'What should a play have?',
      options: ['Only dialogue', 'Characters, setting, and dialogue', 'Only setting', 'Only characters'],
      correctAnswer: 'Characters, setting, and dialogue'
    },
    {
      id: 'cw2_4',
      question: 'What makes a play interesting?',
      options: ['Long speeches', 'Good dialogue and action', 'Many characters', 'Short sentences'],
      correctAnswer: 'Good dialogue and action'
    },
    {
      id: 'cw2_5',
      question: 'What should you do before writing a play?',
      options: ['Start writing immediately', 'Plan your characters and story', 'Draw pictures', 'Ask someone else'],
      correctAnswer: 'Plan your characters and story'
    }
  ],
  'local-culture': [
    {
      id: 'lc1',
      question: 'What is a local story?',
      options: ['A story from another country', 'A story from your community', 'A made-up story', 'A news story'],
      correctAnswer: 'A story from your community'
    },
    {
      id: 'lc2',
      question: 'What can you learn from local stories?',
      options: ['Nothing', 'About your culture and values', 'Only about other places', 'Only about animals'],
      correctAnswer: 'About your culture and values'
    },
    {
      id: 'lc3',
      question: 'What is a proverb?',
      options: ['A long story', 'A short, wise saying', 'A poem', 'A song'],
      correctAnswer: 'A short, wise saying'
    },
    {
      id: 'lc4',
      question: 'What do proverbs teach?',
      options: ['Nothing', 'Important life lessons', 'Only about animals', 'Only about food'],
      correctAnswer: 'Important life lessons'
    },
    {
      id: 'lc5',
      question: 'Why are local stories important?',
      options: ['They are long', 'They teach about your culture', 'They are short', 'They are funny'],
      correctAnswer: 'They teach about your culture'
    }
  ],
  'debate-skills-2': [
    {
      id: 'ds2_1',
      question: 'What is a debate topic?',
      options: ['A story', 'A subject to discuss', 'A poem', 'A letter'],
      correctAnswer: 'A subject to discuss'
    },
    {
      id: 'ds2_2',
      question: 'What should you do in a debate?',
      options: ['Only talk', 'Listen and speak respectfully', 'Only listen', 'Only argue'],
      correctAnswer: 'Listen and speak respectfully'
    },
    {
      id: 'ds2_3',
      question: 'What should you give to support your opinion?',
      options: ['More opinions', 'Reasons and examples', 'Questions', 'Pictures'],
      correctAnswer: 'Reasons and examples'
    },
    {
      id: 'ds2_4',
      question: 'What should you do when someone disagrees with you?',
      options: ['Get angry', 'Listen to their reasons', 'Walk away', 'Ignore them'],
      correctAnswer: 'Listen to their reasons'
    },
    {
      id: 'ds2_5',
      question: 'What is the purpose of a debate?',
      options: ['To fight', 'To learn from different viewpoints', 'To win', 'To argue'],
      correctAnswer: 'To learn from different viewpoints'
    }
  ],
  'creative-writing-3': [
    {
      id: 'cw3_1',
      question: 'What is a fable?',
      options: ['A long story', 'A short story with a lesson', 'A poem', 'A letter'],
      correctAnswer: 'A short story with a lesson'
    },
    {
      id: 'cw3_2',
      question: 'What does a fable teach?',
      options: ['Nothing', 'A moral or lesson', 'Only about animals', 'Only about people'],
      correctAnswer: 'A moral or lesson'
    },
    {
      id: 'cw3_3',
      question: 'What is a news report?',
      options: ['A story', 'A report about real events', 'A poem', 'A letter'],
      correctAnswer: 'A report about real events'
    },
    {
      id: 'cw3_4',
      question: 'What should a news report answer?',
      options: ['Only who', 'Who, what, when, where, why', 'Only what', 'Only when'],
      correctAnswer: 'Who, what, when, where, why'
    },
    {
      id: 'cw3_5',
      question: 'What makes a good news report?',
      options: ['Made-up facts', 'True facts and clear writing', 'Long sentences', 'Many opinions'],
      correctAnswer: 'True facts and clear writing'
    }
  ],
  'local-culture-2': [
    {
      id: 'lc2_1',
      question: 'What can you learn from local stories?',
      options: ['Nothing', 'About your culture and values', 'Only about other places', 'Only about animals'],
      correctAnswer: 'About your culture and values'
    },
    {
      id: 'lc2_2',
      question: 'What is a proverb?',
      options: ['A long story', 'A short, wise saying', 'A poem', 'A song'],
      correctAnswer: 'A short, wise saying'
    },
    {
      id: 'lc2_3',
      question: 'What do proverbs teach?',
      options: ['Nothing', 'Important life lessons', 'Only about animals', 'Only about food'],
      correctAnswer: 'Important life lessons'
    },
    {
      id: 'lc2_4',
      question: 'Why are local stories important?',
      options: ['They are long', 'They teach about your culture', 'They are short', 'They are funny'],
      correctAnswer: 'They teach about your culture'
    },
    {
      id: 'lc2_5',
      question: 'What can you learn from proverbs?',
      options: ['Nothing', 'Wisdom and life lessons', 'Only about animals', 'Only about food'],
      correctAnswer: 'Wisdom and life lessons'
    }
  ]
};

const modules = [
  // Vocabulary Basics (already present)
  {
    id: 'vocab',
    name: 'Vocabulary Basics',
    lessons: [
      {
        id: 'local-places',
        title: 'Important Places in Maiduguri',
        objective: 'Learn vocabulary for key places in Maiduguri and Borno, and how to use them in sentences.',
        content: (
          <ReactMarkdown>
            {`
# Important Places in Maiduguri

Maiduguri is a big city with many important places. Knowing their names helps you talk about your community.

## Examples:
- **Monday Market**: The largest market in Maiduguri. People buy and sell food, clothes, and more.
- **Shehu's Palace**: The home of the traditional ruler of Borno.
- **University of Maiduguri**: A famous school for older students.
- **Lake Alau**: A large lake where people fish and relax.
- **Custom Area**: A busy part of the city with many shops.

**Example Sentences:**
- My mother buys tomatoes at Monday Market.
- We visited Shehu's Palace during Eid.
- My uncle works at the University of Maiduguri.
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'local-foods',
        title: 'Local Foods and Meals',
        objective: 'Learn vocabulary for local foods and how to describe meals in English.',
        content: (
          <ReactMarkdown>
            {`
# Local Foods and Meals

Food is an important part of our culture in Borno. Here are some foods you might eat:

- **Tuwo**: A soft food made from maize or rice, eaten with soup.
- **Masa**: Rice cakes, often eaten for breakfast.
- **Miyan Kuka**: A green soup made from baobab leaves.
- **Kilishi**: Spicy dried meat, like beef jerky.
- **Fura da Nono**: Millet balls with fresh milk, a popular drink.

**Example Sentences:**
- I like eating tuwo with miyan kuka.
- During Sallah, we share masa with our neighbors.
- My favorite snack is kilishi from the market.
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'market-language',
        title: 'Speaking English at the Market',
        objective: 'Learn useful phrases and vocabulary for shopping and bargaining in Maiduguri markets.',
        content: (
          <ReactMarkdown>
            {`
# Speaking English at the Market

When you go to the market, you use English to talk to different people. Here are some useful phrases:

- How much is this?
- Can you reduce the price?
- I want to buy tomatoes and onions.
- Please give me half a kilo of rice.
- Thank you very much!

**Local Example:**
At Monday Market, Amina asked, "How much is the masa?" The seller replied, "It is 200 naira for five pieces."
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'local-heroes',
        title: 'Local Heroes and Role Models',
        objective: 'Learn about important people from Maiduguri/Borno and how to describe them in English.',
        content: (
          <ReactMarkdown>
            {`
# Local Heroes and Role Models

Every community has people we look up to. In Maiduguri, some heroes are:

- **Shehu of Borno**: The traditional leader who helps keep peace.
- **Dr. Amina Abubakar**: A doctor who helps children in Maiduguri.
- **Alhaji Bukar**: A famous teacher who started a school for orphans.

**Example Sentences:**
- The Shehu of Borno is respected by everyone.
- Dr. Amina Abubakar gives free medicine to children.
- Alhaji Bukar teaches many children in our community.
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'festivals',
        title: 'Festivals and Celebrations',
        objective: 'Learn vocabulary for local festivals and how to talk about celebrations in Maiduguri/Borno.',
        content: (
          <ReactMarkdown>
            {`
# Festivals and Celebrations

People in Maiduguri celebrate many festivals:

- **Eid al-Fitr**: The festival after Ramadan. Families visit each other and share food.
- **Eid al-Adha**: The festival of sacrifice. People give meat to the poor.
- **Durbar**: A parade with horses at Shehu's Palace.
- **Weddings**: Colorful parties with music and dancing.

**Example Sentences:**
- During Eid, we visit our relatives and eat special food.
- The Durbar is my favorite festival because of the horses.
            `}
          </ReactMarkdown>
        ),
      },
    ]
  },

  // Grammar Module (rewritten)
  {
    id: 'grammar',
    name: 'Grammar',
    lessons: [
      {
        id: 'nouns',
        title: 'Nouns in Our Community',
        objective: 'Learn about nouns using people, places, and things from Maiduguri/Borno.',
        content: (
          <ReactMarkdown>
            {`
# Nouns in Our Community

A **noun** is a word for a person, place, animal, or thing. Let's use examples from Maiduguri and Borno:

- **Person**: Amina, Shehu, Dr. Amina Abubakar
- **Place**: Monday Market, Lake Alau, Shehu's Palace
- **Animal**: goat, camel, guinea fowl
- **Thing**: tuwo, masa, bicycle

**Example Sentences:**
- Amina bought masa at Monday Market.
- The Shehu lives in a big palace.
- My uncle has a camel.
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'verbs',
        title: 'Verbs in Daily Life',
        objective: 'Learn about verbs using real-life Maiduguri/Borno activities.',
        content: (
          <ReactMarkdown>
            {`
# Verbs in Daily Life

A **verb** is an action word. Here are some verbs you use every day in Maiduguri:

- fetch (water)
- cook (tuwo)
- ride (a bicycle)
- trade (in the market)
- pray (at the mosque)

**Example Sentences:**
- Musa fetches water from the well.
- My mother cooks tuwo for dinner.
- We ride bicycles to school.
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'adjectives',
        title: 'Describing Maiduguri',
        objective: 'Learn about adjectives by describing local people, places, and things.',
        content: (
          <ReactMarkdown>
            {`
# Describing Maiduguri

**Adjectives** tell us more about nouns. Let's describe Maiduguri and Borno:

- busy (market)
- peaceful (village)
- spicy (food)
- colorful (festival)
- kind (teacher)

**Example Sentences:**
- Monday Market is always busy.
- We eat spicy miyan kuka.
- The Durbar festival is colorful.
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'pronouns',
        title: 'Using Pronouns Locally',
        objective: 'Learn about pronouns with local examples.',
        content: (
          <ReactMarkdown>
            {`
# Using Pronouns Locally

**Pronouns** take the place of nouns. Examples:
- I, you, he, she, it, we, they

**Example Sentences:**
- She is my friend from Maiduguri.
- We go to the same school.
- They sell masa at the market.
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'prepositions',
        title: 'Prepositions in Our World',
        objective: 'Learn about prepositions using local places and objects.',
        content: (
          <ReactMarkdown>
            {`
# Prepositions in Our World

**Prepositions** show the position of something. Examples:
- in, on, under, beside, behind, near

**Example Sentences:**
- The mosque is near my house.
- My bag is under the table.
- The goats are behind the fence.
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'conjunctions',
        title: 'Joining Ideas in Maiduguri',
        objective: 'Learn about conjunctions with local context.',
        content: (
          <ReactMarkdown>
            {`
# Joining Ideas in Maiduguri

**Conjunctions** join words or sentences. Examples:
- and, but, because, so

**Example Sentences:**
- I like tuwo and masa.
- We went to the market because we needed onions.
- The festival was fun, but it was hot.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },

  // Reading Module (rewritten)
  {
    id: 'reading',
    name: 'Reading',
    lessons: [
      {
        id: 'local-passages',
        title: 'Reading Local Stories',
        objective: 'Read and understand stories set in Maiduguri/Borno.',
        content: (
          <ReactMarkdown>
            {`
# Reading Local Stories

**Passage:**

Fatima and Musa walked to Monday Market. They saw women selling masa and men selling yams. Fatima bought some tuwo for her family. On their way home, they greeted the Shehu's guards at the palace gate.

**Discussion:**
- What did Fatima buy?
- Where did they go?
- Who did they greet?
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'news-reading',
        title: 'Reading News from Maiduguri',
        objective: 'Practice reading news articles about local events.',
        content: (
          <ReactMarkdown>
            {`
# Reading News from Maiduguri

**News Article:**

Yesterday, students from Shehu Primary School visited Lake Alau. They learned about fishing and water safety. The teachers said the trip was fun and educational.

**Discussion:**
- Where did the students go?
- What did they learn?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  // Writing Module (rewritten)
  {
    id: 'writing',
    name: 'Writing',
    lessons: [
      {
        id: 'write-about-borno',
        title: 'Writing About Borno',
        objective: 'Write a paragraph about your life in Maiduguri/Borno.',
        content: (
          <ReactMarkdown>
            {`
# Writing About Borno

**Prompt:**
Write a paragraph about your favorite place in Maiduguri or Borno. Describe what you see, hear, and do there.

**Example:**
I love going to Monday Market with my mother. The market is busy and colorful. We buy fresh tomatoes, onions, and masa. I always see my friends there.
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'write-local-hero',
        title: 'Writing About a Local Hero',
        objective: 'Write about someone you admire in your community.',
        content: (
          <ReactMarkdown>
            {`
# Writing About a Local Hero

**Prompt:**
Write about a person in Maiduguri or Borno who helps others. Explain what they do and why you admire them.

**Example:**
Dr. Amina Abubakar is a doctor in Maiduguri. She gives free medicine to children. I admire her because she is kind and helpful.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  // Conversation Module (rewritten)
  {
    id: 'conversation',
    name: 'Conversation',
    lessons: [
      {
        id: 'market-conversation',
        title: 'At the Market',
        objective: 'Practice a conversation at Monday Market.',
        content: (
          <ReactMarkdown>
            {`
# At the Market

A: Good morning! How much is the masa?
B: Good morning! It is 200 naira for five pieces.
A: Can you reduce the price?
B: Yes, I can give you for 180 naira.
A: Thank you!
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'school-conversation',
        title: 'At School',
        objective: 'Practice a conversation between students in Maiduguri.',
        content: (
          <ReactMarkdown>
            {`
# At School

A: Hello, what is your name?
B: My name is Musa. I am in Primary 6 at Shehu Primary School.
A: I am Amina. Do you like English lessons?
B: Yes, I do! Our teacher tells us stories about Maiduguri.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  // Comprehension Module (rewritten)
  {
    id: 'comprehension',
    name: 'Comprehension',
    lessons: [
      {
        id: 'local-comprehension',
        title: 'Comprehension: Maiduguri Life',
        objective: 'Read a passage about daily life in Maiduguri and answer questions.',
        content: (
          <ReactMarkdown>
            {`
# Comprehension: Maiduguri Life

**Passage:**

Every morning, Musa helps his mother fetch water from the well. After breakfast, he goes to school with his friends. In the evening, they play football near Lake Alau. On Fridays, his family visits the mosque together.

**Questions:**
- What does Musa do in the morning?
- Where does he play football?
- When does his family visit the mosque?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  // Advanced Grammar Module (rewritten)
  {
    id: 'advanced-grammar',
    name: 'Advanced Grammar',
    lessons: [
      {
        id: 'tenses-local',
        title: 'Tenses with Local Examples',
        objective: 'Learn about present, past, and future tenses using Maiduguri/Borno context.',
        content: (
          <ReactMarkdown>
            {`
# Tenses with Local Examples

- Present: I walk to Monday Market every Saturday.
- Past: I walked to Monday Market last week.
- Future: I will walk to Monday Market next Saturday.
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'articles-local',
        title: 'Articles in Local Sentences',
        objective: 'Learn how to use articles (a, an, the) with local nouns.',
        content: (
          <ReactMarkdown>
            {`
# Articles in Local Sentences

- a: I saw a camel at the market.
- an: She ate an orange from Borno.
- the: The Shehu is the leader of Borno.
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'adverbs-local',
        title: 'Adverbs in Maiduguri Life',
        objective: 'Learn about adverbs using local activities.',
        content: (
          <ReactMarkdown>
            {`
# Adverbs in Maiduguri Life

- Musa quickly fetched water from the well.
- Amina carefully cooked tuwo for her family.
- The children played football happily near Lake Alau.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },

  // Creative Writing Module
  {
    id: 'creative-writing',
    name: 'Creative Writing',
    lessons: [
      {
        id: 'story-writing',
        title: 'Story Writing',
        objective: 'Learn to write a simple story.',
        content: (
          <ReactMarkdown>
            {`
**How to write a story:**
- Start with a beginning: Who? Where?
- Add a middle: What happens?
- End with a conclusion: How does it finish?

Example:
Amina went to the market. She bought mangoes. She shared them with her friends.
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'letter-writing',
        title: 'Letter Writing',
        objective: 'Learn to write a friendly letter.',
        content: (
          <ReactMarkdown>
            {`
**Parts of a friendly letter:**
- Address
- Date
- Greeting (Dear Amina,)
- Body (the message)
- Closing (Your friend, Musa)
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },

  // Listening and Speaking Module
  {
    id: 'listening-speaking',
    name: 'Listening & Speaking',
    lessons: [
      {
        id: 'following-instructions',
        title: 'Following Instructions',
        objective: 'Practice listening and following instructions.',
        content: (
          <ReactMarkdown>
            {`
**Listen and do:**
- Stand up.
- Sit down.
- Open your book.
- Write your name.
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'asking-for-help',
        title: 'Asking for Help',
        objective: 'Learn how to ask for help politely.',
        content: (
          <ReactMarkdown>
            {`
**How to ask for help:**
- Please, can you help me?
- Excuse me, I need help.
- Can you show me?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },

  // Punctuation & Spelling Module
  {
    id: 'punctuation-spelling',
    name: 'Punctuation & Spelling',
    lessons: [
      {
        id: 'punctuation',
        title: 'Punctuation Marks',
        objective: 'Learn about full stops, commas, question marks, and exclamation marks.',
        content: (
          <ReactMarkdown>
            {`
**Punctuation marks:**
- . (full stop)
- , (comma)
- ? (question mark)
- ! (exclamation mark)

A sentence begins with a capital letter and ends with a full stop.
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'spelling',
        title: 'Spelling Practice',
        objective: 'Practice spelling common words.',
        content: (
          <ReactMarkdown>
            {`
**Spell these words:**
- school
- teacher
- friend
- market
- goat
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },

  // Synonyms & Antonyms Module
  {
    id: 'synonyms-antonyms',
    name: 'Synonyms & Antonyms',
    lessons: [
      {
        id: 'synonyms',
        title: 'Synonyms',
        objective: 'Learn words that mean the same thing.',
        content: (
          <ReactMarkdown>
            {`
**Synonyms** are words that mean the same thing.
- big / large
- small / little
- happy / glad
- fast / quick
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'antonyms',
        title: 'Antonyms',
        objective: 'Learn words that mean the opposite.',
        content: (
          <ReactMarkdown>
            {`
**Antonyms** are words that mean the opposite.
- big / small
- hot / cold
- up / down
- happy / sad
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },

  // Idioms & Proverbs Module
  {
    id: 'idioms-proverbs',
    name: 'Idioms & Proverbs',
    lessons: [
      {
        id: 'idioms',
        title: 'Common Idioms',
        objective: 'Learn the meaning of common English idioms.',
        content: (
          <ReactMarkdown>
            {`
**Idioms** are phrases with special meanings.
- "It's raining cats and dogs." (It's raining heavily)
- "Break a leg!" (Good luck!)
- "Spill the beans." (Tell a secret)
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'proverbs',
        title: 'Wise Proverbs',
        objective: 'Understand and use simple proverbs.',
        content: (
          <ReactMarkdown>
            {`
**Proverbs** are short, wise sayings.
- "A stitch in time saves nine."
- "Honesty is the best policy."
- "Actions speak louder than words."
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },

  // Poetry Module
  {
    id: 'poetry',
    name: 'Poetry',
    lessons: [
      {
        id: 'simple-poems',
        title: 'Simple Poems',
        objective: 'Read and enjoy simple poems.',
        content: (
          <ReactMarkdown>
            {`
**Poem:**

The sun is up,
The sky is blue,
Birds are singing,
And I am too!
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'write-a-poem',
        title: 'Write a Poem',
        objective: 'Practice writing a simple poem.',
        content: (
          <ReactMarkdown>
            {`
**Tip:** Poems can rhyme and use short lines. Try writing about your favorite thing!
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },

  // Story Sequencing Module
  {
    id: 'story-sequencing',
    name: 'Story Sequencing',
    lessons: [
      {
        id: 'sequence-events',
        title: 'Sequence Events',
        objective: 'Put story events in the correct order.',
        content: (
          <ReactMarkdown>
            {`
**Story:**
1. Musa woke up early.
2. He brushed his teeth.
3. He ate breakfast.
4. He went to school.

Can you put these events in order?
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'story-builder',
        title: 'Story Builder',
        objective: 'Build a story by ordering sentences.',
        content: (
          <ReactMarkdown>
            {`
**Sentences:**
- The goat ran away.
- Amina looked for the goat.
- She found it near the river.
- She brought it home.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },

  // Dialogue Practice Module
  {
    id: 'dialogue-practice',
    name: 'Dialogue Practice',
    lessons: [
      {
        id: 'greetings-dialogue',
        title: 'Greetings Dialogue',
        objective: 'Practice a simple greeting conversation.',
        content: (
          <ReactMarkdown>
            {`
A: Good morning!
B: Good morning! How are you?
A: I am fine, thank you.
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'asking-questions-dialogue',
        title: 'Asking Questions Dialogue',
        objective: 'Practice asking and answering questions.',
        content: (
          <ReactMarkdown>
            {`
A: Where do you live?
B: I live in Maiduguri.
A: How old are you?
B: I am twelve years old.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },

  // Reading for Inference Module
  {
    id: 'reading-inference',
    name: 'Reading for Inference',
    lessons: [
      {
        id: 'infer-meaning',
        title: 'Infer Meaning',
        objective: 'Learn to guess meaning from context.',
        content: (
          <ReactMarkdown>
            {`
**Passage:**

The ground was wet. The children wore raincoats. They carried umbrellas.

What can you guess happened?
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'find-evidence',
        title: 'Find Evidence',
        objective: 'Find clues in a passage to support your answer.',
        content: (
          <ReactMarkdown>
            {`
**Passage:**

Aisha was shivering. She wore a thick sweater. The wind was cold.

What evidence shows it was cold?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },

  // Summarizing Module
  {
    id: 'summarizing',
    name: 'Summarizing',
    lessons: [
      {
        id: 'main-idea-summary',
        title: 'Main Idea & Summary',
        objective: 'Learn to find the main idea and write a summary.',
        content: (
          <ReactMarkdown>
            {`
**Passage:**

Fatima and Musa went to the market. They bought rice and onions. Their mother was happy.

**Tip:** A summary is a short statement of the main idea.
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'write-summary',
        title: 'Write a Summary',
        objective: 'Practice writing a summary of a passage.',
        content: (
          <ReactMarkdown>
            {`
**Passage:**

The sun rises in the east. It gives us light and warmth. Plants need sunlight to grow.

**Remember:** A summary is short and covers the main point.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },

  // Persuasive Writing Module
  {
    id: 'persuasive-writing',
    name: 'Persuasive Writing',
    lessons: [
      {
        id: 'opinion',
        title: 'Expressing Opinions',
        objective: 'Learn to write and support your opinion.',
        content: (
          <ReactMarkdown>
            {`
**Example:**

I think school uniforms are good because they make everyone equal.

**Tip:** Use "I think", "I believe", or "In my opinion" to start.
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'supporting-reasons',
        title: 'Supporting Reasons',
        objective: 'Give reasons for your opinion.',
        content: (
          <ReactMarkdown>
            {`
**Example:**

I like reading because it helps me learn new things.

**Remember:** Give a reason for your opinion.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },

  // Descriptive Writing Module
  {
    id: 'descriptive-writing',
    name: 'Descriptive Writing',
    lessons: [
      {
        id: 'describe-person',
        title: 'Describe a Person',
        objective: 'Learn to describe people using adjectives.',
        content: (
          <ReactMarkdown>
            {`
**Example:**

My mother is tall and kind. She has a warm smile.

**Tip:** Use adjectives to describe how someone looks or acts.
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'describe-place',
        title: 'Describe a Place',
        objective: 'Learn to describe places using details.',
        content: (
          <ReactMarkdown>
            {`
**Example:**

My school is big and clean. There are many classrooms and a large playground.

**Tip:** Use details about size, color, and what you see.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },

  // Debate Skills Module
  {
    id: 'debate-skills',
    name: 'Debate Skills',
    lessons: [
      {
        id: 'what-is-debate',
        title: 'What is a Debate?',
        objective: 'Understand what a debate is and why it is useful.',
        content: (
          <ReactMarkdown>
            {`
**Debate** is a discussion where people share different opinions on a topic.

Example topic: "Should school uniforms be required?"

**Did you know?** Debating helps you think, listen, and speak clearly!
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'debate-roles',
        title: 'Roles in a Debate',
        objective: 'Learn about the different roles in a debate.',
        content: (
          <ReactMarkdown>
            {`
**Roles in a debate:**
- Speaker: Presents ideas
- Opponent: Gives different ideas
- Judge: Decides who made the best points
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'debate-practice',
        title: 'Debate Practice',
        objective: 'Practice giving your opinion and listening to others.',
        content: (
          <ReactMarkdown>
            {`
**Practice:**

A: I think school uniforms are good because they make everyone equal.
B: I disagree. I think students should choose their clothes.

**Tip:** Always listen and respect other opinions.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },

  // Advanced Reading Comprehension Module
  {
    id: 'advanced-reading',
    name: 'Advanced Reading',
    lessons: [
      {
        id: 'longer-passage',
        title: 'Reading a Longer Passage',
        objective: 'Read and understand a longer story.',
        content: (
          <ReactMarkdown>
            {`
**Passage:**

Amina woke up early. She helped her mother cook breakfast. After eating, she walked to school with her friend Musa. In class, they learned about animals and drew pictures. At break time, they played football. After school, Amina went home and told her family about her day.
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'inference-practice',
        title: 'Inference Practice',
        objective: 'Practice making inferences from a story.',
        content: (
          <ReactMarkdown>
            {`
**Passage:**

Musa was tired. He yawned and rubbed his eyes. He went to bed early.

**Question:** Why did Musa go to bed early?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },

  // Creative Writing Expansion
  {
    id: 'creative-writing-2',
    name: 'Creative Writing II',
    lessons: [
      {
        id: 'write-a-play',
        title: 'Write a Play',
        objective: 'Learn to write a simple play with dialogue.',
        content: (
          <ReactMarkdown>
            {`
**Play Example:**

A: What are you doing?
B: I am drawing a goat.
A: Can I help?
B: Yes, please!
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'fun-facts',
        title: 'Fun Facts',
        objective: 'Learn fun facts about English and the world.',
        content: (
          <ReactMarkdown>
            {`
**Did you know?**
- The word "book" comes from an old word for "beech tree".
- The longest word in English has 45 letters!
- "Goat" is one of the first words in many children's books.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },

  // Local Culture & Stories Module
  {
    id: 'local-culture',
    name: 'Local Culture & Stories',
    lessons: [
      {
        id: 'local-story',
        title: 'A Story from Maiduguri',
        objective: 'Read and learn from a local story.',
        content: (
          <ReactMarkdown>
            {`
**Story:**

Once upon a time in Maiduguri, there was a girl named Zainab. She loved to help her neighbors. One day, she found a lost goat and returned it to its owner. The neighbors praised her kindness. Zainab felt happy to help others.
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'local-proverb',
        title: 'A Local Proverb',
        objective: 'Learn a proverb from your community.',
        content: (
          <ReactMarkdown>
            {`
**Proverb:**

"A single stick may smoke, but it will not burn."

**Meaning:** We are stronger when we work together.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },

  // Debate Skills Expansion
  {
    id: 'debate-skills-2',
    name: 'Debate Skills II',
    lessons: [
      {
        id: 'debate-topic-uniforms',
        title: 'Debate Topic: School Uniforms',
        objective: 'Practice debating about school uniforms.',
        content: (
          <ReactMarkdown>
            {`
**Debate Topic:** Should all students wear school uniforms?

**For:** Uniforms make everyone equal.
**Against:** Students should choose their clothes.

**Tip:** Give reasons for your opinion!
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'debate-topic-phones',
        title: 'Debate Topic: Phones in School',
        objective: 'Practice debating about phones in school.',
        content: (
          <ReactMarkdown>
            {`
**Debate Topic:** Should students be allowed to bring phones to school?

**For:** Phones help students learn.
**Against:** Phones can distract students.

**Did you know?** Some schools have special rules for phones!
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },

  // Creative Writing Expansion II
  {
    id: 'creative-writing-3',
    name: 'Creative Writing III',
    lessons: [
      {
        id: 'write-a-fable',
        title: 'Write a Fable',
        objective: 'Learn to write a short story with a lesson (fable).',
        content: (
          <ReactMarkdown>
            {`
**Fable Example:**

The Tortoise and the Hare

The hare was fast, but he was proud. The tortoise was slow, but he did not give up. In the end, the tortoise won the race.

**Moral:** Slow and steady wins the race.
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'write-a-news-report',
        title: 'Write a News Report',
        objective: 'Learn to write a simple news report.',
        content: (
          <ReactMarkdown>
            {`
**News Report Example:**

Yesterday, a new library opened in Maiduguri. Many children visited the library and read books. The teachers were happy to see students reading.

**Tip:** News reports answer Who? What? When? Where? Why?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },

  // Local Stories & Proverbs Expansion
  {
    id: 'local-culture-2',
    name: 'Local Stories & Proverbs II',
    lessons: [
      {
        id: 'local-story-2',
        title: 'Another Local Story',
        objective: 'Read and learn from another local story.',
        content: (
          <ReactMarkdown>
            {`
**Story:**

Ali and his friends planted a mango tree. They watered it every day. After some months, the tree grew and gave sweet mangoes. The children shared the fruit with their families.

**Did you know?** Mangoes are a popular fruit in Maiduguri!
            `}
          </ReactMarkdown>
        ),
      },
      {
        id: 'local-proverb-2',
        title: 'Another Local Proverb',
        objective: 'Learn another proverb from your community.',
        content: (
          <ReactMarkdown>
            {`
**Proverb:**

"If you want to go fast, go alone. If you want to go far, go together."

**Meaning:** Teamwork helps us achieve more.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
];

export { modules };

// Map of module names to emojis (in user-specified order)
const moduleList = [
  { emoji: '📖', name: 'Vocabulary Basics' },
  { emoji: '📝', name: 'Grammar' },
  { emoji: '✍️', name: 'Reading' },
  { emoji: '🗣️', name: 'Writing' },
  { emoji: '📚', name: 'Conversation' },
  { emoji: '🦁', name: 'Comprehension' },
  { emoji: '🎭', name: 'Advanced Grammar' },
  { emoji: '🌍', name: 'Creative Writing' },
  { emoji: '💡', name: 'Listening & Speaking' },
  { emoji: '🧠', name: 'Punctuation & Spelling' },
  { emoji: '🗨️', name: 'Synonyms & Antonyms' },
  { emoji: '🦸', name: 'Idioms & Proverbs' },
  { emoji: '🧩', name: 'Poetry' },
  { emoji: '🎲', name: 'Story Sequencing' },
  { emoji: '🎨', name: 'Dialogue Practice' },
  { emoji: '🧾', name: 'Reading for Inference' },
  { emoji: '🗳️', name: 'Summarizing' },
  { emoji: '🦉', name: 'Persuasive Writing' },
  { emoji: '🧑‍🤝‍🧑', name: 'Descriptive Writing' },
  { emoji: '🏆', name: 'Debate Skills' },
  { emoji: '🎉', name: 'Advanced Reading' },
  { emoji: '📖', name: 'Creative Writing II' },
  { emoji: '📝', name: 'Local Culture & Stories' },
  { emoji: '✍️', name: 'Debate Skills II' },
  { emoji: '🗣️', name: 'Creative Writing III' },
  { emoji: '📚', name: 'Local Stories & Proverbs II' },
];

export default function EnglishSubject() {
  const [currentModuleIdx, setCurrentModuleIdx] = useState(0);
  const [currentLessonIdx, setCurrentLessonIdx] = useState(0);
  const [openModuleIdx, setOpenModuleIdx] = useState(0); // for accordion
  const [showAssessment, setShowAssessment] = useState(false);
  const [assessmentAnswers, setAssessmentAnswers] = useState({});
  const [assessmentScore, setAssessmentScore] = useState(0);
  const [showAssessmentResults, setShowAssessmentResults] = useState(false);
  const [completedModules, setCompletedModules] = useState(new Set());
  
  const navigate = useNavigate();
  const { updateProgress, getProgress } = useAppContext();
  
  const currentModule = modules[currentModuleIdx];
  const currentLesson = currentModule.lessons[currentLessonIdx];
  
  // Get progress from global context
  const progressData = getProgress('english');
  const totalLessons = modules.reduce((sum, m) => sum + m.lessons.length, 0);
  const completedLessons = modules.slice(0, currentModuleIdx).reduce((sum, m) => sum + m.lessons.length, 0) + currentLessonIdx;
  const progress = progressData.totalModules > 0 ? Math.round((progressData.completedModules / progressData.totalModules) * 100) : Math.round((completedLessons / totalLessons) * 100);

  // Find the module index in modules[] that matches the sidebar order
  const getModuleIdxByName = (name) => modules.findIndex(m => m.name === name);

  // Check if current module is completed (all lessons done)
  const isModuleCompleted = (moduleIdx) => {
    const module = modules[moduleIdx];
    return completedLessons >= modules.slice(0, moduleIdx).reduce((sum, m) => sum + m.lessons.length, 0) + module.lessons.length;
  };

  // Check if a module is accessible (previous module assessment passed)
  const isModuleAccessible = (moduleIdx) => {
    if (moduleIdx === 0) return true; // First module is always accessible
    const previousModule = modules[moduleIdx - 1];
    return completedModules.has(previousModule.id);
  };

  // Check if we're on the last lesson of the last module
  const isOnLastModuleLastLesson = () => {
    return currentModuleIdx === modules.length - 1 && currentLessonIdx === currentModule.lessons.length - 1;
  };

  // Check if we're on the last lesson of any module
  const isOnLastLessonOfModule = () => {
    return currentLessonIdx === currentModule.lessons.length - 1;
  };

  // Handle assessment answer
  const handleAssessmentAnswer = (questionId, answer) => {
    setAssessmentAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  // Submit assessment
  const handleAssessmentSubmit = () => {
    const currentModuleId = currentModule.id;
    const questions = moduleAssessments[currentModuleId];
    let correctCount = 0;
    
    questions.forEach(q => {
      if (assessmentAnswers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });
    
    setAssessmentScore(correctCount);
    setShowAssessmentResults(true);
  };

  // Reset assessment
  const resetAssessment = () => {
    setAssessmentAnswers({});
    setAssessmentScore(0);
    setShowAssessmentResults(false);
    setShowAssessment(false);
  };

  // Complete module assessment
  const completeModuleAssessment = () => {
    setCompletedModules(prev => new Set([...prev, currentModule.id]));
    
    // If this isn't the last module, automatically unlock the next one
    if (currentModuleIdx < modules.length - 1) {
      const nextModuleIdx = currentModuleIdx + 1;
      const nextModule = modules[nextModuleIdx];
      if (nextModule && !completedModules.has(nextModule.id)) {
        setCompletedModules(prev => new Set([...prev, nextModule.id]));
      }
    }
    
    resetAssessment();
  };

  // Handle next button click - automatically unlock next module
  const handleNextClick = () => {
    // Calculate total lessons across all modules
    const totalLessons = modules.reduce((sum, module) => sum + module.lessons.length, 0);
    
    // Update progress when completing a lesson
    updateProgress('english', true, 5, totalLessons); // 5 minutes per lesson, total lessons
    
    if (currentLessonIdx < currentModule.lessons.length - 1) {
      // Move to next lesson in current module
      setCurrentLessonIdx(currentLessonIdx + 1);
    } else if (currentModuleIdx < modules.length - 1) {
      // We're at the last lesson of current module
      // Automatically unlock next module by marking current module as completed
      if (!completedModules.has(currentModule.id)) {
        setCompletedModules(prev => new Set([...prev, currentModule.id]));
      }
      // Move to next module
      setCurrentModuleIdx(currentModuleIdx + 1);
      setCurrentLessonIdx(0);
    }
  };

  // Handle take assessment click - navigate to assessment page
  const handleTakeAssessment = () => {
    navigate('/');
    // Set the current view to assessments in the main dashboard
    // This will be handled by the parent component
  };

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
              <span className="text-xs font-bold text-white">📚</span>
            </div>
          </div>
          <div className="text-center">
            <h2 className="text-2xl font-black text-gray-900 mb-1">English Course</h2>
            <p className="text-sm text-gray-500 font-medium">Master the language of opportunity</p>
          </div>
        </div>
        
        {/* Progress Summary */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-4 border border-green-100">
          <div className="flex items-center justify-between mb-3">
            <span className="font-bold text-gray-900">Your Progress</span>
            <span className="text-sm font-bold text-green-600">{progress}%</span>
          </div>
          <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-green-500 to-emerald-600 transition-all duration-500 rounded-full" 
              style={{ width: `${progress}%` }} 
            />
          </div>
          <div className="text-xs text-gray-500 mt-2 font-medium">
            {progressData.completedModules} of {progressData.totalModules || totalLessons} lessons completed
          </div>
        </div>
        
        <div className="border-t border-gray-200 my-2" />
        
        <h3 className="font-black text-lg mb-4 text-gray-900 flex items-center gap-2">
          <span className="text-xl">📖</span>
          Course Modules
        </h3>
        
        <ul className="space-y-3 overflow-y-auto flex-1">
          {moduleList.map((mod, idx) => {
            const mIdx = getModuleIdxByName(mod.name);
            const module = modules[mIdx];
            const isCompleted = module && completedModules.has(module.id);
            const isAccessible = module && isModuleAccessible(mIdx);
            const isLocked = module && !isAccessible;
            const isActive = mIdx === currentModuleIdx;
            
            return (
              <li key={mod.name}>
                <button
                  className={`w-full flex items-center gap-4 text-left p-4 rounded-2xl transition-all duration-200 font-semibold ${
                    isActive 
                      ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg shadow-green-500/25' 
                      : isLocked
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 hover:border-green-300 hover:shadow-md'
                  }`}
                  onClick={() => {
                    if (mIdx !== -1 && isAccessible) {
                      setCurrentModuleIdx(mIdx);
                      setCurrentLessonIdx(0);
                    }
                  }}
                  disabled={isLocked}
                >
                  <span className="text-2xl">{mod.emoji}</span>
                  <span className="flex-1">{mod.name}</span>
                  {isCompleted && (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  )}
                  {isLocked && (
                    <span className="text-gray-400">🔒</span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
        
        <div className="border-t border-gray-200 my-4" />
        <div className="text-center text-xs text-gray-500 font-medium bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-3 border border-green-100">
          🌟 Keep learning, you are the future of Borno! 🌟
        </div>
      </aside>
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col p-6 lg:p-8">
        {/* Welcome Section */}
        <div className="w-full mb-8">
          <div className="bg-gradient-to-r from-green-500 via-emerald-600 to-teal-600 text-white p-8 rounded-3xl shadow-2xl shadow-green-500/25 flex flex-col gap-3">
            <h1 className="text-4xl font-black mb-2 flex items-center gap-3">
              <span className="text-5xl">📖</span>
              Welcome to English Learning!
            </h1>
            <p className="text-xl font-semibold text-green-100">Explore lessons, practice your skills, and have fun learning English for your world!</p>
            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center gap-2 bg-white/20 rounded-xl px-4 py-2">
                <span className="text-2xl">🎯</span>
                <span className="font-semibold">Current Module: {currentModule.name}</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 rounded-xl px-4 py-2">
                <span className="text-2xl">📝</span>
                <span className="font-semibold">Lesson {currentLessonIdx + 1} of {currentModule.lessons.length}</span>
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
            English Course
          </button>
          <span className="text-gray-400">/</span>
          <button 
            className="text-green-600 hover:text-green-700 font-semibold transition-colors" 
            onClick={() => setCurrentLessonIdx(0)}
          >
            {currentModule.name}
          </button>
          <span className="text-gray-400">/</span>
          <span className="font-bold text-gray-900">{currentLesson.title}</span>
        </nav>
        
        {/* Progress Bar */}
        <div className="w-full mb-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <span className="font-bold text-gray-900">Lesson Progress</span>
              <span className="text-sm font-bold text-green-600">{progress}% complete</span>
            </div>
            <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-green-500 to-emerald-600 transition-all duration-500 rounded-full" 
                style={{ width: `${progress}%` }} 
              />
            </div>
          </div>
        </div>
        
        {/* Lesson Content */}
        <Card className="w-full mb-8 bg-white/95 backdrop-blur-sm shadow-2xl border border-gray-200 rounded-3xl overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b border-green-100">
            <CardTitle className="text-3xl font-black text-gray-900 mb-3">{currentLesson.title}</CardTitle>
            <div className="text-lg text-gray-600 font-semibold">{currentLesson.objective}</div>
          </CardHeader>
          <CardContent className="prose prose-lg max-w-none font-poppins p-8">
            {currentLesson.content}
          </CardContent>
        </Card>
        {/* Assessment Button - Show after completing all lessons in a module */}
        {isModuleCompleted(currentModuleIdx) && !completedModules.has(currentModule.id) && !showAssessment && !showAssessmentResults && (
          <div className="w-full mb-8">
            <Card className="bg-gradient-to-r from-green-500 via-emerald-600 to-teal-600 text-white rounded-3xl shadow-2xl shadow-green-500/25 overflow-hidden">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-white/20 rounded-2xl p-3">
                    <Award className="w-10 h-10" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black mb-2">Module Assessment Available!</h3>
                    <p className="text-green-100 text-lg">You've completed all lessons in this module. Take the assessment to test your knowledge!</p>
                  </div>
                </div>
                <Button 
                  onClick={() => setShowAssessment(true)}
                  className="bg-white text-green-600 hover:bg-green-50 font-bold px-8 py-3 rounded-2xl text-lg shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  🎯 Start Assessment
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Assessment Interface */}
        {showAssessment && !showAssessmentResults && (
          <div className="w-full mb-8">
            <Card className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-200 overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b border-green-100">
                <CardTitle className="text-3xl font-black text-gray-900 flex items-center gap-3">
                  <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl p-2">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  {currentModule.name} Assessment
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-8">
                {moduleAssessments[currentModule.id]?.map((question, idx) => (
                  <div key={question.id} className="bg-gradient-to-r from-gray-50 to-green-50 p-6 border border-gray-200 rounded-2xl">
                    <h4 className="font-black text-xl text-gray-900 mb-6 flex items-center gap-3">
                      <span className="bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                        {idx + 1}
                      </span>
                      {question.question}
                    </h4>
                    <div className="space-y-3">
                      {question.options.map((option, optionIdx) => (
                        <label key={optionIdx} className="flex items-center space-x-4 cursor-pointer p-4 bg-white rounded-xl border border-gray-200 hover:border-green-300 hover:bg-green-50 transition-all duration-200">
                          <input
                            type="radio"
                            name={question.id}
                            value={option}
                            checked={assessmentAnswers[question.id] === option}
                            onChange={(e) => handleAssessmentAnswer(question.id, e.target.value)}
                            className="text-green-600 w-5 h-5"
                          />
                          <span className="text-gray-800 font-semibold text-lg">{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="flex gap-4 pt-4">
                  <Button 
                    onClick={resetAssessment}
                    variant="outline"
                    className="flex-1 py-4 text-lg font-bold rounded-2xl border-2 hover:bg-gray-50"
                  >
                    ❌ Cancel
                  </Button>
                  <Button 
                    onClick={handleAssessmentSubmit}
                    className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700 font-bold py-4 text-lg rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200"
                  >
                    📝 Submit Assessment
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Assessment Results */}
        {showAssessmentResults && (
          <div className="w-full mb-8">
            <Card className="bg-gradient-to-r from-green-500 via-emerald-600 to-teal-600 text-white rounded-3xl shadow-2xl shadow-green-500/25 overflow-hidden">
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <div className="bg-white/20 rounded-3xl p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                    <Award className="w-12 h-12" />
                  </div>
                  <h3 className="text-3xl font-black mb-4">Assessment Results</h3>
                  <div className="text-6xl font-black mb-4">
                    {assessmentScore}/{moduleAssessments[currentModule.id]?.length}
                  </div>
                  <p className="text-2xl font-bold text-green-100">
                    {Math.round((assessmentScore / (moduleAssessments[currentModule.id]?.length || 1)) * 100)}% Score
                  </p>
                </div>
                
                {assessmentScore >= (moduleAssessments[currentModule.id]?.length || 1) * 0.6 ? (
                  <div className="text-center">
                    <div className="bg-white/20 rounded-3xl p-4 w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                      <CheckCircle className="w-10 h-10 text-green-300" />
                    </div>
                    <p className="text-2xl font-black mb-6">🎉 Congratulations! You passed! 🎉</p>
                    <Button 
                      onClick={completeModuleAssessment}
                      className="bg-white text-green-600 hover:bg-green-50 font-bold px-8 py-4 rounded-2xl text-xl shadow-lg hover:shadow-xl transition-all duration-200"
                    >
                      🚀 Continue to Next Module
                    </Button>
                  </div>
                ) : (
                  <div className="text-center">
                    <p className="text-2xl font-black mb-6">💪 Keep practicing! You can try again.</p>
                    <Button 
                      onClick={resetAssessment}
                      className="bg-white text-green-600 hover:bg-green-50 font-bold px-8 py-4 rounded-2xl text-xl shadow-lg hover:shadow-xl transition-all duration-200"
                    >
                      🔄 Try Again
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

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
            className="px-8 py-4 text-lg font-bold rounded-2xl border-2 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            ← Previous
          </Button>
          {isOnLastModuleLastLesson() ? (
            <Button
              variant="default"
              size="lg"
              onClick={handleTakeAssessment}
              className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold px-8 py-4 rounded-2xl text-lg shadow-lg hover:shadow-xl transition-all duration-200"
            >
              🎯 Take Assessment
            </Button>
          ) : (
            <Button
              variant="default"
              size="lg"
              onClick={handleNextClick}
              disabled={false}
              className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold px-8 py-4 rounded-2xl text-lg shadow-lg hover:shadow-xl transition-all duration-200"
            >
              Next →
            </Button>
          )}
        </div>
      </main>
    </div>
  );
} 