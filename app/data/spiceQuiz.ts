export const personalityOrder = ['rasoi-royal', 'mirchi-maverick', 'fresh-zaika', 'masala-alchemist'] as const
export type PersonalityId = typeof personalityOrder[number]

export const kitchenMatchProductNames: Record<string, string> = {
  Turmeric: 'Turmeric Powder',
  'Red Chilli': 'Red Chilli Powder',
  'Garam Masala': 'Garam Masala',
  'Cumin (Jeera)': 'Cumin Seeds',
  Fennel: 'Saunf (Fennel Seeds)',
  'Kitchen King': 'Kitchen King',
}

export interface SpicePersonality {
  id: PersonalityId
  name: string
  category: string
  description: string
  traits: string[]
  image: string
  mascot?: { image: string }
  kitchenMatch?: { name: string; image: string }[]
}

export const personalities: Record<PersonalityId, SpicePersonality> = {
  'rasoi-royal': {
    id: 'rasoi-royal',
    name: 'Rasoi Royal',
    category: 'Hearty & Classic',
    description: "You're a lover of timeless flavours and soulful Indian cooking. From rich gravies to family recipes, you believe some things are simply too good to change.",
    traits: ['Traditional', 'Comfort-loving', 'Rich flavours', 'Classic Indian cuisine'],
    image: 'https://res.cloudinary.com/dvtf1ckaf/image/upload/f_auto,q_auto,w_400/v1788425417/something_hearty_nsoteu.png',
    mascot: { image: '/popup/1.webp' },
    kitchenMatch: [
      { name: 'Turmeric', image: 'https://res.cloudinary.com/dvtf1ckaf/image/upload/f_auto,q_auto,w_240/v1793704338/turmeric_ughy2v.png' },
      { name: 'Garam Masala', image: 'https://res.cloudinary.com/dvtf1ckaf/image/upload/f_auto,q_auto,w_240/v1793704338/garam_masala_bh33bg.png' },
      { name: 'Kitchen King', image: 'https://res.cloudinary.com/dvtf1ckaf/image/upload/f_auto,q_auto,w_240/v1793704337/kitchen_king_f2hnlh.png' },
    ],
  },
  'mirchi-maverick': {
    id: 'mirchi-maverick',
    name: 'Street Style Maverick',
    category: 'Spicy & Extra',
    description: "You're adventurous, playful, and always chasing bold local flavours. From chaat to chaats, tikkas to tandoori, you love bringing that irresistible street-style magic home.",
    traits: ['Bold', 'Adventurous with spice', 'Loves intense flavours', 'Never plays it safe'],
    image: 'https://res.cloudinary.com/dvtf1ckaf/image/upload/f_auto,q_auto,w_400/v1788425404/something_spciy_and_extra_lr1l58.png',
    mascot: { image: 'https://res.cloudinary.com/dvtf1ckaf/image/upload/f_auto,q_auto,w_900/v1795693254/62487668-ee96-4745-8de3-f793f3297fdb_eqtgyu.png' },
    kitchenMatch: [
      { name: 'Chaat Masala', image: 'https://res.cloudinary.com/dvtf1ckaf/image/upload/f_auto,q_auto,w_240/v1793704324/Wooden_Bowl_of_Brown_Spice_eeqppi.png' },
      { name: 'Red Chilli', image: 'https://res.cloudinary.com/dvtf1ckaf/image/upload/f_auto,q_auto,w_240/v1793704324/Wooden_Bowl_of_Red_Chilli_Powder_wazw8k.png' },
      { name: 'Cumin (Jeera)', image: 'https://res.cloudinary.com/dvtf1ckaf/image/upload/f_auto,q_auto,w_240/v1793704699/Wooden_Bowl_of_Cumin_Seeds_vbhhxm.png' },
    ],
  },
  'fresh-zaika': {
    id: 'fresh-zaika',
    name: 'Fresh Flavour Muse',
    category: 'Fresh & Light',
    description: 'You love fresh, balanced and vibrant flavours. You enjoy cooking with seasonal ingredients, fresh herbs and aromatic spices that keep every meal light, wholesome and full of life.',
    traits: ['Fresh', 'Balanced', 'Light', 'Natural flavours'],
    image: 'https://res.cloudinary.com/dvtf1ckaf/image/upload/f_auto,q_auto,w_400/v1788430159/fe52727c-7a18-4697-a328-76030887c808_dq9ot1.png',
    mascot: { image: 'https://res.cloudinary.com/dvtf1ckaf/image/upload/f_auto,q_auto,w_900/v1795692885/1c7eb117-32f7-4305-beb9-acfb101da462_k2jwed.png' },
    kitchenMatch: [
      { name: 'Dhaniya Seeds', image: 'https://res.cloudinary.com/dvtf1ckaf/image/upload/f_auto,q_auto,w_240/v1793704335/b875f9d6-1a71-4a8e-a308-f72af06b9c29_vmwp8b.png' },
      { name: 'Cumin (Jeera)', image: 'https://res.cloudinary.com/dvtf1ckaf/image/upload/f_auto,q_auto,w_240/v1793704699/Wooden_Bowl_of_Cumin_Seeds_vbhhxm.png' },
      { name: 'Fennel', image: 'https://res.cloudinary.com/dvtf1ckaf/image/upload/f_auto,q_auto,w_240/v1793704336/fennel_kz14gj.png' },
    ],
  },
  'masala-alchemist': {
    id: 'masala-alchemist',
    name: 'Masala Alchemist',
    category: 'Experimental',
    description: 'You love experimenting in the kitchen, trying new spice blends, fusion recipes, and unexpected flavour combinations. For you, every meal is a chance to discover something deliciously new.',
    traits: ['Creative', 'Experimental', 'Curious', 'Loves fusion cooking'],
    image: 'https://res.cloudinary.com/dvtf1ckaf/image/upload/f_auto,q_auto,w_400/v1788429489/2cb04e67-da88-4e20-8a59-2b245589d2b9_emqzx3.png',
    mascot: { image: 'https://res.cloudinary.com/dvtf1ckaf/image/upload/f_auto,q_auto,w_900/v1795693254/38dec3dc-37fe-49a0-9f04-52fb0c2bfb27_lnz89v.png' },
    kitchenMatch: [
      { name: 'Turmeric', image: 'https://res.cloudinary.com/dvtf1ckaf/image/upload/f_auto,q_auto,w_240/v1793704338/turmeric_ughy2v.png' },
      { name: 'Garam Masala', image: 'https://res.cloudinary.com/dvtf1ckaf/image/upload/f_auto,q_auto,w_240/v1793704338/garam_masala_bh33bg.png' },
      { name: 'Coriander Seeds', image: 'https://res.cloudinary.com/dvtf1ckaf/image/upload/f_auto,q_auto,w_240/v1793704335/b875f9d6-1a71-4a8e-a308-f72af06b9c29_vmwp8b.png' },
      { name: 'Elaichi', image: '/spices/cardamom-bowl.webp' },
    ],
  },
}

