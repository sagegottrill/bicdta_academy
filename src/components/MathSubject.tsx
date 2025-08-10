import React, { useState } from "react";
import ReactMarkdown from 'react-markdown';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { UserCircle, CheckCircle, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Assessment questions for each module
const moduleAssessments = {
  numbers: [
    {
      id: 'n1',
      question: 'What is the value of 5 in the number 5,234?',
      options: ['5', '50', '500', '5000'],
      correctAnswer: '5000'
    },
    {
      id: 'n2',
      question: 'Which of these is a whole number?',
      options: ['3.5', '7', '2.1', '1.5'],
      correctAnswer: '7'
    },
    {
      id: 'n3',
      question: 'What is the next whole number after 99?',
      options: ['98', '100', '101', '99.1'],
      correctAnswer: '100'
    },
    {
      id: 'n4',
      question: 'In the number 1,234, what does the 2 represent?',
      options: ['2', '20', '200', '2000'],
      correctAnswer: '200'
    },
    {
      id: 'n5',
      question: 'How many whole numbers are between 10 and 15?',
      options: ['3', '4', '5', '6'],
      correctAnswer: '4'
    }
  ],
  operations: [
    {
      id: 'o1',
      question: 'What is 25 + 37?',
      options: ['52', '62', '72', '82'],
      correctAnswer: '62'
    },
    {
      id: 'o2',
      question: 'What is 100 - 45?',
      options: ['45', '55', '65', '75'],
      correctAnswer: '55'
    },
    {
      id: 'o3',
      question: 'What is 6 × 8?',
      options: ['42', '48', '54', '56'],
      correctAnswer: '48'
    },
    {
      id: 'o4',
      question: 'What is 48 ÷ 6?',
      options: ['6', '7', '8', '9'],
      correctAnswer: '8'
    },
    {
      id: 'o5',
      question: 'If you have 5 bags with 12 mangoes each, how many mangoes do you have?',
      options: ['50', '55', '60', '65'],
      correctAnswer: '60'
    }
  ],
  fractions: [
    {
      id: 'f1',
      question: 'What is half of 10?',
      options: ['3', '4', '5', '6'],
      correctAnswer: '5'
    },
    {
      id: 'f2',
      question: 'Which fraction is equal to 1/2?',
      options: ['2/4', '3/6', '4/8', 'All of these'],
      correctAnswer: 'All of these'
    },
    {
      id: 'f3',
      question: 'What is 1/4 of 20?',
      options: ['3', '4', '5', '6'],
      correctAnswer: '5'
    },
    {
      id: 'f4',
      question: 'Which is larger: 1/3 or 1/4?',
      options: ['1/3', '1/4', 'They are equal', 'Cannot tell'],
      correctAnswer: '1/3'
    },
    {
      id: 'f5',
      question: 'What is 2/3 of 15?',
      options: ['8', '9', '10', '11'],
      correctAnswer: '10'
    }
  ],
  money: [
    {
      id: 'm1',
      question: 'How many kobo are in ₦1?',
      options: ['50', '100', '150', '200'],
      correctAnswer: '100'
    },
    {
      id: 'm2',
      question: 'If you have ₦50 and spend ₦25, how much do you have left?',
      options: ['₦15', '₦20', '₦25', '₦30'],
      correctAnswer: '₦25'
    },
    {
      id: 'm3',
      question: 'What is the total cost of 3 items at ₦20 each?',
      options: ['₦40', '₦50', '₦60', '₦70'],
      correctAnswer: '₦60'
    },
    {
      id: 'm4',
      question: 'If you buy 5 oranges at ₦10 each, how much do you pay?',
      options: ['₦40', '₦45', '₦50', '₦55'],
      correctAnswer: '₦50'
    },
    {
      id: 'm5',
      question: 'How much change do you get from ₦100 if you spend ₦75?',
      options: ['₦15', '₦20', '₦25', '₦30'],
      correctAnswer: '₦25'
    }
  ],
  measurement: [
    {
      id: 'me1',
      question: 'How many centimeters are in 1 meter?',
      options: ['50', '100', '150', '200'],
      correctAnswer: '100'
    },
    {
      id: 'me2',
      question: 'Which is longer: 1 meter or 100 centimeters?',
      options: ['1 meter', '100 centimeters', 'They are equal', 'Cannot tell'],
      correctAnswer: 'They are equal'
    },
    {
      id: 'me3',
      question: 'How many grams are in 1 kilogram?',
      options: ['500', '750', '1000', '1500'],
      correctAnswer: '1000'
    },
    {
      id: 'me4',
      question: 'What is the weight of 2 bags of rice if each weighs 5kg?',
      options: ['7kg', '8kg', '9kg', '10kg'],
      correctAnswer: '10kg'
    },
    {
      id: 'me5',
      question: 'How many minutes are in 1 hour?',
      options: ['30', '45', '60', '90'],
      correctAnswer: '60'
    }
  ],
  geometry: [
    {
      id: 'g1',
      question: 'How many sides does a triangle have?',
      options: ['2', '3', '4', '5'],
      correctAnswer: '3'
    },
    {
      id: 'g2',
      question: 'What shape has 4 equal sides?',
      options: ['Triangle', 'Rectangle', 'Square', 'Circle'],
      correctAnswer: 'Square'
    },
    {
      id: 'g3',
      question: 'How many sides does a rectangle have?',
      options: ['3', '4', '5', '6'],
      correctAnswer: '4'
    },
    {
      id: 'g4',
      question: 'What is the distance around a shape called?',
      options: ['Area', 'Perimeter', 'Volume', 'Length'],
      correctAnswer: 'Perimeter'
    },
    {
      id: 'g5',
      question: 'Which shape has no corners?',
      options: ['Triangle', 'Square', 'Circle', 'Rectangle'],
      correctAnswer: 'Circle'
    }
  ],
  'numbersandplacevalue': [
    {
      id: 'npv1',
      question: 'What is the value of 5 in the number 5,234?',
      options: ['5', '50', '500', '5000'],
      correctAnswer: '5000'
    },
    {
      id: 'npv2',
      question: 'Which of these is a whole number?',
      options: ['3.5', '7', '2.1', '1.5'],
      correctAnswer: '7'
    },
    {
      id: 'npv3',
      question: 'What is the next whole number after 99?',
      options: ['98', '100', '101', '99.1'],
      correctAnswer: '100'
    },
    {
      id: 'npv4',
      question: 'In the number 1,234, what does the 2 represent?',
      options: ['2', '20', '200', '2000'],
      correctAnswer: '200'
    },
    {
      id: 'npv5',
      question: 'How many whole numbers are between 10 and 15?',
      options: ['3', '4', '5', '6'],
      correctAnswer: '4'
    }
  ],
  'fractionsanddecimals': [
    {
      id: 'fd1',
      question: 'What is half of 10?',
      options: ['3', '4', '5', '6'],
      correctAnswer: '5'
    },
    {
      id: 'fd2',
      question: 'Which fraction is equal to 1/2?',
      options: ['2/4', '3/6', '4/8', 'All of these'],
      correctAnswer: 'All of these'
    },
    {
      id: 'fd3',
      question: 'What is 1/4 of 20?',
      options: ['3', '4', '5', '6'],
      correctAnswer: '5'
    },
    {
      id: 'fd4',
      question: 'Which is larger: 1/3 or 1/4?',
      options: ['1/3', '1/4', 'They are equal', 'Cannot tell'],
      correctAnswer: '1/3'
    },
    {
      id: 'fd5',
      question: 'What is 2/3 of 15?',
      options: ['8', '9', '10', '11'],
      correctAnswer: '10'
    }
  ],
  'dataandgraphs': [
    {
      id: 'dg1',
      question: 'What is a bar chart used for?',
      options: ['Counting numbers', 'Showing data with bars', 'Writing words', 'Drawing pictures'],
      correctAnswer: 'Showing data with bars'
    },
    {
      id: 'dg2',
      question: 'What does a pie chart show?',
      options: ['Parts of a whole', 'Only numbers', 'Only words', 'Only pictures'],
      correctAnswer: 'Parts of a whole'
    },
    {
      id: 'dg3',
      question: 'How do you find the most common number in a list?',
      options: ['Add all numbers', 'Find the number that appears most', 'Subtract numbers', 'Multiply numbers'],
      correctAnswer: 'Find the number that appears most'
    },
    {
      id: 'dg4',
      question: 'What is the average of 10, 20, and 30?',
      options: ['15', '20', '25', '30'],
      correctAnswer: '20'
    },
    {
      id: 'dg5',
      question: 'What is a tally chart used for?',
      options: ['Counting things', 'Writing stories', 'Drawing pictures', 'Adding numbers'],
      correctAnswer: 'Counting things'
    }
  ],
  'problemsolving': [
    {
      id: 'ps1',
      question: 'What is the first step in solving a word problem?',
      options: ['Write the answer', 'Read the problem carefully', 'Add all numbers', 'Draw a picture'],
      correctAnswer: 'Read the problem carefully'
    },
    {
      id: 'ps2',
      question: 'What should you do after reading a problem?',
      options: ['Write the answer', 'Identify what you need to find', 'Add all numbers', 'Draw a picture'],
      correctAnswer: 'Identify what you need to find'
    },
    {
      id: 'ps3',
      question: 'What is the last step in solving a problem?',
      options: ['Read the problem', 'Check your answer', 'Add numbers', 'Draw a picture'],
      correctAnswer: 'Check your answer'
    },
    {
      id: 'ps4',
      question: 'What should you do if you don\'t understand a problem?',
      options: ['Skip it', 'Read it again', 'Write any answer', 'Draw a picture'],
      correctAnswer: 'Read it again'
    },
    {
      id: 'ps5',
      question: 'What helps you understand a word problem?',
      options: ['Reading fast', 'Reading slowly and carefully', 'Adding numbers', 'Drawing pictures'],
      correctAnswer: 'Reading slowly and carefully'
    }
  ],
  'advancedoperations': [
    {
      id: 'ao1',
      question: 'What is 15 × 12?',
      options: ['150', '165', '180', '195'],
      correctAnswer: '180'
    },
    {
      id: 'ao2',
      question: 'What is 144 ÷ 12?',
      options: ['10', '11', '12', '13'],
      correctAnswer: '12'
    },
    {
      id: 'ao3',
      question: 'What is 25 × 4?',
      options: ['80', '90', '100', '110'],
      correctAnswer: '100'
    },
    {
      id: 'ao4',
      question: 'What is 200 ÷ 5?',
      options: ['35', '40', '45', '50'],
      correctAnswer: '40'
    },
    {
      id: 'ao5',
      question: 'What is 18 × 6?',
      options: ['98', '108', '118', '128'],
      correctAnswer: '108'
    }
  ],
  'fractionsdecimalsadvanced': [
    {
      id: 'fda1',
      question: 'What is 0.5 as a fraction?',
      options: ['1/4', '1/2', '3/4', '1/1'],
      correctAnswer: '1/2'
    },
    {
      id: 'fda2',
      question: 'What is 3/4 as a decimal?',
      options: ['0.25', '0.5', '0.75', '1.0'],
      correctAnswer: '0.75'
    },
    {
      id: 'fda3',
      question: 'What is 0.25 as a fraction?',
      options: ['1/4', '1/2', '3/4', '1/1'],
      correctAnswer: '1/4'
    },
    {
      id: 'fda4',
      question: 'What is 2/5 as a decimal?',
      options: ['0.2', '0.4', '0.6', '0.8'],
      correctAnswer: '0.4'
    },
    {
      id: 'fda5',
      question: 'What is 0.8 as a fraction?',
      options: ['2/5', '4/5', '6/5', '8/5'],
      correctAnswer: '4/5'
    }
  ],
  'geometryadvanced': [
    {
      id: 'ga1',
      question: 'What is the area of a rectangle with length 8 and width 6?',
      options: ['14', '28', '48', '56'],
      correctAnswer: '48'
    },
    {
      id: 'ga2',
      question: 'What is the perimeter of a square with side length 5?',
      options: ['10', '15', '20', '25'],
      correctAnswer: '20'
    },
    {
      id: 'ga3',
      question: 'What is the area of a triangle with base 6 and height 4?',
      options: ['10', '12', '14', '16'],
      correctAnswer: '12'
    },
    {
      id: 'ga4',
      question: 'What is the circumference of a circle with radius 3?',
      options: ['6π', '9π', '12π', '18π'],
      correctAnswer: '6π'
    },
    {
      id: 'ga5',
      question: 'What is the volume of a cube with side length 3?',
      options: ['9', '18', '27', '36'],
      correctAnswer: '27'
    }
  ],
  'percentagesandratios': [
    {
      id: 'pr1',
      question: 'What is 50% of 80?',
      options: ['30', '40', '50', '60'],
      correctAnswer: '40'
    },
    {
      id: 'pr2',
      question: 'What is 25% as a fraction?',
      options: ['1/4', '1/2', '3/4', '1/1'],
      correctAnswer: '1/4'
    },
    {
      id: 'pr3',
      question: 'What is the ratio of 3 to 6?',
      options: ['1:2', '2:1', '3:1', '1:3'],
      correctAnswer: '1:2'
    },
    {
      id: 'pr4',
      question: 'What is 75% of 60?',
      options: ['35', '40', '45', '50'],
      correctAnswer: '45'
    },
    {
      id: 'pr5',
      question: 'What is 1/5 as a percentage?',
      options: ['15%', '20%', '25%', '30%'],
      correctAnswer: '20%'
    }
  ],
  'algebrabasics': [
    {
      id: 'ab1',
      question: 'What is the value of x if x + 5 = 12?',
      options: ['5', '7', '12', '17'],
      correctAnswer: '7'
    },
    {
      id: 'ab2',
      question: 'What is 2x if x = 4?',
      options: ['4', '6', '8', '10'],
      correctAnswer: '8'
    },
    {
      id: 'ab3',
      question: 'What is the value of y if 3y = 15?',
      options: ['3', '5', '15', '18'],
      correctAnswer: '5'
    },
    {
      id: 'ab4',
      question: 'What is x - 3 if x = 8?',
      options: ['3', '5', '8', '11'],
      correctAnswer: '5'
    },
    {
      id: 'ab5',
      question: 'What is 4x if x = 2?',
      options: ['6', '8', '10', '12'],
      correctAnswer: '8'
    }
  ],
  'datahandlingadvanced': [
    {
      id: 'dha1',
      question: 'What is the mean of 10, 15, 20, 25?',
      options: ['15', '17.5', '20', '22.5'],
      correctAnswer: '17.5'
    },
    {
      id: 'dha2',
      question: 'What is the median of 5, 8, 12, 15, 20?',
      options: ['8', '12', '15', '20'],
      correctAnswer: '12'
    },
    {
      id: 'dha3',
      question: 'What is the mode of 2, 3, 3, 4, 5, 3?',
      options: ['2', '3', '4', '5'],
      correctAnswer: '3'
    },
    {
      id: 'dha4',
      question: 'What is the range of 10, 15, 20, 25, 30?',
      options: ['10', '15', '20', '25'],
      correctAnswer: '20'
    },
    {
      id: 'dha5',
      question: 'What is the probability of getting heads when flipping a coin?',
      options: ['0', '1/4', '1/2', '1'],
      correctAnswer: '1/2'
    }
  ],
  'financialliteracy': [
    {
      id: 'fl1',
      question: 'What is a budget?',
      options: ['A plan for spending money', 'A type of bank', 'A savings account', 'A loan'],
      correctAnswer: 'A plan for spending money'
    },
    {
      id: 'fl2',
      question: 'What is interest?',
      options: ['Money you pay', 'Money you earn on savings', 'Money you spend', 'Money you borrow'],
      correctAnswer: 'Money you earn on savings'
    },
    {
      id: 'fl3',
      question: 'What is a loan?',
      options: ['Money you save', 'Money you borrow', 'Money you earn', 'Money you spend'],
      correctAnswer: 'Money you borrow'
    },
    {
      id: 'fl4',
      question: 'What is saving?',
      options: ['Spending money', 'Keeping money for later', 'Borrowing money', 'Earning money'],
      correctAnswer: 'Keeping money for later'
    },
    {
      id: 'fl5',
      question: 'What is a bank account?',
      options: ['A place to keep money safely', 'A type of loan', 'A type of spending', 'A type of earning'],
      correctAnswer: 'A place to keep money safely'
    }
  ],
  'advancedwordproblems': [
    {
      id: 'awp1',
      question: 'What is the first step in solving a complex word problem?',
      options: ['Write the answer', 'Read and understand the problem', 'Add all numbers', 'Draw a picture'],
      correctAnswer: 'Read and understand the problem'
    },
    {
      id: 'awp2',
      question: 'What should you identify in a word problem?',
      options: ['Only the numbers', 'What you know and what you need to find', 'Only the words', 'Only the answer'],
      correctAnswer: 'What you know and what you need to find'
    },
    {
      id: 'awp3',
      question: 'What should you do after solving a problem?',
      options: ['Forget about it', 'Check if your answer makes sense', 'Write it down', 'Tell someone'],
      correctAnswer: 'Check if your answer makes sense'
    },
    {
      id: 'awp4',
      question: 'What helps you solve complex problems?',
      options: ['Working quickly', 'Working step by step', 'Guessing', 'Skipping steps'],
      correctAnswer: 'Working step by step'
    },
    {
      id: 'awp5',
      question: 'What should you do if you get stuck?',
      options: ['Give up', 'Try a different approach', 'Write any answer', 'Skip the problem'],
      correctAnswer: 'Try a different approach'
    }
  ],
  'patternssequencesadvanced': [
    {
      id: 'psa1',
      question: 'What comes next in the pattern: 2, 4, 6, 8, __?',
      options: ['9', '10', '11', '12'],
      correctAnswer: '10'
    },
    {
      id: 'psa2',
      question: 'What is the rule for the pattern: 3, 6, 9, 12?',
      options: ['Add 2', 'Add 3', 'Multiply by 2', 'Multiply by 3'],
      correctAnswer: 'Add 3'
    },
    {
      id: 'psa3',
      question: 'What comes next: 1, 3, 5, 7, __?',
      options: ['8', '9', '10', '11'],
      correctAnswer: '9'
    },
    {
      id: 'psa4',
      question: 'What is the pattern: 2, 4, 8, 16?',
      options: ['Add 2', 'Multiply by 2', 'Add 4', 'Multiply by 4'],
      correctAnswer: 'Multiply by 2'
    },
    {
      id: 'psa5',
      question: 'What comes next: 5, 10, 15, 20, __?',
      options: ['22', '25', '30', '35'],
      correctAnswer: '25'
    }
  ],
  'geometrymoretopics': [
    {
      id: 'gmt1',
      question: 'What is a polygon?',
      options: ['A closed shape with straight sides', 'A circle', 'A curved line', 'A point'],
      correctAnswer: 'A closed shape with straight sides'
    },
    {
      id: 'gmt2',
      question: 'How many sides does a hexagon have?',
      options: ['4', '5', '6', '7'],
      correctAnswer: '6'
    },
    {
      id: 'gmt3',
      question: 'What is a quadrilateral?',
      options: ['A shape with 3 sides', 'A shape with 4 sides', 'A shape with 5 sides', 'A circle'],
      correctAnswer: 'A shape with 4 sides'
    },
    {
      id: 'gmt4',
      question: 'What is the sum of angles in a triangle?',
      options: ['90°', '180°', '270°', '360°'],
      correctAnswer: '180°'
    },
    {
      id: 'gmt5',
      question: 'What is a right angle?',
      options: ['An angle less than 90°', 'An angle of exactly 90°', 'An angle more than 90°', 'Any angle'],
      correctAnswer: 'An angle of exactly 90°'
    }
  ],
  'measurementadvanced': [
    {
      id: 'ma1',
      question: 'How many centimeters are in 1 meter?',
      options: ['10', '50', '100', '1000'],
      correctAnswer: '100'
    },
    {
      id: 'ma2',
      question: 'How many grams are in 1 kilogram?',
      options: ['10', '100', '500', '1000'],
      correctAnswer: '1000'
    },
    {
      id: 'ma3',
      question: 'How many milliliters are in 1 liter?',
      options: ['10', '100', '500', '1000'],
      correctAnswer: '1000'
    },
    {
      id: 'ma4',
      question: 'What is the area of a square with side length 7 cm?',
      options: ['14 cm²', '28 cm²', '49 cm²', '56 cm²'],
      correctAnswer: '49 cm²'
    },
    {
      id: 'ma5',
      question: 'What is the perimeter of a rectangle with length 8 cm and width 5 cm?',
      options: ['13 cm', '26 cm', '40 cm', '45 cm'],
      correctAnswer: '26 cm'
    }
  ],
  'datahandlingmore': [
    {
      id: 'dhm1',
      question: 'What is a frequency table?',
      options: ['A table showing how often something happens', 'A table of numbers', 'A table of words', 'A table of pictures'],
      correctAnswer: 'A table showing how often something happens'
    },
    {
      id: 'dhm2',
      question: 'What is a pictogram?',
      options: ['A chart using pictures', 'A chart using bars', 'A chart using lines', 'A chart using numbers'],
      correctAnswer: 'A chart using pictures'
    },
    {
      id: 'dhm3',
      question: 'What is the most common number in: 2, 3, 3, 4, 5, 3?',
      options: ['2', '3', '4', '5'],
      correctAnswer: '3'
    },
    {
      id: 'dhm4',
      question: 'What is the average of 5, 10, 15?',
      options: ['8', '10', '12', '15'],
      correctAnswer: '10'
    },
    {
      id: 'dhm5',
      question: 'What is a line graph used for?',
      options: ['Showing changes over time', 'Counting things', 'Adding numbers', 'Drawing pictures'],
      correctAnswer: 'Showing changes over time'
    }
  ],
  'financialliteracyadvanced': [
    {
      id: 'fla1',
      question: 'What is compound interest?',
      options: ['Interest on interest', 'Simple interest', 'A type of loan', 'A type of savings'],
      correctAnswer: 'Interest on interest'
    },
    {
      id: 'fla2',
      question: 'What is a mortgage?',
      options: ['A loan for a house', 'A type of savings', 'A type of spending', 'A type of earning'],
      correctAnswer: 'A loan for a house'
    },
    {
      id: 'fla3',
      question: 'What is inflation?',
      options: ['When prices go up', 'When prices go down', 'When money stays the same', 'When money disappears'],
      correctAnswer: 'When prices go up'
    },
    {
      id: 'fla4',
      question: 'What is a credit score?',
      options: ['A number showing how good you are with money', 'A type of bank account', 'A type of loan', 'A type of savings'],
      correctAnswer: 'A number showing how good you are with money'
    },
    {
      id: 'fla5',
      question: 'What is diversification?',
      options: ['Spreading money in different places', 'Putting all money in one place', 'Spending all money', 'Saving all money'],
      correctAnswer: 'Spreading money in different places'
    }
  ],
  'algebramore': [
    {
      id: 'am1',
      question: 'What is 3x + 2x?',
      options: ['5x', '6x', '5', '6'],
      correctAnswer: '5x'
    },
    {
      id: 'am2',
      question: 'What is 4y - y?',
      options: ['3y', '4y', '3', '4'],
      correctAnswer: '3y'
    },
    {
      id: 'am3',
      question: 'What is 2x × 3x?',
      options: ['5x', '6x', '6x²', '5x²'],
      correctAnswer: '6x²'
    },
    {
      id: 'am4',
      question: 'What is 10x ÷ 2?',
      options: ['5x', '8x', '12x', '20x'],
      correctAnswer: '5x'
    },
    {
      id: 'am5',
      question: 'What is the value of x if 2x + 3 = 11?',
      options: ['3', '4', '5', '6'],
      correctAnswer: '4'
    }
  ],
  'everydaymaths': [
    {
      id: 'em1',
      question: 'How do you calculate a discount?',
      options: ['Add the discount', 'Subtract the discount from the original price', 'Multiply the price', 'Divide the price'],
      correctAnswer: 'Subtract the discount from the original price'
    },
    {
      id: 'em2',
      question: 'How do you calculate a tip?',
      options: ['Add a percentage of the bill', 'Subtract from the bill', 'Multiply the bill', 'Divide the bill'],
      correctAnswer: 'Add a percentage of the bill'
    },
    {
      id: 'em3',
      question: 'How do you calculate tax?',
      options: ['Add a percentage of the price', 'Subtract from the price', 'Multiply the price', 'Divide the price'],
      correctAnswer: 'Add a percentage of the price'
    },
    {
      id: 'em4',
      question: 'How do you calculate change?',
      options: ['Add money given and price', 'Subtract price from money given', 'Multiply money given', 'Divide money given'],
      correctAnswer: 'Subtract price from money given'
    },
    {
      id: 'em5',
      question: 'How do you calculate a percentage?',
      options: ['Divide part by whole and multiply by 100', 'Add part and whole', 'Subtract part from whole', 'Multiply part and whole'],
      correctAnswer: 'Divide part by whole and multiply by 100'
    }
  ],
  'mathinmaidugurimarkets': [
    {
      id: 'mmm1',
      question: 'How do you calculate profit at the market?',
      options: ['Selling price - Cost price', 'Selling price + Cost price', 'Selling price × Cost price', 'Selling price ÷ Cost price'],
      correctAnswer: 'Selling price - Cost price'
    },
    {
      id: 'mmm2',
      question: 'How do you calculate loss at the market?',
      options: ['Cost price - Selling price', 'Cost price + Selling price', 'Cost price × Selling price', 'Cost price ÷ Selling price'],
      correctAnswer: 'Cost price - Selling price'
    },
    {
      id: 'mmm3',
      question: 'What is bargaining?',
      options: ['Negotiating a price', 'Adding prices', 'Subtracting prices', 'Multiplying prices'],
      correctAnswer: 'Negotiating a price'
    },
    {
      id: 'mmm4',
      question: 'How do you calculate a discount percentage?',
      options: ['Discount amount ÷ Original price × 100', 'Discount amount + Original price', 'Discount amount × Original price', 'Discount amount - Original price'],
      correctAnswer: 'Discount amount ÷ Original price × 100'
    },
    {
      id: 'mmm5',
      question: 'What is a good profit margin?',
      options: ['When you make more money than you spend', 'When you spend more than you make', 'When you break even', 'When you lose money'],
      correctAnswer: 'When you make more money than you spend'
    }
  ],
  'mathinbornohistory': [
    {
      id: 'mibh1',
      question: 'How do you calculate years between dates?',
      options: ['Later date - Earlier date', 'Later date + Earlier date', 'Later date × Earlier date', 'Later date ÷ Earlier date'],
      correctAnswer: 'Later date - Earlier date'
    },
    {
      id: 'mibh2',
      question: 'What is a century?',
      options: ['10 years', '50 years', '100 years', '1000 years'],
      correctAnswer: '100 years'
    },
    {
      id: 'mibh3',
      question: 'What is a decade?',
      options: ['5 years', '10 years', '20 years', '50 years'],
      correctAnswer: '10 years'
    },
    {
      id: 'mibh4',
      question: 'How do you calculate age?',
      options: ['Current year - Birth year', 'Current year + Birth year', 'Current year × Birth year', 'Current year ÷ Birth year'],
      correctAnswer: 'Current year - Birth year'
    },
    {
      id: 'mibh5',
      question: 'What is a millennium?',
      options: ['100 years', '500 years', '1000 years', '2000 years'],
      correctAnswer: '1000 years'
    }
  ],
  'mathgamesandpuzzles': [
    {
      id: 'mgp1',
      question: 'What is a magic square?',
      options: ['A square where all rows, columns, and diagonals add to the same number', 'A square with magic', 'A square with numbers', 'A square with letters'],
      correctAnswer: 'A square where all rows, columns, and diagonals add to the same number'
    },
    {
      id: 'mgp2',
      question: 'What is a number pattern?',
      options: ['A sequence of numbers that follow a rule', 'Any list of numbers', 'Numbers in order', 'Random numbers'],
      correctAnswer: 'A sequence of numbers that follow a rule'
    },
    {
      id: 'mgp3',
      question: 'What is a mathematical puzzle?',
      options: ['A problem that requires thinking', 'An easy question', 'A simple calculation', 'A basic addition'],
      correctAnswer: 'A problem that requires thinking'
    },
    {
      id: 'mgp4',
      question: 'What is a logic puzzle?',
      options: ['A puzzle that uses reasoning', 'A puzzle with pictures', 'A puzzle with words', 'A puzzle with numbers'],
      correctAnswer: 'A puzzle that uses reasoning'
    },
    {
      id: 'mgp5',
      question: 'What is a brain teaser?',
      options: ['A problem that makes you think hard', 'An easy problem', 'A simple question', 'A basic math problem'],
      correctAnswer: 'A problem that makes you think hard'
    }
  ],
  'localmathstories': [
    {
      id: 'lms1',
      question: 'How do you use math in local stories?',
      options: ['To count things in the story', 'To add numbers', 'To subtract numbers', 'To multiply numbers'],
      correctAnswer: 'To count things in the story'
    },
    {
      id: 'lms2',
      question: 'What can you learn from math stories?',
      options: ['How to solve problems', 'How to add numbers', 'How to subtract numbers', 'How to multiply numbers'],
      correctAnswer: 'How to solve problems'
    },
    {
      id: 'lms3',
      question: 'How do you tell a math story?',
      options: ['Using numbers and problems', 'Using only words', 'Using only pictures', 'Using only numbers'],
      correctAnswer: 'Using numbers and problems'
    },
    {
      id: 'lms4',
      question: 'What makes a good math story?',
      options: ['A clear problem to solve', 'Many numbers', 'Many words', 'Many pictures'],
      correctAnswer: 'A clear problem to solve'
    },
    {
      id: 'lms5',
      question: 'How do you solve problems in math stories?',
      options: ['Step by step', 'All at once', 'Guessing', 'Skipping steps'],
      correctAnswer: 'Step by step'
    }
  ],
  'advancedproblemsolving': [
    {
      id: 'aps1',
      question: 'What is the first step in advanced problem solving?',
      options: ['Understand the problem', 'Write the answer', 'Add numbers', 'Draw pictures'],
      correctAnswer: 'Understand the problem'
    },
    {
      id: 'aps2',
      question: 'What should you do after understanding the problem?',
      options: ['Write the answer', 'Plan your solution', 'Add numbers', 'Draw pictures'],
      correctAnswer: 'Plan your solution'
    },
    {
      id: 'aps3',
      question: 'What should you do after planning?',
      options: ['Write the answer', 'Carry out your plan', 'Add numbers', 'Draw pictures'],
      correctAnswer: 'Carry out your plan'
    },
    {
      id: 'aps4',
      question: 'What should you do after solving?',
      options: ['Forget about it', 'Look back and check', 'Add numbers', 'Draw pictures'],
      correctAnswer: 'Look back and check'
    },
    {
      id: 'aps5',
      question: 'What helps you solve advanced problems?',
      options: ['Working quickly', 'Working systematically', 'Guessing', 'Skipping steps'],
      correctAnswer: 'Working systematically'
    }
  ]
};

const modules = [
  {
    id: 'numbersandplacevalue',
    name: 'Numbers and Place Value',
    lessons: [
      {
        title: 'Understanding Whole Numbers',
        content: (
          <ReactMarkdown>
            {`
# Understanding Whole Numbers

**Objective:** Learn what whole numbers are and how to read and write them.

Whole numbers are numbers like 0, 1, 2, 3, 4, 5, and so on. They do not have fractions or decimals.

**Example:**
- Musa has 15 mangoes from Monday Market.
- Hauwa counts 0 goats in her compound.
- 3.5 is NOT a whole number.

**Practice:**
- How many mangoes does Amina have if she buys 5 at Gamboru Market and gets 3 from her uncle?
- Write the next five whole numbers after 27.
- Which of these are whole numbers: 8, 2.5, 0, 13?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Place Value',
        content: (
          <ReactMarkdown>
            {`
# Place Value

**Objective:** Understand the value of each digit in a number.

Each digit in a number has a place value. For example, in 345:
- 3 is in the hundreds place (so it means 300)
- 4 is in the tens place (so it means 40)
- 5 is in the ones place (so it means 5)

**Example:**
- In 1,204, the 2 is in the hundreds place (so it means 200).

**Practice:**
- What is the value of 7 in 7,321?
- In 5,689, what does the 8 stand for?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'operations',
    name: 'Operations',
    lessons: [
      {
        title: 'Addition and Subtraction',
        content: (
          <ReactMarkdown>
            {`
# Addition and Subtraction

**Objective:** Learn how to add and subtract whole numbers.

Addition means putting numbers together. Subtraction means taking away.

**Example:**
- Aisha buys 23 oranges at Gamboru Market and gets 17 more from her mother. 23 + 17 = 40
- Sani has ₦50 and spends ₦18 on akara. 50 - 18 = 32

**Practice:**
- What is 45 + 29?
- What is 100 - 67?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Multiplication and Division',
        content: (
          <ReactMarkdown>
            {`
# Multiplication and Division

**Objective:** Understand how to multiply and divide numbers.

Multiplication is repeated addition. Division is sharing or grouping.

**Example:**
- 6 × 4 = 24 (6 bags of rice, 4 in each bag)
- 20 ÷ 5 = 4 (20 suya sticks shared among 5 friends)

**Practice:**
- What is 7 × 8?
- What is 56 ÷ 7?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'fractionsanddecimals',
    name: 'Fractions and Decimals',
    lessons: [
      {
        title: 'Introduction to Fractions',
        content: (
          <ReactMarkdown>
            {`
# Introduction to Fractions

**Objective:** Learn what fractions are and how to read them.

A fraction shows a part of a whole. For example, 1/2 means one out of two equal parts.

**Example:**
- 1/4 of a masa (local snack) means one part out of four.
- 3/5 means three parts out of five.

**Practice:**
- Shade 2 out of 4 parts of a rectangle. What fraction is shaded?
- Which is bigger: 1/3 or 1/2?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Decimals',
        content: (
          <ReactMarkdown>
            {`
# Decimals

**Objective:** Understand what decimals are and how to use them.

Decimals are numbers with a dot (.) to show parts of a whole. For example, 0.5 is half.

**Example:**
- 0.25 of a bag of beans.
- 1.75 means one and three-quarters.

**Practice:**
- Write 0.6 as a fraction.
- Which is bigger: 0.7 or 0.09?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'geometry',
    name: 'Geometry',
    lessons: [
      {
        title: '2D Shapes',
        content: (
          <ReactMarkdown>
            {`
# 2D Shapes

**Objective:** Identify and describe two-dimensional shapes.

2D shapes are flat. Examples are:
- Square
- Rectangle
- Triangle
- Circle

**Example:**
- A book cover is a rectangle.
- A clock face is a circle.

**Practice:**
- Name three things in your house that are rectangles.
- How many sides does a triangle have?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Perimeter and Area',
        content: (
          <ReactMarkdown>
            {`
# Perimeter and Area

**Objective:** Learn how to find the perimeter and area of shapes.

- **Perimeter** is the distance around a shape.
- **Area** is the space inside a shape.

**Example:**
- A rectangular farm in Maiduguri with length 5m and width 3m.
  - Perimeter = 5 + 3 + 5 + 3 = 16cm
  - Area = 5 × 3 = 15cm²

**Practice:**
- What is the perimeter of a square with sides of 4cm?
- What is the area of a rectangle with length 6cm and width 2cm?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'measurement',
    name: 'Measurement',
    lessons: [
      {
        title: 'Length, Mass, and Capacity',
        content: (
          <ReactMarkdown>
            {`
# Length, Mass, and Capacity

**Objective:** Understand how to measure length, mass (weight), and capacity (volume).

- **Length** is how long something is (measured in meters, centimeters).
- **Mass** is how heavy something is (measured in kilograms, grams).
- **Capacity** is how much a container can hold (measured in liters, milliliters).

**Example:**
- A pencil is about 15 centimeters long.
- A bag of rice may weigh 5 kilograms.
- A bottle of water may hold 1 liter.

**Practice:**
- Which is heavier: 2kg or 500g?
- Which holds more: a cup (200ml) or a bucket (10L)?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Time',
        content: (
          <ReactMarkdown>
            {`
# Time

**Objective:** Learn how to read clocks and understand time.

We use clocks to know the time. There are 60 minutes in an hour and 24 hours in a day.

**Example:**
- If it is 7:00 in the morning, it is time for breakfast.
- School may start at 8:00am.

**Practice:**
- What time is it 2 hours after 9:00am?
- How many minutes are there in half an hour?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'dataandgraphs',
    name: 'Data and Graphs',
    lessons: [
      {
        title: 'Collecting and Organizing Data',
        content: (
          <ReactMarkdown>
            {`
# Collecting and Organizing Data

**Objective:** Learn how to collect and organize information (data).

Data is information. We can collect data by asking questions or counting things.

**Example:**
- Ask your friends their favorite fruit and make a list.
- Count how many red cars you see on the road.

**Practice:**
- Make a list of the number of boys and girls in your class.
- What is the most common fruit among your friends?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Reading Bar Graphs',
        content: (
          <ReactMarkdown>
            {`
# Reading Bar Graphs

**Objective:** Understand how to read and use bar graphs.

A bar graph shows data using bars. The taller the bar, the more it shows.

**Example:**
- A bar graph can show how many students like apples, bananas, or oranges.

**Practice:**
- If the bar for apples is taller than the bar for oranges, which fruit do more students like?
- Using the data: 5 like apples, 3 like bananas, 7 like oranges, which fruit is the most popular? How would the bar graph look?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'problemsolving',
    name: 'Problem Solving',
    lessons: [
      {
        title: 'Word Problems',
        content: (
          <ReactMarkdown>
            {`
# Word Problems

**Objective:** Practice solving real-life math problems.

Word problems use stories to ask math questions.

**Example:**
- Musa has 12 mangoes from Baga Road. He gives 5 to his friend. How many mangoes does he have left?
  - **Solution:** 12 - 5 = 7 mangoes.

**Practice:**
- Amina has 3 books. She buys 4 more. How many books does she have now?
- There are 20 students in a class. 8 are boys. How many are girls?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Math in Everyday Life',
        content: (
          <ReactMarkdown>
            {`
# Math in Everyday Life

**Objective:** See how math is useful in daily activities.

We use math when shopping, cooking, traveling, and playing games.

**Example:**
- If you buy 2 oranges for ₦50 each, how much do you pay? 2 × 50 = ₦100
- If a bus leaves at 3:00pm and arrives at 5:00pm, how long is the journey? 2 hours.

**Practice:**
- If you have ₦200 and spend ₦120, how much is left?
- If a recipe needs 3 cups of water and you have 1 cup, how many more do you need?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'advancedoperations',
    name: 'Advanced Operations',
    lessons: [
      {
        title: 'Order of Operations (BODMAS)',
        content: (
          <ReactMarkdown>
            {`
# Order of Operations (BODMAS)

**Objective:** Learn the correct order to solve math problems with more than one operation.

BODMAS stands for Brackets, Orders (powers), Division, Multiplication, Addition, Subtraction. Always solve in this order.

**Example:**
- 2 + 3 × 4 = 2 + 12 = 14 (not 20!)
- (2 + 3) × 4 = 5 × 4 = 20

**Practice:**
- What is 5 + 2 × 6?
- Solve: (8 - 3) × 2
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Factors and Multiples',
        content: (
          <ReactMarkdown>
            {`
# Factors and Multiples

**Objective:** Understand what factors and multiples are.

A factor divides a number exactly. A multiple is a number you get by multiplying.

**Example:**
- Factors of 12: 1, 2, 3, 4, 6, 12
- Multiples of 4: 4, 8, 12, 16, ...

**Practice:**
- List all factors of 18.
- What are the first five multiples of 7?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Prime Numbers',
        content: (
          <ReactMarkdown>
            {`
# Prime Numbers

**Objective:** Learn what prime numbers are.

A prime number has only two factors: 1 and itself.

**Example:**
- 2, 3, 5, 7, 11 are prime numbers.
- 4 is not prime (factors: 1, 2, 4)

**Practice:**
- Is 13 a prime number?
- List all prime numbers between 10 and 20.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'fractionsdecimalsadvanced',
    name: 'Fractions & Decimals (Advanced)',
    lessons: [
      {
        title: 'Adding and Subtracting Fractions',
        content: (
          <ReactMarkdown>
            {`
# Adding and Subtracting Fractions

**Objective:** Learn how to add and subtract fractions.

To add or subtract, the denominators (bottom numbers) must be the same.

**Example:**
- 1/4 + 2/4 = 3/4
- 3/5 - 1/5 = 2/5

**Practice:**
- What is 2/7 + 3/7?
- What is 5/8 - 2/8?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Comparing Decimals',
        content: (
          <ReactMarkdown>
            {`
# Comparing Decimals

**Objective:** Learn how to compare decimal numbers.

Look at the digits from left to right. The bigger digit in the first different place is greater.

**Example:**
- 0.56 > 0.49
- 0.7 < 0.75

**Practice:**
- Which is bigger: 0.82 or 0.8?
- Which is smaller: 0.35 or 0.53?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Converting Fractions and Decimals',
        content: (
          <ReactMarkdown>
            {`
# Converting Fractions and Decimals

**Objective:** Learn how to change fractions to decimals and decimals to fractions.

Divide the top by the bottom to get a decimal. Multiply the decimal by 10, 100, etc. to get a fraction.

**Example:**
- 1/2 = 0.5
- 0.25 = 1/4

**Practice:**
- Write 3/4 as a decimal.
- Write 0.6 as a fraction.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'geometryadvanced',
    name: 'Geometry (Advanced)',
    lessons: [
      {
        title: '3D Shapes',
        content: (
          <ReactMarkdown>
            {`
# 3D Shapes

**Objective:** Identify and describe three-dimensional shapes.

3D shapes are solid. Examples are:
- Cube
- Sphere
- Cylinder
- Cone

**Example:**
- A dice is a cube.
- A ball is a sphere.

**Practice:**
- Name two things in your house that are cylinders.
- How many faces does a cube have?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Symmetry',
        content: (
          <ReactMarkdown>
            {`
# Symmetry

**Objective:** Understand what symmetry means in shapes.

A shape is symmetrical if it can be folded into two equal parts.

**Example:**
- A square has 4 lines of symmetry.
- A heart shape is symmetrical.

**Practice:**
- Draw a line of symmetry on a rectangle (describe it).
- Is a triangle always symmetrical?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Angles and Measuring',
        content: (
          <ReactMarkdown>
            {`
# Angles and Measuring

**Objective:** Learn about angles and how to measure them.

An angle is made when two lines meet. We measure angles in degrees (°).

**Example:**
- A right angle is 90°.
- A straight line is 180°.

**Practice:**
- Is 45° a right angle?
- What is the angle of a straight line?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Coordinate Plane',
        content: (
          <ReactMarkdown>
            {`
# Coordinate Plane

**Objective:** Learn about the coordinate plane and plotting points.

The coordinate plane has an x-axis (sideways) and y-axis (up and down). Points are written as (x, y).

**Example:**
- (2, 3) means 2 steps right, 3 steps up.

**Practice:**
- What are the coordinates of a point 4 steps right and 1 step up?
- Plot (0, 0) on the plane (describe where it is).
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'measurement2',
    name: 'Measurement',
    lessons: [
      {
        title: 'Units and Conversions',
        content: (
          <ReactMarkdown>
            {`
# Units and Conversions

**Objective:** Learn about units of length, mass, volume, and how to convert them.

Common units:
- Length: meter (m), centimeter (cm), kilometer (km)
- Mass: gram (g), kilogram (kg)
- Volume: liter (L), milliliter (mL)

To convert, multiply or divide by 10, 100, or 1000.

**Example:**
- 1 meter = 100 centimeters
- 1 kilogram = 1000 grams

**Practice:**
- How many centimeters in 2 meters?
- How many grams in 3 kilograms?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Time and Temperature',
        content: (
          <ReactMarkdown>
            {`
# Time and Temperature

**Objective:** Learn to read time and measure temperature.

Time is measured in seconds, minutes, and hours. Temperature is measured in degrees Celsius (°C).

**Example:**
- 60 seconds = 1 minute
- Water boils at 100°C

**Practice:**
- How many minutes in 2 hours?
- What is the normal body temperature in °C?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'percentagesandratios',
    name: 'Percentages and Ratios',
    lessons: [
      {
        title: 'Introduction to Percentages',
        content: (
          <ReactMarkdown>
            {`
# Introduction to Percentages

**Objective:** Learn what percentages are and how to find them.

Percent means "out of 100". 50% means 50 out of 100.

**Example:**
- 25% of 40 = 10
- 10% of 200 = 20

**Practice:**
- What is 20% of 50?
- What is 75% of 80?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Simple Ratios',
        content: (
          <ReactMarkdown>
            {`
# Simple Ratios

**Objective:** Understand and use ratios.

A ratio compares two numbers. 2:3 means 2 parts to 3 parts.

**Example:**
- If there are 2 boys and 3 girls, the ratio is 2:3.

**Practice:**
- What is the ratio of 4 apples to 6 oranges?
- If a class has 10 boys and 15 girls, what is the ratio of boys to girls?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'algebrabasics',
    name: 'Algebra Basics',
    lessons: [
      {
        title: 'Simple Expressions',
        content: (
          <ReactMarkdown>
            {`
# Simple Expressions

**Objective:** Learn to write and understand simple algebraic expressions.

An expression uses letters for unknown numbers. For example, x + 3.

**Example:**
- If x = 5, then x + 3 = 8

**Practice:**
- If y = 2, what is y + 7?
- Write an expression for "a number plus 6".
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Solving for Unknowns',
        content: (
          <ReactMarkdown>
            {`
# Solving for Unknowns

**Objective:** Learn to find the value of an unknown in a simple equation.

To solve, find the number that makes the equation true.

**Example:**
- x + 4 = 10. What is x? (x = 6)

**Practice:**
- y - 3 = 7. What is y?
- a + 5 = 12. What is a?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Patterns and Sequences',
        content: (
          <ReactMarkdown>
            {`
# Patterns and Sequences

**Objective:** Recognize and continue patterns and sequences.

A sequence is a list of numbers in order. Patterns repeat in a certain way.

**Example:**
- 2, 4, 6, 8, ... (add 2 each time)
- 1, 3, 6, 10, ... (add 2, then 3, then 4, ...)

**Practice:**
- What comes next: 5, 10, 15, ...?
- What is the pattern: 1, 4, 9, 16, ...?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'datahandlingadvanced',
    name: 'Data Handling (Advanced)',
    lessons: [
      {
        title: 'Mean, Median, and Mode',
        content: (
          <ReactMarkdown>
            {`
# Mean, Median, and Mode

**Objective:** Learn how to find the mean, median, and mode of a set of numbers.

- **Mean** is the average (add all, divide by how many).
- **Median** is the middle value.
- **Mode** is the number that appears most.

**Example:**
- For 2, 4, 4, 6, 8:
  - Mean: (2+4+4+6+8)/5 = 24/5 = 4.8
  - Median: 4
  - Mode: 4

**Practice:**
- Find the mean of 3, 7, 8, 10.
- What is the mode of 5, 5, 6, 7, 8?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Simple Probability',
        content: (
          <ReactMarkdown>
            {`
# Simple Probability

**Objective:** Understand the basics of probability.

Probability tells us how likely something is to happen. It is a number between 0 (impossible) and 1 (certain).

**Example:**
- The probability of getting heads when tossing a coin is 1/2.
- The probability of rolling a 3 on a dice is 1/6.

**Practice:**
- What is the probability of picking a red ball from a bag with 2 red and 3 blue balls?
- Is it certain, likely, or impossible to see a lion in your classroom?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'financialliteracy',
    name: 'Financial Literacy',
    lessons: [
      {
        title: 'Money and Budgeting',
        content: (
          <ReactMarkdown>
            {`
# Money and Budgeting

**Objective:** Learn about money, saving, and making a simple budget.

Money is what we use to buy things. A budget helps you plan how to spend and save.

**Example:**
- If you have ₦500 and want to buy a book for ₦300 at Monday Market, you will have ₦200 left.
- If you save ₦50 every week from your pocket money, how much after 4 weeks? ₦200

**Practice:**
- If you get ₦100 every day for 5 days, how much do you have?
- If you spend ₦250 from ₦600, how much is left?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Simple Interest',
        content: (
          <ReactMarkdown>
            {`
# Simple Interest

**Objective:** Learn what interest is and how to calculate simple interest.

Interest is extra money you earn or pay when you save or borrow money.

**Example:**
- If you save ₦1,000 at 10% interest for 1 year in a Maiduguri microfinance bank, you earn ₦100.
- Simple Interest = Principal × Rate × Time ÷ 100

**Practice:**
- What is the interest on ₦2,000 at 5% for 2 years?
- If you borrow ₦500 at 8% for 1 year, how much interest do you pay?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'advancedwordproblems',
    name: 'Advanced Word Problems',
    lessons: [
      {
        title: 'Multi-step Problems',
        content: (
          <ReactMarkdown>
            {`
# Multi-step Problems

**Objective:** Solve problems that need more than one step, using local Maiduguri scenarios.

**Example:**
- Musa buys 3 bags of rice at ₦8,000 each from Monday Market. He sells each bag for ₦9,000. How much profit does he make in total?
- Aisha leaves home at 7:30am and reaches school at 8:10am. How long is her journey?

**Practice:**
- Sani buys 5 mangoes for ₦50 each and sells them for ₦70 each. What is his total profit?
- Hauwa spends ₦200 on zobo and ₦150 on akara. If she has ₦500, how much is left after shopping?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Problems with Money, Time, and Measurement',
        content: (
          <ReactMarkdown>
            {`
# Problems with Money, Time, and Measurement

**Objective:** Solve real-life problems involving money, time, and measurement.

**Example:**
- If a bus from Gamboru Market to Baga Road takes 45 minutes and leaves at 2:15pm, what time does it arrive?
- A water tank holds 120 liters. If 35 liters are used, how much is left?

**Practice:**
- If you buy 2 loaves of bread at ₦120 each and 1 bottle of zobo for ₦80, how much do you spend?
- If a lesson starts at 10:00am and ends at 11:30am, how long is the lesson?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'patternssequencesadvanced',
    name: 'Patterns & Sequences (Advanced)',
    lessons: [
      {
        title: 'Arithmetic Sequences',
        content: (
          <ReactMarkdown>
            {`
# Arithmetic Sequences

**Objective:** Recognize and continue arithmetic sequences (adding the same number each time).

**Example:**
- 5, 8, 11, 14, ... (add 3 each time)
- 20, 17, 14, ... (subtract 3 each time)

**Practice:**
- What comes next: 7, 12, 17, ...?
- What is the 6th term in the sequence: 2, 4, 6, ...?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Geometric Sequences',
        content: (
          <ReactMarkdown>
            {`
# Geometric Sequences

**Objective:** Recognize and continue geometric sequences (multiply or divide each time).

**Example:**
- 2, 4, 8, 16, ... (multiply by 2 each time)
- 81, 27, 9, 3, ... (divide by 3 each time)

**Practice:**
- What comes next: 3, 6, 12, ...?
- What is the 5th term in the sequence: 1, 2, 4, ...?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Real-life Patterns',
        content: (
          <ReactMarkdown>
            {`
# Real-life Patterns

**Objective:** Find patterns in everyday life in Maiduguri.

**Example:**
- Market days: Monday, Wednesday, Friday (every 2 days)
- Rainfall increases from May to August, then decreases

**Practice:**
- If market day is every 3 days, what day is the next market after Tuesday?
- What pattern do you see in the number of students attending school each week?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'geometrymoretopics',
    name: 'Geometry (More Topics)',
    lessons: [
      {
        title: 'Perimeter and Area of Triangles and Circles',
        content: (
          <ReactMarkdown>
            {`
# Perimeter and Area of Triangles and Circles

**Objective:** Find the perimeter and area of triangles and circles.

**Example:**
- A triangular farm in Maiduguri has sides 5m, 6m, and 7m. Perimeter = 5 + 6 + 7 = 18m
- A circular well has a radius of 2m. Area = π × r² = 3.14 × 2 × 2 = 12.56m²

**Practice:**
- What is the perimeter of a triangle with sides 3m, 4m, and 5m?
- What is the area of a circle with radius 3m? (Use π = 3.14)
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Volume of Cubes and Cuboids',
        content: (
          <ReactMarkdown>
            {`
# Volume of Cubes and Cuboids

**Objective:** Find the volume of cubes and cuboids (boxes).

**Example:**
- A water tank in Maiduguri is a cuboid: length 2m, width 1m, height 1m. Volume = 2 × 1 × 1 = 2m³
- A cube with side 3m: Volume = 3 × 3 × 3 = 27m³

**Practice:**
- What is the volume of a cuboid with length 4m, width 2m, height 1m?
- What is the volume of a cube with side 5m?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Real-life Geometry',
        content: (
          <ReactMarkdown>
            {`
# Real-life Geometry

**Objective:** Use geometry to solve real-life problems in Maiduguri.

**Example:**
- Calculating the area of a farm to know how much seed to buy
- Measuring the volume of a water tank to know how much water it holds

**Practice:**
- If a rectangular field is 20m long and 10m wide, what is its area?
- If a cylindrical water drum has a radius of 0.5m and height 1m, what is its volume? (Use π = 3.14)
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'measurementadvanced',
    name: 'Measurement (Advanced)',
    lessons: [
      {
        title: 'Reading Scales',
        content: (
          <ReactMarkdown>
            {`
# Reading Scales

**Objective:** Learn to read weighing and measuring scales.

**Example:**
- Reading the weight of beans on a market scale
- Measuring 500mL of zobo using a measuring cup

**Practice:**
- If the scale shows 2.5kg, how many grams is that?
- If you pour 250mL of water into a 1L bottle, how much space is left?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Estimation and Rounding',
        content: (
          <ReactMarkdown>
            {`
# Estimation and Rounding

**Objective:** Estimate and round numbers in real-life situations.

**Example:**
- Estimating the number of people at the market
- Rounding ₦487 to the nearest hundred (₦500)

**Practice:**
- Round 1,249 to the nearest ten and hundred
- Estimate the total cost if you buy 3 items at about ₦90 each
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Time Intervals',
        content: (
          <ReactMarkdown>
            {`
# Time Intervals

**Objective:** Calculate time intervals using local examples (bus schedules, prayer times).

**Example:**
- If Asr prayer is at 4:00pm and Maghrib is at 6:30pm, how much time is between them?
- If a bus leaves at 9:15am and arrives at 10:00am, how long is the journey?

**Practice:**
- If a lesson starts at 8:30am and ends at 10:00am, how long is the lesson?
- If you start cooking at 5:00pm and finish at 5:45pm, how many minutes did you cook?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'datahandlingmore',
    name: 'Data Handling (More)',
    lessons: [
      {
        title: 'Interpreting Tables and Charts',
        content: (
          <ReactMarkdown>
            {`
# Interpreting Tables and Charts

**Objective:** Read and understand information from tables and charts.

**Example:**
- Table showing number of students in each class
- Chart showing rainfall in Maiduguri each month

**Practice:**
- If a table shows 20 boys and 25 girls in a class, how many students in total?
- If a chart shows 50mm of rain in June and 100mm in July, which month had more rain?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Making and Reading Pictograms',
        content: (
          <ReactMarkdown>
            {`
# Making and Reading Pictograms

**Objective:** Use pictograms to show and read data.

**Example:**
- Each picture of a mango stands for 5 mangoes sold at the market
- 4 pictures = 20 mangoes

**Practice:**
- If 3 pictures of a book stand for 15 books, how many books does each picture show?
- If 6 pictures of a goat stand for 30 goats, how many goats is that in total?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Surveys and Questionnaires',
        content: (
          <ReactMarkdown>
            {`
# Surveys and Questionnaires

**Objective:** Collect and use data from surveys in school or market.

**Example:**
- Asking classmates their favorite food
- Surveying how many people use bicycles to school

**Practice:**
- Make a survey to find out the most popular snack in your class
- How many people in your family use a mobile phone?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'financialliteracyadvanced',
    name: 'Financial Literacy (Advanced)',
    lessons: [
      {
        title: 'Planning a Simple Business',
        content: (
          <ReactMarkdown>
            {`
# Planning a Simple Business

**Objective:** Learn how to plan a small business (buying and selling at the market).

**Example:**
- Buying 10 loaves of bread at ₦100 each, selling at ₦120 each. Profit = ₦20 per loaf
- Planning how much to spend and how much to save

**Practice:**
- If you buy 5 bottles of zobo at ₦80 each and sell at ₦100 each, what is your total profit?
- If you want to save ₦500 for a new bag, how much must you save each week for 5 weeks?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Profit and Loss',
        content: (
          <ReactMarkdown>
            {`
# Profit and Loss

**Objective:** Understand profit and loss in buying and selling.

**Example:**
- If you buy a shirt for ₦1,000 and sell for ₦1,200, profit = ₦200
- If you buy a book for ₦500 and sell for ₦400, loss = ₦100

**Practice:**
- If you buy 3 mangoes for ₦60 and sell for ₦90, what is your profit?
- If you buy a pen for ₦50 and sell for ₦40, what is your loss?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Saving for Goals',
        content: (
          <ReactMarkdown>
            {`
# Saving for Goals

**Objective:** Learn how to save money for something you want.

**Example:**
- Saving ₦100 every week to buy a school bag
- Saving ₦50 from your pocket money to buy a book

**Practice:**
- If you want to buy a pair of shoes for ₦2,000 and save ₦250 each week, how many weeks will it take?
- If you save ₦60 every day, how much will you have after 10 days?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'algebramore',
    name: 'Algebra (More)',
    lessons: [
      {
        title: 'Simple Equations with Two Steps',
        content: (
          <ReactMarkdown>
            {`
# Simple Equations with Two Steps

**Objective:** Solve equations that need two steps.

**Example:**
- 2x + 3 = 11. First subtract 3, then divide by 2. x = 4
- a/2 + 5 = 9. First subtract 5, then multiply by 2. a = 8

**Practice:**
- Solve: 3y - 4 = 8
- Solve: z/5 + 2 = 6
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Using Formulas',
        content: (
          <ReactMarkdown>
            {`
# Using Formulas

**Objective:** Use formulas to solve problems (area, perimeter, interest).

**Example:**
- Area of rectangle = length × width
- Simple Interest = Principal × Rate × Time ÷ 100

**Practice:**
- What is the area of a rectangle 8m by 3m?
- What is the simple interest on ₦2,000 at 5% for 2 years?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Word Problems with Unknowns',
        content: (
          <ReactMarkdown>
            {`
# Word Problems with Unknowns

**Objective:** Solve word problems that use algebra (unknowns).

**Example:**
- Musa and Amina have the same amount of money. If Musa gives ₦200 to Amina, Amina will have ₦1,000. How much did each have at first?
- If 3x = 15, what is x?

**Practice:**
- If Sani has x mangoes and gives 5 to Hauwa, he has 10 left. What is x?
- If 2y + 4 = 18, what is y?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'everydaymaths',
    name: 'Everyday Maths',
    lessons: [
      {
        title: 'Cooking and Measuring Ingredients',
        content: (
          <ReactMarkdown>
            {`
# Cooking and Measuring Ingredients

**Objective:** Use maths in cooking and measuring.

**Example:**
- Measuring 2 cups of rice to cook tuwo
- Dividing a pot of soup among 5 people

**Practice:**
- If you need 3 cups of water for rice and have 1 cup, how many more do you need?
- If you share 12 pieces of meat among 4 people, how many does each get?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Shopping: Discounts and Best Buys',
        content: (
          <ReactMarkdown>
            {`
# Shopping: Discounts and Best Buys

**Objective:** Use maths to find the best deals when shopping.

**Example:**
- If a shirt costs ₦2,000 but is 10% off, new price = ₦1,800
- Comparing prices: 2 loaves for ₦250 or 1 loaf for ₦140?

**Practice:**
- If a bag costs ₦1,500 and is 20% off, what is the new price?
- Which is cheaper: 3 pens for ₦120 or 1 pen for ₦45?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Transport: Distance and Fare Calculation',
        content: (
          <ReactMarkdown>
            {`
# Transport: Distance and Fare Calculation

**Objective:** Use maths to calculate distance and transport fares.

**Example:**
- If a bus travels 60km in 2 hours, speed = 30km/h
- If fare is ₦50 per km, what is the fare for 8km? ₦400

**Practice:**
- If a keke ride is 5km and costs ₦40 per km, what is the total fare?
- If you travel 12km in 30 minutes, what is your speed in km/h?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'mathinmaidugurimarkets',
    name: 'Math in Maiduguri Markets',
    lessons: [
      {
        title: 'Buying and Selling in Monday Market',
        content: (
          <ReactMarkdown>
            {`
# Buying and Selling in Monday Market

**Objective:** Learn how math is used in Maiduguri's biggest market.

In Monday Market, people use math every day. They count money, measure rice, and give change.

**Example:**
- If you buy 3 mangoes for ₦50 each, how much do you pay?
- If you give ₦200 and the item costs ₦120, how much change should you get?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Measuring Local Foods',
        content: (
          <ReactMarkdown>
            {`
# Measuring Local Foods

**Objective:** Learn about measuring and weighing foods in Maiduguri.

Vendors use scales to weigh beans, rice, and groundnuts. They use cups, tins, and bags.

**Example:**
- A tin of beans weighs 500g. How many tins make 2kg?
- If a bag of rice is 50kg, how many 5kg portions can you sell?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'mathinbornohistory',
    name: 'Math in Borno History',
    lessons: [
      {
        title: 'Counting in Kanuri Culture',
        content: (
          <ReactMarkdown>
            {`
# Counting in Kanuri Culture

**Objective:** Learn how people in Borno have used math for centuries.

Kanuri traders counted goods, measured cloth, and calculated prices in the old Maiduguri markets.

**Example:**
- If a trader had 10 rolls of cloth and sold 3, how many are left?
- If a camel can carry 100kg and you have 250kg of millet, how many trips are needed?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Math in Local Festivals',
        content: (
          <ReactMarkdown>
            {`
# Math in Local Festivals

**Objective:** See how math is used in Borno's festivals.

During Eid, people share food. If a family has 12 guests and 36 pieces of meat, how many pieces does each guest get?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'mathgamesandpuzzles',
    name: 'Math Games and Puzzles',
    lessons: [
      {
        title: 'Traditional Math Games',
        content: (
          <ReactMarkdown>
            {`
# Traditional Math Games

**Objective:** Play games that use math, just like children in Maiduguri.

Children play games like "Ayo" (a counting game with seeds or stones) and "Ten-Ten" (a clapping and counting game).

**Example:**
- In Ayo, if you have 4 seeds in each of 6 holes, how many seeds do you have in total?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Math Riddles',
        content: (
          <ReactMarkdown>
            {`
# Math Riddles

**Objective:** Solve fun math riddles from Borno.

Riddle: I am a number. If you add 5 to me, you get 12. What number am I?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'localmathstories',
    name: 'Local Math Stories',
    lessons: [
      {
        title: 'A Market Day Story',
        content: (
          <ReactMarkdown>
            {`
# A Market Day Story

**Objective:** Read a story about using math in Maiduguri.

Fatima goes to the market with ₦500. She buys oranges for ₦200 and groundnuts for ₦150. How much does she have left?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Math in the Farm',
        content: (
          <ReactMarkdown>
            {`
# Math in the Farm

**Objective:** See how farmers use math in Borno.

A farmer plants 5 rows of maize with 8 plants in each row. How many maize plants are there in total?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'advancedproblemsolving',
    name: 'Advanced Problem Solving',
    lessons: [
      {
        title: 'Multi-Step Word Problems',
        content: (
          <ReactMarkdown>
            {`
# Multi-Step Word Problems

**Objective:** Solve challenging problems using Maiduguri scenarios.

Aisha buys 3 books at ₦120 each and 2 pens at ₦50 each. How much does she spend in total?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Math for Everyday Life',
        content: (
          <ReactMarkdown>
            {`
# Math for Everyday Life

**Objective:** Use math in real Maiduguri situations.

If a keke ride costs ₦70 per person and 5 friends share the ride, how much do they pay together?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
];

export { modules };

const moduleList = modules.map((m) => ({ emoji: '🔢', name: m.name }));

export default function MathSubject() {
  const [currentModuleIdx, setCurrentModuleIdx] = useState(0);
  const [currentLessonIdx, setCurrentLessonIdx] = useState(0);
  const [showAssessment, setShowAssessment] = useState(false);
  const [assessmentAnswers, setAssessmentAnswers] = useState({});
  const [assessmentScore, setAssessmentScore] = useState(0);
  const [showAssessmentResults, setShowAssessmentResults] = useState(false);
  const [completedModules, setCompletedModules] = useState(new Set());
  const navigate = useNavigate();
  
  // Find the module index in modules[] that matches the sidebar order
  const getModuleIdxByName = (name) => modules.findIndex(m => m.name === name);

  const currentModule = modules[currentModuleIdx];
  const currentLesson = currentModule.lessons[currentLessonIdx];
  const totalLessons = modules.reduce((sum, m) => sum + m.lessons.length, 0);
  const completedLessons = modules.slice(0, currentModuleIdx).reduce((sum, m) => sum + m.lessons.length, 0) + currentLessonIdx;
  const progress = Math.round((completedLessons / totalLessons) * 100);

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

  // Handle next button click - automatically unlock next module
  const handleNextClick = () => {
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

  // Handle assessment answer
  const handleAssessmentAnswer = (questionId, answer) => {
    setAssessmentAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  // Submit assessment
  const handleAssessmentSubmit = () => {
    const currentModuleId = currentModule.name.toLowerCase().replace(/\s+/g, '');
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
    setCompletedModules(prev => new Set([...prev, currentModule.name.toLowerCase().replace(/\s+/g, '')]));
    
    // If this isn't the last module, automatically unlock the next one
    if (currentModuleIdx < modules.length - 1) {
      const nextModuleIdx = currentModuleIdx + 1;
      const nextModule = modules[nextModuleIdx];
      if (nextModule && !completedModules.has(nextModule.name.toLowerCase().replace(/\s+/g, ''))) {
        setCompletedModules(prev => new Set([...prev, nextModule.name.toLowerCase().replace(/\s+/g, '')]));
      }
    }
    
    resetAssessment();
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
              <span className="text-xs font-bold text-white">🔢</span>
        </div>
          </div>
          <div className="text-center">
            <h2 className="text-2xl font-black text-gray-900 mb-1">Mathematics</h2>
            <p className="text-sm text-gray-500 font-medium">Master the language of numbers</p>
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
              <span className="text-5xl">🔢</span>
              Welcome to Maths Learning!
            </h1>
            <p className="text-xl font-semibold text-green-100">Explore numbers, shapes, and fun activities. Maths is everywhere—let's discover it together!</p>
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
            Mathematics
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
                {moduleAssessments[currentModule.name.toLowerCase().replace(/\s+/g, '')]?.map((question, idx) => (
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