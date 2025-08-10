import React, { useState } from "react";
import ReactMarkdown from 'react-markdown';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { UserCircle, CheckCircle, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Assessment questions for each module
const moduleAssessments = {
  livingthingsandtheirenvironment: [
    {
      id: 'l1',
      question: 'Which of these is a living thing?',
      options: ['Rock', 'Tree', 'Water', 'Air'],
      correctAnswer: 'Tree'
    },
    {
      id: 'l2',
      question: 'What do plants provide for us to breathe?',
      options: ['Carbon dioxide', 'Oxygen', 'Nitrogen', 'Water'],
      correctAnswer: 'Oxygen'
    },
    {
      id: 'l3',
      question: 'Which of these is a non-living thing?',
      options: ['Goat', 'Mango tree', 'River', 'Grass'],
      correctAnswer: 'River'
    },
    {
      id: 'l4',
      question: 'What do plants do to prevent soil erosion?',
      options: ['Hold soil with roots', 'Make soil wet', 'Cover soil with leaves', 'Move soil around'],
      correctAnswer: 'Hold soil with roots'
    },
    {
      id: 'l5',
      question: 'Which of these is part of the natural environment?',
      options: ['Monday Market', 'Lake Chad', 'Roads', 'Buildings'],
      correctAnswer: 'Lake Chad'
    }
  ],
  thehumanbody: [
    {
      id: 'h1',
      question: 'Which part of the body contains the brain?',
      options: ['Chest', 'Head', 'Arms', 'Legs'],
      correctAnswer: 'Head'
    },
    {
      id: 'h2',
      question: 'How many senses do humans have?',
      options: ['3', '4', '5', '6'],
      correctAnswer: '5'
    },
    {
      id: 'h3',
      question: 'Which sense do we use to taste food?',
      options: ['Eyes', 'Ears', 'Tongue', 'Nose'],
      correctAnswer: 'Tongue'
    },
    {
      id: 'h4',
      question: 'Where are the heart and lungs located?',
      options: ['Head', 'Chest', 'Arms', 'Legs'],
      correctAnswer: 'Chest'
    },
    {
      id: 'h5',
      question: 'Which sense do we use to hear sounds?',
      options: ['Eyes', 'Ears', 'Skin', 'Nose'],
      correctAnswer: 'Ears'
    }
  ],
  materialsandtheirproperties: [
    {
      id: 'm1',
      question: 'Which material is hard and strong?',
      options: ['Water', 'Wood', 'Air', 'Sand'],
      correctAnswer: 'Wood'
    },
    {
      id: 'm2',
      question: 'What happens to ice when it gets warm?',
      options: ['It gets harder', 'It melts into water', 'It disappears', 'It gets colder'],
      correctAnswer: 'It melts into water'
    },
    {
      id: 'm3',
      question: 'Which material can you see through?',
      options: ['Wood', 'Glass', 'Metal', 'Stone'],
      correctAnswer: 'Glass'
    },
    {
      id: 'm4',
      question: 'What is the main property of water?',
      options: ['It is hard', 'It is wet', 'It is dry', 'It is solid'],
      correctAnswer: 'It is wet'
    },
    {
      id: 'm5',
      question: 'Which material is used to make clothes?',
      options: ['Metal', 'Wood', 'Fabric', 'Stone'],
      correctAnswer: 'Fabric'
    }
  ],
  energy: [
    {
      id: 'e1',
      question: 'What type of energy comes from the sun?',
      options: ['Solar energy', 'Wind energy', 'Water energy', 'Sound energy'],
      correctAnswer: 'Solar energy'
    },
    {
      id: 'e2',
      question: 'What do plants use sunlight for?',
      options: ['To grow', 'To make food', 'To stay warm', 'All of these'],
      correctAnswer: 'All of these'
    },
    {
      id: 'e3',
      question: 'Which of these uses electricity?',
      options: ['A rock', 'A light bulb', 'A tree', 'Water'],
      correctAnswer: 'A light bulb'
    },
    {
      id: 'e4',
      question: 'What happens when you rub your hands together?',
      options: ['They get cold', 'They get warm', 'They get wet', 'Nothing happens'],
      correctAnswer: 'They get warm'
    },
    {
      id: 'e5',
      question: 'Which energy source is renewable?',
      options: ['Coal', 'Oil', 'Sunlight', 'Gas'],
      correctAnswer: 'Sunlight'
    }
  ],
  technology: [
    {
      id: 't1',
      question: 'What is technology?',
      options: ['Only computers', 'Tools and machines that help us', 'Only phones', 'Only cars'],
      correctAnswer: 'Tools and machines that help us'
    },
    {
      id: 't2',
      question: 'Which of these is a simple machine?',
      options: ['A computer', 'A lever', 'A phone', 'A car'],
      correctAnswer: 'A lever'
    },
    {
      id: 't3',
      question: 'What do we use to communicate over long distances?',
      options: ['Only letters', 'Only phones', 'Many different tools', 'Only computers'],
      correctAnswer: 'Many different tools'
    },
    {
      id: 't4',
      question: 'Which technology helps us cook food?',
      options: ['A car', 'A stove', 'A phone', 'A computer'],
      correctAnswer: 'A stove'
    },
    {
      id: 't5',
      question: 'What is the main purpose of technology?',
      options: ['To make things harder', 'To make life easier', 'To waste time', 'To cause problems'],
      correctAnswer: 'To make life easier'
    }
  ],
  healthandsafety: [
    {
      id: 'hs1',
      question: 'Why is it important to wash your hands?',
      options: ['To waste water', 'To prevent germs', 'To make them look nice', 'To waste soap'],
      correctAnswer: 'To prevent germs'
    },
    {
      id: 'hs2',
      question: 'What should you do before eating?',
      options: ['Wash your hands', 'Run around', 'Watch TV', 'Sleep'],
      correctAnswer: 'Wash your hands'
    },
    {
      id: 'hs3',
      question: 'What is the best way to stay healthy?',
      options: ['Eat only junk food', 'Exercise and eat healthy food', 'Never exercise', 'Stay inside all day'],
      correctAnswer: 'Exercise and eat healthy food'
    },
    {
      id: 'hs4',
      question: 'What should you do if you get a cut?',
      options: ['Ignore it', 'Clean it and cover it', 'Rub dirt on it', 'Leave it open'],
      correctAnswer: 'Clean it and cover it'
    },
    {
      id: 'hs5',
      question: 'Why is clean water important?',
      options: ['It looks nice', 'It prevents diseases', 'It tastes better', 'It is cheaper'],
      correctAnswer: 'It prevents diseases'
    }
  ],
  localplantsanimals: [
    {
      id: 'lpa1',
      question: 'Which animal is commonly found in Borno State?',
      options: ['Lion', 'Camel', 'Elephant', 'Giraffe'],
      correctAnswer: 'Camel'
    },
    {
      id: 'lpa2',
      question: 'What type of plant grows well in the dry climate of Borno?',
      options: ['Banana tree', 'Date palm', 'Coconut tree', 'Mango tree'],
      correctAnswer: 'Date palm'
    },
    {
      id: 'lpa3',
      question: 'Which of these animals is used for transportation in Borno?',
      options: ['Horse', 'Donkey', 'Camel', 'All of the above'],
      correctAnswer: 'All of the above'
    },
    {
      id: 'lpa4',
      question: 'What do local plants provide for the community?',
      options: ['Only food', 'Only medicine', 'Food, medicine, and materials', 'Only materials'],
      correctAnswer: 'Food, medicine, and materials'
    },
    {
      id: 'lpa5',
      question: 'Which plant is used for making traditional medicine in Borno?',
      options: ['Neem tree', 'Baobab tree', 'Both', 'Neither'],
      correctAnswer: 'Both'
    }
  ],
  maiduguriweatherclimate: [
    {
      id: 'mwc1',
      question: 'What is the main climate type in Maiduguri?',
      options: ['Tropical rainforest', 'Desert', 'Sahel', 'Mediterranean'],
      correctAnswer: 'Sahel'
    },
    {
      id: 'mwc2',
      question: 'When does the rainy season typically occur in Maiduguri?',
      options: ['January to March', 'April to October', 'November to December', 'All year round'],
      correctAnswer: 'April to October'
    },
    {
      id: 'mwc3',
      question: 'What is the harmattan season?',
      options: ['Rainy season', 'Dry, dusty wind season', 'Cold season', 'Hot season'],
      correctAnswer: 'Dry, dusty wind season'
    },
    {
      id: 'mwc4',
      question: 'How does the weather affect farming in Borno?',
      options: ['It has no effect', 'It determines planting and harvesting times', 'It only affects animals', 'It only affects plants'],
      correctAnswer: 'It determines planting and harvesting times'
    },
    {
      id: 'mwc5',
      question: 'What weather condition is common during harmattan?',
      options: ['Heavy rain', 'Strong winds and dust', 'Snow', 'Fog'],
      correctAnswer: 'Strong winds and dust'
    }
  ],
  scienceinthemarket: [
    {
      id: 'sim1',
      question: 'What scientific principle is used in weighing goods at the market?',
      options: ['Gravity', 'Magnetism', 'Electricity', 'Sound'],
      correctAnswer: 'Gravity'
    },
    {
      id: 'sim2',
      question: 'How do traders preserve food items in the market?',
      options: ['Only by refrigeration', 'Only by drying', 'Drying, salting, and smoking', 'Only by smoking'],
      correctAnswer: 'Drying, salting, and smoking'
    },
    {
      id: 'sim3',
      question: 'What happens to food when it is dried?',
      options: ['It becomes heavier', 'It loses water and becomes lighter', 'It becomes sweeter', 'It becomes colder'],
      correctAnswer: 'It loses water and becomes lighter'
    },
    {
      id: 'sim4',
      question: 'Why do traders use scales in the market?',
      options: ['To make goods look bigger', 'To measure weight accurately', 'To make goods look smaller', 'To save time'],
      correctAnswer: 'To measure weight accurately'
    },
    {
      id: 'sim5',
      question: 'What scientific concept is involved in food preservation?',
      options: ['Only chemistry', 'Only physics', 'Chemistry, physics, and biology', 'Only biology'],
      correctAnswer: 'Chemistry, physics, and biology'
    }
  ],
  localinventionstechnology: [
    {
      id: 'lit1',
      question: 'What is a local invention in Borno?',
      options: ['Computer', 'Traditional water pot', 'Electric fan', 'Refrigerator'],
      correctAnswer: 'Traditional water pot'
    },
    {
      id: 'lit2',
      question: 'How do local water pots keep water cool?',
      options: ['By using electricity', 'By evaporation', 'By freezing', 'By heating'],
      correctAnswer: 'By evaporation'
    },
    {
      id: 'lit3',
      question: 'What material is commonly used for local inventions?',
      options: ['Plastic', 'Metal', 'Clay and wood', 'Glass'],
      correctAnswer: 'Clay and wood'
    },
    {
      id: 'lit4',
      question: 'Why are local inventions important?',
      options: ['They are expensive', 'They solve local problems', 'They are modern', 'They are imported'],
      correctAnswer: 'They solve local problems'
    },
    {
      id: 'lit5',
      question: 'What scientific principle do traditional water pots use?',
      options: ['Electricity', 'Evaporation and cooling', 'Magnetism', 'Sound'],
      correctAnswer: 'Evaporation and cooling'
    }
  ],
  sciencestories: [
    {
      id: 'ss1',
      question: 'What can we learn from traditional science stories?',
      options: ['Only entertainment', 'Only history', 'Science, culture, and wisdom', 'Only culture'],
      correctAnswer: 'Science, culture, and wisdom'
    },
    {
      id: 'ss2',
      question: 'How do traditional stories explain natural phenomena?',
      options: ['Using modern science only', 'Using cultural explanations', 'Using both cultural and scientific explanations', 'Using magic only'],
      correctAnswer: 'Using both cultural and scientific explanations'
    },
    {
      id: 'ss3',
      question: 'What role do stories play in teaching science?',
      options: ['They make learning boring', 'They make learning fun and memorable', 'They make learning difficult', 'They make learning expensive'],
      correctAnswer: 'They make learning fun and memorable'
    },
    {
      id: 'ss4',
      question: 'Why are local science stories important?',
      options: ['They are always accurate', 'They connect science to local culture', 'They are always wrong', 'They are always modern'],
      correctAnswer: 'They connect science to local culture'
    },
    {
      id: 'ss5',
      question: 'What can traditional stories teach us about the environment?',
      options: ['Nothing', 'Only about animals', 'About respecting and understanding nature', 'Only about plants'],
      correctAnswer: 'About respecting and understanding nature'
    }
  ],
  localhealthdiseases: [
    {
      id: 'lhd1',
      question: 'What is a common health issue in Borno State?',
      options: ['Snow blindness', 'Malaria', 'Frostbite', 'Heat stroke only'],
      correctAnswer: 'Malaria'
    },
    {
      id: 'lhd2',
      question: 'How can we prevent malaria?',
      options: ['By eating more food', 'By sleeping under mosquito nets', 'By wearing warm clothes', 'By drinking cold water'],
      correctAnswer: 'By sleeping under mosquito nets'
    },
    {
      id: 'lhd3',
      question: 'What is the importance of clean water for health?',
      options: ['It looks nice', 'It prevents water-borne diseases', 'It tastes better', 'It is cheaper'],
      correctAnswer: 'It prevents water-borne diseases'
    },
    {
      id: 'lhd4',
      question: 'Why is handwashing important?',
      options: ['It saves water', 'It prevents the spread of germs', 'It makes hands look nice', 'It saves soap'],
      correctAnswer: 'It prevents the spread of germs'
    },
    {
      id: 'lhd5',
      question: 'What is a traditional health practice in Borno?',
      options: ['Using only modern medicine', 'Using only traditional medicine', 'Using both traditional and modern medicine', 'Using no medicine'],
      correctAnswer: 'Using both traditional and modern medicine'
    }
  ],
  scienceindailylife: [
    {
      id: 'sdl1',
      question: 'How is science used in cooking?',
      options: ['It is not used', 'Heat changes food properties', 'It makes food expensive', 'It makes food cold'],
      correctAnswer: 'Heat changes food properties'
    },
    {
      id: 'sdl2',
      question: 'What happens when we wash clothes with soap?',
      options: ['Nothing', 'Soap removes dirt and grease', 'Clothes become heavier', 'Clothes become smaller'],
      correctAnswer: 'Soap removes dirt and grease'
    },
    {
      id: 'sdl3',
      question: 'Why do we use salt in cooking?',
      options: ['To make food white', 'To preserve food and add flavor', 'To make food cold', 'To make food hot'],
      correctAnswer: 'To preserve food and add flavor'
    },
    {
      id: 'sdl4',
      question: 'What scientific principle is involved in drying clothes?',
      options: ['Electricity', 'Evaporation', 'Magnetism', 'Sound'],
      correctAnswer: 'Evaporation'
    },
    {
      id: 'sdl5',
      question: 'How does science help in daily activities?',
      options: ['It makes activities harder', 'It helps us understand and improve daily tasks', 'It makes activities more expensive', 'It makes activities slower'],
      correctAnswer: 'It helps us understand and improve daily tasks'
    }
  ],
  localscienceheroes: [
    {
      id: 'lsh1',
      question: 'Who are local science heroes?',
      options: ['Only famous scientists', 'People who use science to help their community', 'Only doctors', 'Only teachers'],
      correctAnswer: 'People who use science to help their community'
    },
    {
      id: 'lsh2',
      question: 'What do local science heroes do?',
      options: ['Only research', 'Solve local problems using science', 'Only teach', 'Only write books'],
      correctAnswer: 'Solve local problems using science'
    },
    {
      id: 'lsh3',
      question: 'Why are local science heroes important?',
      options: ['They are famous', 'They inspire others and solve community problems', 'They are rich', 'They are educated'],
      correctAnswer: 'They inspire others and solve community problems'
    },
    {
      id: 'lsh4',
      question: 'What can we learn from local science heroes?',
      options: ['Nothing', 'Only about science', 'About using science to help others', 'Only about fame'],
      correctAnswer: 'About using science to help others'
    },
    {
      id: 'lsh5',
      question: 'How do local science heroes contribute to the community?',
      options: ['By being famous', 'By solving local problems and improving lives', 'By being rich', 'By being educated'],
      correctAnswer: 'By solving local problems and improving lives'
    }
  ],
  environmentalprotection: [
    {
      id: 'ep1',
      question: 'Why is environmental protection important?',
      options: ['It looks nice', 'It ensures clean air, water, and soil for future generations', 'It makes money', 'It is required by law'],
      correctAnswer: 'It ensures clean air, water, and soil for future generations'
    },
    {
      id: 'ep2',
      question: 'What can we do to protect the environment?',
      options: ['Nothing', 'Plant trees, reduce waste, and conserve water', 'Only plant trees', 'Only reduce waste'],
      correctAnswer: 'Plant trees, reduce waste, and conserve water'
    },
    {
      id: 'ep3',
      question: 'Why should we not litter?',
      options: ['It is expensive', 'It pollutes the environment and harms animals', 'It is illegal', 'It looks bad'],
      correctAnswer: 'It pollutes the environment and harms animals'
    },
    {
      id: 'ep4',
      question: 'What is the importance of trees?',
      options: ['They look nice', 'They provide oxygen, prevent soil erosion, and provide shade', 'They make money', 'They are tall'],
      correctAnswer: 'They provide oxygen, prevent soil erosion, and provide shade'
    },
    {
      id: 'ep5',
      question: 'How can we conserve water?',
      options: ['By using more water', 'By fixing leaks, using less water, and reusing water', 'By not using water', 'By wasting water'],
      correctAnswer: 'By fixing leaks, using less water, and reusing water'
    }
  ],
  waterandsanitation: [
    {
      id: 'was1',
      question: 'Why is clean water important for health?',
      options: ['It looks clear', 'It prevents water-borne diseases', 'It tastes good', 'It is cheap'],
      correctAnswer: 'It prevents water-borne diseases'
    },
    {
      id: 'was2',
      question: 'What is proper sanitation?',
      options: ['Using clean toilets and washing hands', 'Only using toilets', 'Only washing hands', 'Only cleaning'],
      correctAnswer: 'Using clean toilets and washing hands'
    },
    {
      id: 'was3',
      question: 'How can we make water safe to drink?',
      options: ['By adding salt', 'By boiling, filtering, or using chlorine', 'By adding sugar', 'By adding oil'],
      correctAnswer: 'By boiling, filtering, or using chlorine'
    },
    {
      id: 'was4',
      question: 'Why is handwashing important?',
      options: ['It saves water', 'It prevents the spread of germs and diseases', 'It makes hands look nice', 'It saves soap'],
      correctAnswer: 'It prevents the spread of germs and diseases'
    },
    {
      id: 'was5',
      question: 'What happens when we drink dirty water?',
      options: ['Nothing', 'We can get sick with diseases like cholera', 'We get stronger', 'We get smarter'],
      correctAnswer: 'We can get sick with diseases like cholera'
    }
  ],
  energyinthehome: [
    {
      id: 'eih1',
      question: 'What are sources of energy in the home?',
      options: ['Only electricity', 'Electricity, firewood, and gas', 'Only firewood', 'Only gas'],
      correctAnswer: 'Electricity, firewood, and gas'
    },
    {
      id: 'eih2',
      question: 'How can we save energy at home?',
      options: ['By using more energy', 'By turning off lights when not needed and using energy-efficient appliances', 'By not using energy', 'By wasting energy'],
      correctAnswer: 'By turning off lights when not needed and using energy-efficient appliances'
    },
    {
      id: 'eih3',
      question: 'Why is it important to save energy?',
      options: ['To save money and protect the environment', 'To use more energy', 'To waste energy', 'To spend more money'],
      correctAnswer: 'To save money and protect the environment'
    },
    {
      id: 'eih4',
      question: 'What is renewable energy?',
      options: ['Energy that never runs out', 'Energy that comes from the sun, wind, or water', 'Energy that is expensive', 'Energy that is dirty'],
      correctAnswer: 'Energy that comes from the sun, wind, or water'
    },
    {
      id: 'eih5',
      question: 'How does solar energy work?',
      options: ['It uses electricity', 'It converts sunlight into electricity or heat', 'It uses wind', 'It uses water'],
      correctAnswer: 'It converts sunlight into electricity or heat'
    }
  ],
  simplescienceexperiments: [
    {
      id: 'sse1',
      question: 'What is the purpose of science experiments?',
      options: ['To waste time', 'To test ideas and learn through observation', 'To make mess', 'To use expensive equipment'],
      correctAnswer: 'To test ideas and learn through observation'
    },
    {
      id: 'sse2',
      question: 'What safety rule is most important in experiments?',
      options: ['Wear expensive clothes', 'Always have adult supervision and follow safety rules', 'Use expensive equipment', 'Work alone'],
      correctAnswer: 'Always have adult supervision and follow safety rules'
    },
    {
      id: 'sse3',
      question: 'What can we learn from simple experiments?',
      options: ['Nothing', 'Scientific principles and how things work', 'Only how to make mess', 'Only how to use equipment'],
      correctAnswer: 'Scientific principles and how things work'
    },
    {
      id: 'sse4',
      question: 'Why do we record our observations in experiments?',
      options: ['To waste paper', 'To remember what we observed and share with others', 'To make the experiment longer', 'To make it look scientific'],
      correctAnswer: 'To remember what we observed and share with others'
    },
    {
      id: 'sse5',
      question: 'What should we do if an experiment doesn\'t work as expected?',
      options: ['Give up', 'Try again and learn from mistakes', 'Blame others', 'Ignore the results'],
      correctAnswer: 'Try again and learn from mistakes'
    }
  ],
  weatherandclimate: [
    {
      id: 'wac1',
      question: 'What is the difference between weather and climate?',
      options: ['There is no difference', 'Weather is daily conditions, climate is long-term patterns', 'Weather is long-term, climate is daily', 'Weather is hot, climate is cold'],
      correctAnswer: 'Weather is daily conditions, climate is long-term patterns'
    },
    {
      id: 'wac2',
      question: 'What causes the seasons to change?',
      options: ['The moon', 'The Earth\'s tilt and orbit around the sun', 'The stars', 'The clouds'],
      correctAnswer: 'The Earth\'s tilt and orbit around the sun'
    },
    {
      id: 'wac3',
      question: 'How do we measure temperature?',
      options: ['With our hands', 'With a thermometer', 'With our eyes', 'With our ears'],
      correctAnswer: 'With a thermometer'
    },
    {
      id: 'wac4',
      question: 'What is precipitation?',
      options: ['Only rain', 'Any form of water falling from the sky (rain, snow, hail)', 'Only snow', 'Only hail'],
      correctAnswer: 'Any form of water falling from the sky (rain, snow, hail)'
    },
    {
      id: 'wac5',
      question: 'Why is it important to understand weather patterns?',
      options: ['To plan outdoor activities and farming', 'To waste time', 'To make predictions', 'To ignore weather'],
      correctAnswer: 'To plan outdoor activities and farming'
    }
  ],
  foodandnutrition: [
    {
      id: 'fan1',
      question: 'What are the main food groups?',
      options: ['Only fruits and vegetables', 'Carbohydrates, proteins, fats, vitamins, and minerals', 'Only meat', 'Only grains'],
      correctAnswer: 'Carbohydrates, proteins, fats, vitamins, and minerals'
    },
    {
      id: 'fan2',
      question: 'Why is a balanced diet important?',
      options: ['To look good', 'To provide all necessary nutrients for good health', 'To save money', 'To eat less'],
      correctAnswer: 'To provide all necessary nutrients for good health'
    },
    {
      id: 'fan3',
      question: 'What happens if we don\'t eat enough vitamins?',
      options: ['Nothing', 'We can get sick with deficiency diseases', 'We get stronger', 'We get smarter'],
      correctAnswer: 'We can get sick with deficiency diseases'
    },
    {
      id: 'fan4',
      question: 'What is the importance of drinking water?',
      options: ['It tastes good', 'It helps our body function properly and prevents dehydration', 'It is cheap', 'It looks clear'],
      correctAnswer: 'It helps our body function properly and prevents dehydration'
    },
    {
      id: 'fan5',
      question: 'What are local nutritious foods in Borno?',
      options: ['Only imported foods', 'Millet, sorghum, groundnuts, and local vegetables', 'Only meat', 'Only fruits'],
      correctAnswer: 'Millet, sorghum, groundnuts, and local vegetables'
    }
  ],
  funsciencefacts: [
    {
      id: 'fsf1',
      question: 'What makes science facts fun?',
      options: ['They are expensive', 'They surprise us and help us understand the world', 'They are difficult', 'They are boring'],
      correctAnswer: 'They surprise us and help us understand the world'
    },
    {
      id: 'fsf2',
      question: 'Why do we remember fun science facts?',
      options: ['They are long', 'They are interesting and easy to remember', 'They are difficult', 'They are expensive'],
      correctAnswer: 'They are interesting and easy to remember'
    },
    {
      id: 'fsf3',
      question: 'What can fun science facts teach us?',
      options: ['Nothing', 'About the world around us in an interesting way', 'Only about animals', 'Only about plants'],
      correctAnswer: 'About the world around us in an interesting way'
    },
    {
      id: 'fsf4',
      question: 'How do fun facts help in learning science?',
      options: ['They make learning harder', 'They make learning more interesting and memorable', 'They make learning expensive', 'They make learning boring'],
      correctAnswer: 'They make learning more interesting and memorable'
    },
    {
      id: 'fsf5',
      question: 'What is the purpose of sharing fun science facts?',
      options: ['To show off', 'To make others interested in science and learning', 'To waste time', 'To confuse others'],
      correctAnswer: 'To make others interested in science and learning'
    }
  ]
};

const modules = [
  {
    id: 'livingthingsandtheirenvironment',
    name: 'Living Things and Their Environment',
    lessons: [
      {
        title: 'The Environment and Its Components',
        content: (
          <ReactMarkdown>
            {`
# The Environment and Its Components

**Objective:** To understand the environment and the components that make it up.

The **environment** refers to everything that surrounds us. It includes both **living** and **non-living things**.

* **Living things**: Animals, plants, and humans.
* **Non-living things**: Rocks, water, air, and sunlight.

**Components of the Environment:**

1. **Natural Environment**: Forests, rivers, Lake Chad, Sambisa forest, and everything nature provides.
2. **Man-made Environment**: Buildings, roads, markets (like Monday Market in Maiduguri), and factories.
3. **Living Things**: Things that grow and reproduce, such as animals and plants.
4. **Non-living Things**: Things that do not grow or reproduce, like rocks and water.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'The Importance of Plants',
        content: (
          <ReactMarkdown>
            {`
# The Importance of Plants

**Objective:** To understand the role of plants in the environment.

Plants are very important in the environment. They provide food, oxygen, and help to prevent soil erosion. Some of the roles of plants are:

* **Producing oxygen** for us to breathe.
* **Providing food** for both animals and humans (e.g., maize, millet, mangoes).
* **Preventing soil erosion** by holding the soil together with their roots.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'thehumanbody',
    name: 'The Human Body',
    lessons: [
      {
        title: 'The Parts of the Human Body',
        content: (
          <ReactMarkdown>
            {`
# The Parts of the Human Body

**Objective:** To learn the basic parts of the human body and their functions.

The human body is made up of different parts, each with a specific function:

* **Head**: Contains the brain and the five senses (sight, hearing, taste, touch, smell).
* **Torso**: Includes the chest, stomach, and back. The heart and lungs are located in the chest.
* **Limbs**: The arms and legs help us move.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'The Five Senses',
        content: (
          <ReactMarkdown>
            {`
# The Five Senses

**Objective:** To understand how the five senses help us experience the world.

The five senses help us understand the world around us:

* **Sight**: We use our eyes to see.
* **Hearing**: We use our ears to hear sounds.
* **Touch**: We use our skin to feel things.
* **Taste**: We use our tongue to taste food (like tuwo, masa, or mangoes).
* **Smell**: We use our nose to smell (like the scent of rain or suya).
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'materialsandtheirproperties',
    name: 'Materials and Their Properties',
    lessons: [
      {
        title: 'Types of Materials',
        content: (
          <ReactMarkdown>
            {`
# Types of Materials

**Objective:** To learn about different materials and their uses.

Materials are the substances that make up all objects. Some common materials include:

* **Wood**: Used to make furniture and doors.
* **Metal**: Used for tools, pots, and buildings.
* **Plastic**: Used for bottles, buckets, and bags.
* **Fabric**: Used for clothing and mats.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Changes in Materials',
        content: (
          <ReactMarkdown>
            {`
# Changes in Materials

**Objective:** To learn how materials can change.

Materials can change in different ways:

* **Heating**: Ice turns into water when heated (like ice blocks melting in the sun).
* **Cooling**: Water turns into ice when cooled (like making ice blocks for drinks).
* **Cutting**: Wood can be cut into smaller pieces for firewood.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'energyanditsforms',
    name: 'Energy and Its Forms',
    lessons: [
      {
        title: 'Types of Energy',
        content: (
          <ReactMarkdown>
            {`
# Types of Energy

**Objective:** To understand different forms of energy.

Energy is what makes things work. There are many types of energy:

* **Light energy**: Comes from the sun and light bulbs.
* **Heat energy**: Comes from fire, the sun, and stoves.
* **Electricity**: Powers machines and gadgets (like fans, radios, and phones).
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Renewable and Non-renewable Energy',
        content: (
          <ReactMarkdown>
            {`
# Renewable and Non-renewable Energy

**Objective:** To understand renewable and non-renewable energy.

* **Renewable energy**: Comes from sources that can be replaced, like the **sun**, **wind**, and **water** (e.g., solar panels in Maiduguri).
* **Non-renewable energy**: Comes from sources that will run out, like **oil** and **coal**.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'technologyanditsuses',
    name: 'Technology and Its Uses',
    lessons: [
      {
        title: 'What is Technology?',
        content: (
          <ReactMarkdown>
            {`
# What is Technology?

**Objective:** To understand what technology is and how it helps us.

Technology is the use of tools and machines to help make work easier. Some examples of technology are:

* **Phones** for communication.
* **Cars** for travel.
* **Computers** for learning and working.
* **Borehole pumps** for water in Maiduguri.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Simple Machines',
        content: (
          <ReactMarkdown>
            {`
# Simple Machines

**Objective:** To understand simple machines and how they make work easier.

Simple machines are tools that make work easier. Some examples include:

* **Lever**: A see-saw is an example of a lever.
* **Wheel and axle**: A bicycle uses a wheel and axle.
* **Pulley**: A well in Maiduguri may use a pulley to draw water.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'healthandsafety',
    name: 'Health and Safety',
    lessons: [
      {
        title: 'Personal Hygiene',
        content: (
          <ReactMarkdown>
            {`
# Personal Hygiene

**Objective:** To learn the importance of personal hygiene.

Personal hygiene is about keeping our bodies clean to stay healthy. Some good hygiene habits are:

* **Washing hands** before eating.
* **Brushing teeth** at least twice a day.
* **Bathing** regularly, especially after playing outside.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Safety at Home and School',
        content: (
          <ReactMarkdown>
            {`
# Safety at Home and School

**Objective:** To understand how to stay safe at home and at school.

Safety is important to avoid accidents. At home and school:

* **Do not touch hot surfaces** (like stoves or irons).
* **Always cross the road at a zebra crossing**.
* **Wear a helmet** when riding a bicycle or keke.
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
    id: 'localplantsanimals',
    name: 'Local Plants & Animals',
    lessons: [
      {
        title: 'Plants of Maiduguri',
        content: (
          <ReactMarkdown>
            {`
# Plants of Maiduguri

**Objective:** Learn about common plants in Maiduguri and Borno.

In Maiduguri, you will see mango trees, neem trees, and millet growing in farms. These plants are important for food and shade.

**Example:**
- Mangoes are a favorite fruit in Maiduguri. Neem trees give shade in the hot sun.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Animals of Borno',
        content: (
          <ReactMarkdown>
            {`
# Animals of Borno

**Objective:** Learn about animals found in Borno State.

You may see goats, cows, chickens, and donkeys in Maiduguri. In the countryside, there are camels and sheep.

**Example:**
- Goats give us milk and meat. Donkeys help carry goods to the market.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'maiduguriweatherclimate',
    name: 'Maiduguri Weather & Climate',
    lessons: [
      {
        title: 'Seasons in Maiduguri',
        content: (
          <ReactMarkdown>
            {`
# Seasons in Maiduguri

**Objective:** Learn about the weather and seasons in Maiduguri.

Maiduguri has a dry season and a rainy season. The dry season is hot and dusty (Harmattan). The rainy season brings rain and cooler weather.

**Example:**
- Farmers plant crops at the start of the rainy season.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Water in Maiduguri',
        content: (
          <ReactMarkdown>
            {`
# Water in Maiduguri

**Objective:** Learn about water sources and conservation in Maiduguri.

People get water from boreholes, wells, and Lake Chad. It is important to save water, especially during the dry season.

**Example:**
- Children help fetch water from wells. Families use buckets to store water.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'scienceinthemarket',
    name: 'Science in the Market',
    lessons: [
      {
        title: 'Food Preservation',
        content: (
          <ReactMarkdown>
            {`
# Food Preservation

**Objective:** Learn how people in Maiduguri keep food fresh.

People dry tomatoes, peppers, and fish in the sun. This helps food last longer.

**Example:**
- Dried fish is sold in Maiduguri markets. Tomatoes are dried and stored for cooking.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Measuring in the Market',
        content: (
          <ReactMarkdown>
            {`
# Measuring in the Market

**Objective:** See how science is used in Maiduguri markets.

Traders use scales to weigh rice, beans, and groundnuts. They use tins and cups to measure.

**Example:**
- A tin of rice weighs 1kg. A cup of groundnuts is 200g.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'localinventionstechnology',
    name: 'Local Inventions & Technology',
    lessons: [
      {
        title: 'Local Tools',
        content: (
          <ReactMarkdown>
            {`
# Local Tools

**Objective:** Learn about tools made and used in Maiduguri.

People use hoes, cutlasses, and grinding stones for farming and cooking. Some tools are made by local blacksmiths.

**Example:**
- Grinding stones are used to make tuwo. Hoes are used to plant millet.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Solar Power in Maiduguri',
        content: (
          <ReactMarkdown>
            {`
# Solar Power in Maiduguri

**Objective:** Learn how solar energy is used in Maiduguri.

Many homes use solar panels for electricity because the sun is strong. Solar lamps help children study at night.

**Example:**
- Solar panels are seen on rooftops in Maiduguri.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'sciencestories',
    name: 'Science Stories',
    lessons: [
      {
        title: 'A Science Story from Maiduguri',
        content: (
          <ReactMarkdown>
            {`
# A Science Story from Maiduguri

**Objective:** Read a story about science in everyday life.

Amina and Musa wanted to keep their water cool. Their grandmother showed them how to use a clay pot. The water stayed cool even on a hot day!
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Local Health Practices',
        content: (
          <ReactMarkdown>
            {`
# Local Health Practices

**Objective:** Learn about health practices in Maiduguri.

People wash hands before eating, use mosquito nets, and keep their homes clean to stay healthy.

**Example:**
- Mosquito nets help prevent malaria. Washing hands prevents sickness.
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'localhealthdiseases',
    name: 'Local Health & Diseases',
    lessons: [
      {
        title: 'Common Diseases in Maiduguri',
        content: (
          <ReactMarkdown>
            {`
# Common Diseases in Maiduguri

**Objective:** Learn about common diseases and how to prevent them.

Some common diseases in Maiduguri are malaria, typhoid, and cholera. Malaria is spread by mosquitoes. Typhoid and cholera are caused by dirty water or food.

**Prevention:**
- Sleep under mosquito nets.
- Drink clean water.
- Wash hands before eating.

**Practice:**
- Why is it important to wash your hands?
- How can you prevent malaria?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'First Aid Basics',
        content: (
          <ReactMarkdown>
            {`
# First Aid Basics

**Objective:** Learn simple first aid for common injuries.

First aid is the help you give before a doctor arrives. For cuts, wash with clean water and cover with a clean cloth. For burns, cool with water.

**Practice:**
- What should you do if someone gets a cut?
- Why is it important to know first aid?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'scienceindailylife',
    name: 'Science in Daily Life',
    lessons: [
      {
        title: 'Science at Home',
        content: (
          <ReactMarkdown>
            {`
# Science at Home

**Objective:** See how science is used every day at home.

We use science when cooking, cleaning, and fixing things. Soap helps remove dirt. Fire cooks food. Water boils at 100°C.

**Practice:**
- Name two ways you use science at home.
- Why does water boil when heated?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Science in School',
        content: (
          <ReactMarkdown>
            {`
# Science in School

**Objective:** Discover science in your classroom and school.

Fans use electricity. Chalk is made from limestone. Plants in the school garden need sunlight and water.

**Practice:**
- How does a fan work?
- Why do plants need sunlight?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'localscienceheroes',
    name: 'Local Science Heroes',
    lessons: [
      {
        title: 'Famous Scientists from Borno',
        content: (
          <ReactMarkdown>
            {`
# Famous Scientists from Borno

**Objective:** Learn about local scientists and their work.

Dr. Amina Abubakar is a doctor who helps children in Maiduguri. She teaches about malaria prevention. Alhaji Bukar is a teacher who started a science club for students.

**Practice:**
- Why is Dr. Amina Abubakar important?
- What does a science club do?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Science Role Models',
        content: (
          <ReactMarkdown>
            {`
# Science Role Models

**Objective:** Find role models who use science to help others.

Nurses, doctors, engineers, and farmers all use science. They solve problems and help the community.

**Practice:**
- Name a science role model in your community.
- How does science help farmers?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'environmentalprotection',
    name: 'Environmental Protection',
    lessons: [
      {
        title: 'Caring for Our Environment',
        content: (
          <ReactMarkdown>
            {`
# Caring for Our Environment

**Objective:** Learn how to protect the environment in Maiduguri.

Do not litter. Plant trees. Save water. Recycle plastic and paper. Protect Lake Chad and local forests.

**Practice:**
- Why should we plant trees?
- How can you help keep Maiduguri clean?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Waste and Recycling',
        content: (
          <ReactMarkdown>
            {`
# Waste and Recycling

**Objective:** Learn about waste and how to recycle.

Waste is rubbish. Recycling means using things again. Bottles, cans, and paper can be recycled.

**Practice:**
- What can you recycle at home?
- Why is recycling important?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'waterandsanitation',
    name: 'Water and Sanitation',
    lessons: [
      {
        title: 'Clean Water',
        content: (
          <ReactMarkdown>
            {`
# Clean Water

**Objective:** Learn why clean water is important.

Clean water is safe to drink. Dirty water can cause disease. Boil water or use water filters.

**Practice:**
- How do you make water safe to drink?
- Why is clean water important?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Sanitation and Hygiene',
        content: (
          <ReactMarkdown>
            {`
# Sanitation and Hygiene

**Objective:** Learn about good sanitation and hygiene.

Use toilets, wash hands, and keep your home clean. Good sanitation prevents sickness.

**Practice:**
- What is sanitation?
- How does hygiene keep you healthy?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'energyinthehome',
    name: 'Energy in the Home',
    lessons: [
      {
        title: 'Sources of Energy',
        content: (
          <ReactMarkdown>
            {`
# Sources of Energy

**Objective:** Learn about energy sources used at home.

People use firewood, charcoal, kerosene, and solar energy. Solar panels are common in Maiduguri.

**Practice:**
- Name two sources of energy at home.
- Why is solar energy good for Maiduguri?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Saving Energy',
        content: (
          <ReactMarkdown>
            {`
# Saving Energy

**Objective:** Learn how to save energy at home.

Turn off lights when not in use. Use energy-saving bulbs. Cook with covered pots to save fuel.

**Practice:**
- How can you save energy at home?
- Why is it important to save energy?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'simplescienceexperiments',
    name: 'Simple Science Experiments',
    lessons: [
      {
        title: 'Making a Water Filter',
        content: (
          <ReactMarkdown>
            {`
# Making a Water Filter

**Objective:** Learn to make a simple water filter at home.

Use sand, gravel, and a clean cloth to filter dirty water. Pour water through the filter to remove dirt.

**Practice:**
- What materials do you need for a water filter?
- Why is filtering water important?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Growing a Plant',
        content: (
          <ReactMarkdown>
            {`
# Growing a Plant

**Objective:** Learn how to grow a plant from a seed.

Put a bean seed in wet soil. Water it every day. Watch it grow!

**Practice:**
- What does a plant need to grow?
- How can you care for a plant?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'weatherandclimate',
    name: 'Weather and Climate',
    lessons: [
      {
        title: 'Weather Tools',
        content: (
          <ReactMarkdown>
            {`
# Weather Tools

**Objective:** Learn about tools for measuring weather.

A thermometer measures temperature. A rain gauge measures rainfall. A wind vane shows wind direction.

**Practice:**
- What does a thermometer measure?
- Why do we measure rainfall?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Climate Change',
        content: (
          <ReactMarkdown>
            {`
# Climate Change

**Objective:** Learn about climate change and its effects in Borno.

Climate change means the weather is changing over many years. It can cause droughts or floods. Planting trees helps fight climate change.

**Practice:**
- What is climate change?
- How can you help protect the climate?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'foodandnutrition',
    name: 'Food and Nutrition',
    lessons: [
      {
        title: 'Healthy Eating',
        content: (
          <ReactMarkdown>
            {`
# Healthy Eating

**Objective:** Learn about healthy foods and balanced diets.

Eat fruits, vegetables, grains, and proteins. Avoid too much sugar or oil. Drink clean water.

**Practice:**
- Name three healthy foods in Maiduguri.
- Why is it important to eat a balanced diet?
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Food Preservation',
        content: (
          <ReactMarkdown>
            {`
# Food Preservation

**Objective:** Learn how to keep food fresh and safe.

Drying, salting, and storing in cool places help preserve food. Dried fish and tomatoes are common in Maiduguri.

**Practice:**
- How do you keep food fresh at home?
- Why is food preservation important?
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
  {
    id: 'funsciencefacts',
    name: 'Fun Science Facts',
    lessons: [
      {
        title: 'Amazing Science Facts',
        content: (
          <ReactMarkdown>
            {`
# Amazing Science Facts

**Objective:** Discover fun and surprising science facts.

- The sun is a star.
- Water covers most of the earth.
- Mango trees can live for over 100 years!
- Your heart beats about 100,000 times a day.

**Practice:**
- Which science fact surprised you most?
- Share a fun science fact with your class.
            `}
          </ReactMarkdown>
        ),
      },
      {
        title: 'Science Riddles',
        content: (
          <ReactMarkdown>
            {`
# Science Riddles

**Objective:** Solve fun science riddles.

Riddle: I am not alive, but I give you light and warmth. What am I? (The sun)

Riddle: I am full of holes but hold water. What am I? (A sponge)

**Practice:**
- Can you make your own science riddle?
- Try to stump your friends with a science question!
            `}
          </ReactMarkdown>
        ),
      },
    ],
  },
);

export { modules };

const moduleList = modules.map((m) => ({ emoji: '🔬', name: m.name }));

export default function BasicScienceSubject() {
  const [currentModuleIdx, setCurrentModuleIdx] = useState(0);
  const [currentLessonIdx, setCurrentLessonIdx] = useState(0);
  const [showAssessment, setShowAssessment] = useState(false);
  const [assessmentAnswers, setAssessmentAnswers] = useState({});
  const [assessmentScore, setAssessmentScore] = useState(0);
  const [showAssessmentResults, setShowAssessmentResults] = useState(false);
  const [completedModules, setCompletedModules] = useState(new Set());
  
  const navigate = useNavigate();
  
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
    <div className="flex flex-col md:flex-row min-h-[80vh] w-full bg-gradient-to-br from-plant-pale to-plant-light">
      {/* Sidebar: Only modules, no lesson dropdowns */}
      <aside className="sticky top-0 h-screen w-full md:w-80 bg-white/90 border-r border-sidebar-border p-6 flex-shrink-0 font-poppins shadow-xl z-10 flex flex-col gap-6">
        {/* Mascot/Avatar and Course Title */}
        <div className="flex flex-col items-center gap-2 mb-2">
          <div className="bg-plant-medium rounded-full p-3 shadow-lg mb-1 animate-bounce-slow">
            <UserCircle className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-2xl font-extrabold text-plant-dark drop-shadow mb-0">Basic Science & Technology</h2>
        </div>
        <div className="border-t border-plant-pale my-2" />
        <h3 className="font-extrabold text-lg mb-2 text-plant-dark flex items-center gap-2">Modules</h3>
        <ul className="space-y-2 overflow-y-auto flex-1">
          {moduleList.map((mod, idx) => {
            const mIdx = getModuleIdxByName(mod.name);
            const module = modules[mIdx];
            const isCompleted = module && completedModules.has(module.id);
            const isAccessible = module && isModuleAccessible(mIdx);
            const isLocked = module && !isAccessible;
            
            return (
              <li key={mod.name}>
                <Button
                  variant={mIdx === currentModuleIdx ? 'default' : 'outline'}
                  size="lg"
                  className={`w-full flex items-center gap-4 text-lg font-bold py-4 rounded-2xl justify-start px-6 ${
                    isLocked ? 'opacity-50 cursor-not-allowed bg-gray-100' : ''
                  }`}
                  onClick={() => {
                    if (mIdx !== -1 && isAccessible) {
                      setCurrentModuleIdx(mIdx);
                      setCurrentLessonIdx(0);
                    }
                  }}
                  disabled={isLocked}
                >
                  <span className="text-2xl mr-2">{mod.emoji}</span>
                  <span>{mod.name}</span>
                  {isCompleted && (
                    <CheckCircle className="w-5 h-5 ml-auto text-green-500" />
                  )}
                  {isLocked && (
                    <span className="ml-auto text-gray-400">🔒</span>
                  )}
                </Button>
              </li>
            );
          })}
        </ul>
        <div className="border-t border-plant-pale my-4" />
        <div className="text-center text-xs text-muted-foreground font-semibold mt-2">🌟 Science helps us understand our world! 🌟</div>
      </aside>
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col items-center p-4 md:p-8 bg-background">
        {/* Back to Subjects Button */}
        {/* Welcome Section */}
        <div className="w-full mb-8">
          <div className="bg-gradient-to-r from-green-500 via-emerald-600 to-teal-600 text-white p-8 rounded-3xl shadow-2xl shadow-green-500/25 flex flex-col gap-3">
            <h1 className="text-4xl font-black mb-2 flex items-center gap-3">
              <span className="text-5xl">🔬</span>
              Welcome to Basic Science & Technology!
            </h1>
            <p className="text-xl font-semibold text-green-100">Explore the wonders of science and technology in Maiduguri and beyond. Learn, read, and discover!</p>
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
            Basic Science & Technology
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
            <Card className="bg-gradient-to-r from-plant-medium to-plant-deep text-white rounded-2xl shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Award className="w-8 h-8" />
                  <h3 className="text-xl font-bold">Module Assessment Available!</h3>
                </div>
                <p className="mb-4">You've completed all lessons in this module. Take the assessment to test your knowledge!</p>
                <Button 
                  onClick={() => setShowAssessment(true)}
                  className="bg-white text-plant-medium hover:bg-plant-pale font-bold"
                >
                  Start Assessment
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Assessment Interface */}
        {showAssessment && !showAssessmentResults && (
          <div className="w-full mb-8">
            <Card className="bg-white rounded-2xl shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl text-plant-dark flex items-center gap-2">
                  <Award className="w-6 h-6" />
                  {currentModule.name} Assessment
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {moduleAssessments[currentModule.id]?.map((question, idx) => (
                  <div key={question.id} className="p-4 border border-plant-pale rounded-xl">
                    <h4 className="font-bold text-plant-dark mb-3">
                      Question {idx + 1}: {question.question}
                    </h4>
                    <div className="space-y-2">
                      {question.options.map((option, optionIdx) => (
                        <label key={optionIdx} className="flex items-center space-x-3 cursor-pointer">
                          <input
                            type="radio"
                            name={question.id}
                            value={option}
                            checked={assessmentAnswers[question.id] === option}
                            onChange={(e) => handleAssessmentAnswer(question.id, e.target.value)}
                            className="text-plant-medium"
                          />
                          <span className="text-plant-deep">{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="flex gap-4">
                  <Button 
                    onClick={resetAssessment}
                    variant="outline"
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button 
                    onClick={handleAssessmentSubmit}
                    className="flex-1 bg-plant-medium text-white hover:bg-plant-deep"
                  >
                    Submit Assessment
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Assessment Results */}
        {showAssessmentResults && (
          <div className="w-full mb-8">
            <Card className="bg-gradient-to-r from-plant-medium to-plant-deep text-white rounded-2xl shadow-lg">
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <Award className="w-16 h-16 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold mb-2">Assessment Results</h3>
                  <div className="text-4xl font-bold mb-2">
                    {assessmentScore}/{moduleAssessments[currentModule.id]?.length}
                  </div>
                  <p className="text-lg">
                    {Math.round((assessmentScore / (moduleAssessments[currentModule.id]?.length || 1)) * 100)}% Score
                  </p>
                </div>
                
                {assessmentScore >= (moduleAssessments[currentModule.id]?.length || 1) * 0.6 ? (
                  <div className="text-center">
                    <CheckCircle className="w-12 h-12 mx-auto mb-4 text-green-300" />
                    <p className="text-lg font-bold mb-4">Congratulations! You passed!</p>
                    <Button 
                      onClick={completeModuleAssessment}
                      className="bg-white text-plant-medium hover:bg-plant-pale font-bold"
                    >
                      Continue to Next Module
                    </Button>
                  </div>
                ) : (
                  <div className="text-center">
                    <p className="text-lg font-bold mb-4">Keep practicing! You can try again.</p>
                    <Button 
                      onClick={resetAssessment}
                      className="bg-white text-plant-medium hover:bg-plant-pale font-bold"
                    >
                      Try Again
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
          >
            Previous
          </Button>
          {isOnLastModuleLastLesson() ? (
            <Button
              variant="default"
              size="lg"
              onClick={handleTakeAssessment}
              className="bg-plant-deep hover:bg-plant-dark text-white"
            >
              Take Assessment
            </Button>
          ) : (
            <Button
              variant="default"
              size="lg"
              onClick={handleNextClick}
              disabled={false}
            >
              Next
            </Button>
          )}
        </div>
      </main>
    </div>
  );
} 