export interface QuizOption {
  label: string
  personality: PersonalityId
  image: string
}

export interface QuizQuestion {
  question: string
  weight: number
  options: QuizOption[]
}

function option(label: string, personality: PersonalityId, image = personalities[personality].image): QuizOption {
  return { label, personality, image }
}

export const quizQuestions: QuizQuestion[] = [
  {
    question: "What's cooking tonight?",
    weight: 2,
    options: [
      option('Something hearty and classic', 'rasoi-royal'),
      option('Something spicy and extra', 'mirchi-maverick'),
      option('Something fresh and light', 'fresh-zaika'),
      option('Something experimental', 'masala-alchemist'),
    ],
  },
  {
    question: 'How do you like your spices?',
    weight: 1,
    options: [
      option('Mild and beautifully balanced', 'fresh-zaika'),
      option('Rich, warm, and traditional', 'rasoi-royal'),
      option('The hotter, the better', 'mirchi-maverick'),
      option('Unexpected combinations excite me', 'masala-alchemist'),
    ],
  },
  {
    question: "What's your cooking style?",
    weight: 1,
    options: [
      option('I stick to recipes passed down through generations', 'rasoi-royal', 'https://res.cloudinary.com/dvtf1ckaf/image/upload/f_auto,q_auto,w_240/v1793610969/599ff34a-22a4-4669-a3bf-328571344d57_ovvjlj.png'),
      option('I love adding extra chilli and bold flavours', 'mirchi-maverick', 'https://res.cloudinary.com/dvtf1ckaf/image/upload/f_auto,q_auto,w_240/v1793610969/5116e8f9-2978-4477-8393-054fbf749b17_e5ebei.png'),
      option('Simple ingredients and fresh flavours are my thing', 'fresh-zaika', 'https://res.cloudinary.com/dvtf1ckaf/image/upload/f_auto,q_auto,w_240/v1793610969/5bb556e3-24fa-4848-8102-0b60aff51a38_kzhdzi.png'),
      option('I experiment and make up recipes as I go', 'masala-alchemist', 'https://res.cloudinary.com/dvtf1ckaf/image/upload/f_auto,q_auto,w_240/v1793610969/9b93d818-8e92-4812-a3ad-35d635f81700_vr8qhx.png'),
    ],
  },
  {
    question: 'What excites you most about food?',
    weight: 1,
    options: [
      option('The comfort of a traditional home-cooked meal', 'rasoi-royal', 'https://res.cloudinary.com/dvtf1ckaf/image/upload/f_auto,q_auto,w_240/v1793612633/dd936546-1fb0-4446-a434-70b667c15d54_odpek7.png'),
      option('A fiery dish that challenges my taste buds', 'mirchi-maverick', 'https://res.cloudinary.com/dvtf1ckaf/image/upload/f_auto,q_auto,w_240/v1793612633/cfbd4936-51bb-4a13-ac83-674c2f4cecfb_fscbx0.png'),
      option('A refreshing, light, and colourful meal', 'fresh-zaika', 'https://res.cloudinary.com/dvtf1ckaf/image/upload/f_auto,q_auto,w_240/v1793612637/f09916f8-33a9-408c-81b0-184f53d4ca09_qy9ksk.png'),
      option("Discovering a flavour combination I've never tried", 'masala-alchemist', 'https://res.cloudinary.com/dvtf1ckaf/image/upload/f_auto,q_auto,w_240/v1793612633/5690a48d-9370-4695-92bd-12f676cf2975_sh2gq0.png'),
    ],
  },
]

export const quizWebsiteUrl = 'https://www.drkitchen.com/?spice-quiz=1'
