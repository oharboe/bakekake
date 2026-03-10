// Mock data for Run Cake Run
// Based on Eva's original design from November 25, 2019

const USERS = [
  {
    id: 'eva',
    name: 'Eva',
    gmail: 'eva@bakekake.no',
    address: 'Hjemme hos oss',
    number: '123 45 678',
    avatar: '👩‍🍳',
    friends: ['marielle', 'oyvind']
  },
  {
    id: 'marielle',
    name: 'Marielle',
    gmail: 'marielle@bakekake.no',
    address: 'Hjemme hos oss',
    number: '234 56 789',
    avatar: '👩',
    friends: ['eva', 'oyvind']
  },
  {
    id: 'oyvind',
    name: 'Øyvind',
    gmail: 'oyvind@bakekake.no',
    address: 'Hjemme hos oss',
    number: '345 67 890',
    avatar: '👨',
    friends: ['eva', 'marielle']
  }
];

const CAKE_TYPES = [
  { name: 'Oreo', description: 'Oreo sjokoladekake med kremfyll', baker: 'eva' },
  { name: 'Brownies', description: 'Saftige sjokoladebrownies', baker: 'marielle' },
  { name: 'Apple', description: 'Eplekake med kanel og sukker', baker: 'oyvind' },
  { name: 'Merang', description: 'Marengs med bær og krem', baker: 'eva' },
  { name: 'Vanilla', description: 'Klassisk vaniljekake', baker: 'marielle' },
  { name: 'Carrot Cake', description: 'Gulrotkake med ostekrem', baker: 'eva' }
];

const BAKING_TIPS = [
  { user: 'eva', tip: 'I can make a vanilla cake. Use real vanilla, not essence!' },
  { user: 'marielle', tip: 'Always sift your flour for fluffier cakes.' },
  { user: 'oyvind', tip: 'Room temperature butter makes the best frosting.' },
  { user: 'eva', tip: 'Add a pinch of salt to chocolate cake - it enhances the flavor!' },
  { user: 'marielle', tip: 'Let brownies cool completely before cutting for clean edges.' }
];

const CAKE_OFFERS = [
  { user: 'eva', text: 'I can bake Oreo cake for any occasion!', cake: 'Oreo' },
  { user: 'marielle', text: 'I can bake the best brownies in town', cake: 'Brownies' },
  { user: 'oyvind', text: 'I make a great apple cake with cinnamon', cake: 'Apple' },
  { user: 'eva', text: 'Meringue cakes for parties - just ask!', cake: 'Merang' }
];

const CAKE_REQUESTS = [
  { user: 'marielle', text: 'Need a birthday cake for Saturday!' },
  { user: 'oyvind', text: 'Looking for cupcakes for the office' }
];

const MESSAGES = [
  {
    from: 'marielle',
    to: 'eva',
    text: 'I need a cake to friday 18.00. Can you bring it to the park?',
    time: '14:32'
  },
  {
    from: 'eva',
    to: 'marielle',
    text: 'Yes! I will make an Oreo cake 🍰',
    time: '14:35'
  },
  {
    from: 'oyvind',
    to: 'eva',
    text: 'Can you teach me how to make brownies?',
    time: '15:00'
  },
  {
    from: 'eva',
    to: 'oyvind',
    text: 'Of course! Come to the kitchen at 16:00 😊',
    time: '15:02'
  }
];

const SHOP_ITEMS = [
  { name: 'Cake box', price: '25 kr', icon: '📦' },
  { name: 'One time glass', price: '15 kr', icon: '🥤' },
  { name: 'One time barrel', price: '35 kr', icon: '🪣' },
  { name: 'Sprinkles pack', price: '20 kr', icon: '✨' },
  { name: 'Candles (10pk)', price: '30 kr', icon: '🕯️' },
  { name: 'Cake stand', price: '89 kr', icon: '🎂' }
];
