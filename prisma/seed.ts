import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting seeding database...');

  // 1. Seed Core Subscription Plans
  console.log('Seeding plans...');
  await prisma.plan.deleteMany(); // Clear existing plans to avoid unique conflicts
  
  const plans = [
    {
      name: 'Silver Club',
      slug: 'silver-club',
      price: 999,
      duration: 1,
      tier: 'SILVER',
      description: 'Start your fitness journey with our core gym facilities. Perfect for beginners and self-paced gym goers.',
      features: JSON.stringify([
        'Access to selected Home Gym branch',
        'Standard cardio & strength equipment',
        'Locker room & shower access',
        'Free Wi-Fi',
        'Basic workout library access'
      ]),
      popular: false,
      active: true
    },
    {
      name: 'Gold Franchise',
      slug: 'gold-franchise',
      price: 1999,
      duration: 1,
      tier: 'GOLD',
      description: 'Our most popular tier. Unlock All-India franchise gym access and group fitness classes.',
      features: JSON.stringify([
        'All-India Gym Access (any branch)',
        'Unrestricted cardio, strength & CrossFit zones',
        'Unlimited group classes (Yoga, Zumba, HIIT)',
        'Locker, steam room, and shower access',
        '1 complimentary fitness assessment / month',
        'Advanced mobile workout logger access'
      ]),
      popular: true,
      active: true
    },
    {
      name: 'Platinum Elite',
      slug: 'platinum-elite',
      price: 3499,
      duration: 1,
      tier: 'PLATINUM',
      description: 'The ultimate VIP experience. Premium access, customized nutrition, and personal training sessions.',
      features: JSON.stringify([
        'All-India Gym Access (any branch)',
        '4 Sessions / month with Certified Personal Trainer',
        'Custom monthly Diet & Nutrition Plan',
        'Access to premium recovery lounge & steam',
        'Unlimited group, spinning & MMA classes',
        'Free premium gym apparel & shaker cup',
        'Priority booking for classes & amenities'
      ]),
      popular: false,
      active: true
    }
  ];

  const seededPlans = [];
  for (const plan of plans) {
    const p = await prisma.plan.create({ data: plan });
    seededPlans.push(p);
  }
  console.log(`Seeded ${seededPlans.length} plans.`);

  // 2. Seed 24 Exercises
  console.log('Seeding exercises...');
  await prisma.workoutExercise.deleteMany();
  await prisma.exercise.deleteMany();

  const exercisesData = [
    // Chest
    {
      name: 'Barbell Bench Press',
      slug: 'barbell-bench-press',
      muscleGroup: 'Chest',
      equipment: 'Barbell',
      difficulty: 'Intermediate',
      instructions: 'Lie flat on a bench. Grip the barbell slightly wider than shoulder-width. Unrack the bar and lower it slowly to your mid-chest level. Push the bar back up explosively to starting position, locking your elbows at the top.',
      tips: JSON.stringify([
        'Keep your feet flat on the floor at all times',
        'Do not bounce the bar off your chest',
        'Keep your shoulder blades retracted and pinched together'
      ]),
      imageUrl: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=300'
    },
    {
      name: 'Incline Dumbbell Press',
      slug: 'incline-dumbbell-press',
      muscleGroup: 'Chest',
      equipment: 'Dumbbell',
      difficulty: 'Intermediate',
      instructions: 'Set an incline bench to 30-45 degrees. Hold dumbbells at shoulder height with palms facing forward. Press the dumbbells straight up above your chest until arms are fully extended. Lower back down slowly to stretch the upper chest.',
      tips: JSON.stringify([
        'Focus on pressing with your chest, not your shoulders',
        'Control the descent to protect rotator cuffs',
        'Squeeze the dumbbells together slightly at the top for maximum contraction'
      ]),
      imageUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=300'
    },
    {
      name: 'Cable Flyes / Crossover',
      slug: 'cable-flyes',
      muscleGroup: 'Chest',
      equipment: 'Machine',
      difficulty: 'Beginner',
      instructions: 'Set pulleys to shoulder height. Stand in the center, grab handles, and step forward. Keep elbows slightly bent, sweep hands forward in a wide arc until they meet in front of your chest. Slowly return under control.',
      tips: JSON.stringify([
        'Maintain a constant slight bend in the elbows',
        'Avoid pressing the weights; focus on the hugging motion',
        'Keep your chest high and core engaged'
      ]),
      imageUrl: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=300'
    },
    {
      name: 'Push-Up',
      slug: 'push-up',
      muscleGroup: 'Chest',
      equipment: 'Bodyweight',
      difficulty: 'Beginner',
      instructions: 'Get into a high plank position with hands slightly wider than shoulders. Keep your body in a straight line. Lower your chest toward the floor by bending elbows. Push through palms to return to top.',
      tips: JSON.stringify([
        'Do not let your hips sag toward the ground',
        'Tuck your elbows at a 45-degree angle to protect shoulders',
        'Engage your core and squeeze your glutes'
      ]),
      imageUrl: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&q=80&w=300'
    },

    // Back
    {
      name: 'Barbell Deadlift',
      slug: 'barbell-deadlift',
      muscleGroup: 'Back',
      equipment: 'Barbell',
      difficulty: 'Advanced',
      instructions: 'Stand with feet hip-width apart, shins close to the barbell. Bend hips and knees, grab the bar with a shoulder-width grip. Keep back flat, chest up, and pull. Stand tall, locking out hips and knees. Lower under control.',
      tips: JSON.stringify([
        'Keep the bar scraping against your shins and thighs',
        'Never round your spine or lower back',
        'Engage your lats before initiating the lift'
      ]),
      imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=300'
    },
    {
      name: 'Pull-Up',
      slug: 'pull-up',
      muscleGroup: 'Back',
      equipment: 'Bodyweight',
      difficulty: 'Intermediate',
      instructions: 'Hang from a pull-up bar with an overhand grip wider than shoulders. Pull your body upward by drawing your elbows down until your chest reaches bar level. Slowly lower down to full extension.',
      tips: JSON.stringify([
        'Avoid swinging or kicking (using momentum)',
        'Focus on pulling through your elbows, not your biceps',
        'If too hard, use an resistance band for assistance'
      ]),
      imageUrl: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&q=80&w=300'
    },
    {
      name: 'Lat Pulldown',
      slug: 'lat-pulldown',
      muscleGroup: 'Back',
      equipment: 'Machine',
      difficulty: 'Beginner',
      instructions: 'Sit at a pulldown station and adjust the thigh pad. Grip the bar wider than shoulders. Pull the bar down to your upper chest while leaning back slightly. Slowly release the bar to full extension.',
      tips: JSON.stringify([
        'Do not use your body weight to swing the bar down',
        'Pull with your back lats, not arms',
        'Squeeze your shoulder blades at the bottom of the movement'
      ]),
      imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=300'
    },
    {
      name: 'Bent Over Barbell Row',
      slug: 'bent-over-barbell-row',
      muscleGroup: 'Back',
      equipment: 'Barbell',
      difficulty: 'Intermediate',
      instructions: 'Hold a barbell with an overhand grip. Hinge forward at your hips, keeping knees slightly bent and back completely flat. Pull the bar to your lower ribs. Lower the bar slowly to starting position.',
      tips: JSON.stringify([
        'Keep your head in line with your spine (neutral neck)',
        'Squeeze your lats at the top of the contraction',
        'Minimize torso movement during reps'
      ]),
      imageUrl: 'https://images.unsplash.com/photo-1605296867304-46d5465a25f1?auto=format&fit=crop&q=80&w=300'
    },

    // Shoulders
    {
      name: 'Overhead Barbell Press',
      slug: 'overhead-barbell-press',
      muscleGroup: 'Shoulders',
      equipment: 'Barbell',
      difficulty: 'Intermediate',
      instructions: 'Stand holding a barbell at collarbone height. Brace your core, squeeze glutes, and press the bar straight overhead. Lock your elbows at the top and push your head slightly forward.',
      tips: JSON.stringify([
        'Do not bend your knees to jump the weight up (that is a push press)',
        'Ensure wrists stay aligned directly over your elbows',
        'Keep core active to prevent lower back arching'
      ]),
      imageUrl: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=300'
    },
    {
      name: 'Dumbbell Lateral Raise',
      slug: 'dumbbell-lateral-raise',
      muscleGroup: 'Shoulders',
      equipment: 'Dumbbell',
      difficulty: 'Beginner',
      instructions: 'Stand holding dumbbells at your sides. Keeping a slight bend in your elbows, raise the weights out to your sides until they are at shoulder height. Lower them slowly to the starting position.',
      tips: JSON.stringify([
        'Lead the movement with your elbows, not wrists',
        'Avoid swinging the weight with your torso',
        'Pouring motion: slightly tilt dumbbells forward at the top'
      ]),
      imageUrl: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&q=80&w=300'
    },
    {
      name: 'Face Pulls',
      slug: 'face-pulls',
      muscleGroup: 'Shoulders',
      equipment: 'Machine',
      difficulty: 'Beginner',
      instructions: 'Set a cable pulley to upper chest height with a rope attachment. Grab rope with palms facing down. Pull the rope toward your face, splitting it, keeping elbows high. Squeeze rear delts.',
      tips: JSON.stringify([
        'Ensure knuckles face outward/upward at the end of the pull',
        'Keep core tight, don\'t lean backward',
        'Use light weight and prioritize contraction squeeze'
      ]),
      imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=300'
    },

    // Arms
    {
      name: 'Barbell Bicep Curl',
      slug: 'barbell-bicep-curl',
      muscleGroup: 'Arms',
      equipment: 'Barbell',
      difficulty: 'Beginner',
      instructions: 'Stand holding a barbell with underhand grip. Keep elbows close to your torso. Flex at elbows, curling the bar up toward shoulders. Squeeze biceps, then lower under control.',
      tips: JSON.stringify([
        'Do not rock your body or swing elbows forward',
        'Perform full range of motion (full stretch at bottom)',
        'Squeeze your biceps at the peak of the curl'
      ]),
      imageUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=300'
    },
    {
      name: 'Dumbbell Hammer Curl',
      slug: 'dumbbell-hammer-curl',
      muscleGroup: 'Arms',
      equipment: 'Dumbbell',
      difficulty: 'Beginner',
      instructions: 'Stand holding dumbbells with palms facing each other (neutral grip). Keeping elbows fixed, curl the weights up. Lower under control to starting position.',
      tips: JSON.stringify([
        'Builds the brachialis and forearm thickness',
        'Do not swing or cheat the reps',
        'Keep wrists straight and neutral'
      ]),
      imageUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=300'
    },
    {
      name: 'Tricep Rope Pushdown',
      slug: 'tricep-rope-pushdown',
      muscleGroup: 'Arms',
      equipment: 'Machine',
      difficulty: 'Beginner',
      instructions: 'Attach a rope to a high pulley. Grasp handles, tuck elbows in at sides. Push the rope down, extending elbows completely. Spread handles apart at bottom. Return slowly.',
      tips: JSON.stringify([
        'Keep elbows pinned to your ribs; do not let them flare',
        'Avoid pressing down with shoulder weight',
        'Squeeze and lock the triceps at the bottom'
      ]),
      imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=300'
    },
    {
      name: 'Overhead Tricep Extension',
      slug: 'overhead-tricep-extension',
      muscleGroup: 'Arms',
      equipment: 'Dumbbell',
      difficulty: 'Intermediate',
      instructions: 'Stand or sit. Hold a dumbbell with both hands vertically overhead. Keep elbows pointing forward. Lower the dumbbell slowly behind your head. Press back up to extend elbows.',
      tips: JSON.stringify([
        'Keep your elbows tucked and pointing forward, not flared out',
        'Engage core to avoid over-arching your lower spine',
        'Lower the weight until forearms touch biceps for full stretch'
      ]),
      imageUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=300'
    },

    // Legs
    {
      name: 'Barbell Back Squat',
      slug: 'barbell-back-squat',
      muscleGroup: 'Legs',
      equipment: 'Barbell',
      difficulty: 'Intermediate',
      instructions: 'Rest barbell on upper traps. Stand with feet shoulder-width apart. Hinge at hips and bend knees, lowering body down as if sitting in a chair. Go below parallel. Drive up back to start.',
      tips: JSON.stringify([
        'Keep your knees tracking in line with toes',
        'Keep your chest up and spine neutral',
        'Push through your mid-foot and heels'
      ]),
      imageUrl: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&q=80&w=300'
    },
    {
      name: 'Leg Press',
      slug: 'leg-press',
      muscleGroup: 'Legs',
      equipment: 'Machine',
      difficulty: 'Beginner',
      instructions: 'Sit in the leg press machine, place feet shoulder-width on platform. Release safety handles. Lower the platform slowly toward chest until knees form 90 degrees. Press away without locking knees.',
      tips: JSON.stringify([
        'Never lock your knees out at the top of the lift',
        'Keep your lower back flat against the seat; do not curl up',
        'Adjust feet placement to focus on quads or glutes'
      ]),
      imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=300'
    },
    {
      name: 'Lying Leg Curl',
      slug: 'lying-leg-curl',
      muscleGroup: 'Legs',
      equipment: 'Machine',
      difficulty: 'Beginner',
      instructions: 'Lie face down on the leg curl machine. Place roller pads behind ankles. Keep torso flat, curl pad upward toward glutes. Squeeze hamstrings, then return under control.',
      tips: JSON.stringify([
        'Keep hips pressed flat against the bench pad',
        'Avoid using momentum or swinging the legs',
        'Focus on hamstrings contraction'
      ]),
      imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=300'
    },
    {
      name: 'Standing Calf Raise',
      slug: 'standing-calf-raise',
      muscleGroup: 'Legs',
      equipment: 'Machine',
      difficulty: 'Beginner',
      instructions: 'Stand on edge of a platform with balls of feet. Lower heels toward floor to stretch calves. Push up as high as possible onto toes. Hold and squeeze, then repeat.',
      tips: JSON.stringify([
        'Ensure full range of motion: deep stretch at bottom, high flex at top',
        'Avoid bouncing; utilize a 2-second hold at top',
        'Keep knees straight but not locked out'
      ]),
      imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=300'
    },

    // Core
    {
      name: 'Plank',
      slug: 'plank',
      muscleGroup: 'Core',
      equipment: 'Bodyweight',
      difficulty: 'Beginner',
      instructions: 'Get into forearm plank position. Keep elbows directly under shoulders, forearms flat. Align your body in a straight line. Hold position by contracting core, glutes, and legs.',
      tips: JSON.stringify([
        'Do not look up; keep your eyes facing down on the floor',
        'Avoid letting your hips sag or hike up',
        'Keep drawing your belly button toward your spine'
      ]),
      imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=300'
    },
    {
      name: 'Hanging Leg Raise',
      slug: 'hanging-leg-raise',
      muscleGroup: 'Core',
      equipment: 'Bodyweight',
      difficulty: 'Intermediate',
      instructions: 'Hang from a bar. Keep legs straight, raise them forward and up until they form a 90-degree angle with torso. Slowly lower back down to starting position.',
      tips: JSON.stringify([
        'Minimize body swinging by using core control',
        'If too hard, bend knees to chest instead of straight legs',
        'Do not drop legs too quickly; control the descent'
      ]),
      imageUrl: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&q=80&w=300'
    },
    {
      name: 'Russian Twist',
      slug: 'russian-twist',
      muscleGroup: 'Core',
      equipment: 'Bodyweight',
      difficulty: 'Beginner',
      instructions: 'Sit with knees bent, feet slightly off floor. Lean torso back slightly to engage core. Twist your torso from side to side, touching hands to the floor on each side.',
      tips: JSON.stringify([
        'Keep your back flat and chest up',
        'Twist from your ribs, not just throwing arms',
        'To progress, hold a light dumbbell or medicine ball'
      ]),
      imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=300'
    },

    // Full Body
    {
      name: 'Burpee',
      slug: 'burpee',
      muscleGroup: 'Full Body',
      equipment: 'Bodyweight',
      difficulty: 'Intermediate',
      instructions: 'Stand tall. Drop into a squat, place hands on floor. Jump feet back to push-up position. Drop chest to floor. Push up, jump feet forward, and leap into the air raising hands.',
      tips: JSON.stringify([
        'Maintain a fluid rhythm; do not stall between steps',
        'Keep core braced when jumping feet back',
        'Land softly on your feet when leaping'
      ]),
      imageUrl: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&q=80&w=300'
    },
    {
      name: 'Kettlebell Swing',
      slug: 'kettlebell-swing',
      muscleGroup: 'Full Body',
      equipment: 'Dumbbell',
      difficulty: 'Intermediate',
      instructions: 'Stand with feet shoulder-width. Hold kettlebell with both hands. Hinge hips back, swinging bell between legs. Drive hips forward explosively, swinging bell up to shoulder level.',
      tips: JSON.stringify([
        'This is a hip hinge movement, not a squat',
        'The arm swing is powered by the hip drive',
        'Keep your core locked and back flat at bottom of hinge'
      ]),
      imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=300'
    }
  ];

  console.log('Inserting exercises...');
  const seededExercises = [];
  for (const ex of exercisesData) {
    const e = await prisma.exercise.create({ data: ex });
    seededExercises.push(e);
  }
  console.log(`Seeded ${seededExercises.length} exercises.`);

  // Find IDs of created exercises to build workout plans
  const exMap = new Map(seededExercises.map(e => [e.slug, e.id]));

  // 3. Seed 8 Workout Plans & Map exercises using join table
  console.log('Seeding workout plans...');
  await prisma.workoutPlan.deleteMany();

  const workoutPlansData = [
    {
      name: 'Full Body Blast',
      slug: 'full-body-blast',
      category: 'Full Body',
      difficulty: 'Beginner',
      duration: 45,
      calories: 380,
      description: 'An efficient full-body session targeting major muscle groups. Ideal for building structural strength and cardiovascular health.',
      featured: true,
      exercises: [
        { slug: 'barbell-back-squat', sets: 3, reps: '10', restSeconds: 90 },
        { slug: 'barbell-bench-press', sets: 3, reps: '10', restSeconds: 90 },
        { slug: 'bent-over-barbell-row', sets: 3, reps: '10', restSeconds: 90 },
        { slug: 'overhead-barbell-press', sets: 2, reps: '12', restSeconds: 60 },
        { slug: 'plank', sets: 3, reps: '60s', restSeconds: 45 }
      ]
    },
    {
      name: 'Push Day Power',
      slug: 'push-day-power',
      category: 'Strength',
      difficulty: 'Intermediate',
      duration: 60,
      calories: 420,
      description: 'Focus on pressing movements targeting your chest, shoulders, and triceps for strength and muscle growth.',
      featured: true,
      exercises: [
        { slug: 'barbell-bench-press', sets: 4, reps: '8', restSeconds: 90 },
        { slug: 'incline-dumbbell-press', sets: 3, reps: '10', restSeconds: 75 },
        { slug: 'overhead-barbell-press', sets: 3, reps: '8', restSeconds: 90 },
        { slug: 'dumbbell-lateral-raise', sets: 4, reps: '12', restSeconds: 60 },
        { slug: 'tricep-rope-pushdown', sets: 3, reps: '12', restSeconds: 60 }
      ]
    },
    {
      name: 'Pull Day Shred',
      slug: 'pull-day-shred',
      category: 'Strength',
      difficulty: 'Intermediate',
      duration: 60,
      calories: 440,
      description: 'Build back thickness, width, and powerful biceps. Targets pulling muscles through heavy and isolation reps.',
      featured: false,
      exercises: [
        { slug: 'barbell-deadlift', sets: 3, reps: '5', restSeconds: 120 },
        { slug: 'bent-over-barbell-row', sets: 4, reps: '8', restSeconds: 90 },
        { slug: 'lat-pulldown', sets: 3, reps: '10', restSeconds: 60 },
        { slug: 'face-pulls', sets: 4, reps: '15', restSeconds: 60 },
        { slug: 'barbell-bicep-curl', sets: 3, reps: '10', restSeconds: 60 },
        { slug: 'dumbbell-hammer-curl', sets: 3, reps: '12', restSeconds: 60 }
      ]
    },
    {
      name: 'Leg Day Destroyer',
      slug: 'leg-day-destroyer',
      category: 'Strength',
      difficulty: 'Advanced',
      duration: 70,
      calories: 550,
      description: 'A brutal lower body routine targeting quads, hamstrings, and calves. Designed to break plateaus.',
      featured: true,
      exercises: [
        { slug: 'barbell-back-squat', sets: 4, reps: '8', restSeconds: 120 },
        { slug: 'leg-press', sets: 4, reps: '12', restSeconds: 90 },
        { slug: 'lying-leg-curl', sets: 3, reps: '12', restSeconds: 60 },
        { slug: 'standing-calf-raise', sets: 4, reps: '15', restSeconds: 60 }
      ]
    },
    {
      name: 'HIIT Fat Burner',
      slug: 'hiit-fat-burner',
      category: 'Cardio',
      difficulty: 'Advanced',
      duration: 30,
      calories: 450,
      description: 'High-intensity interval training designed to kickstart your metabolism and burn fat long after the session is done.',
      featured: false,
      exercises: [
        { slug: 'burpee', sets: 4, reps: '45 seconds', restSeconds: 30 },
        { slug: 'kettlebell-swing', sets: 4, reps: '20', restSeconds: 30 },
        { slug: 'push-up', sets: 4, reps: '15', restSeconds: 30 },
        { slug: 'russian-twist', sets: 4, reps: '30 seconds', restSeconds: 30 }
      ]
    },
    {
      name: 'Core Crusher',
      slug: 'core-crusher',
      category: 'Split',
      difficulty: 'Beginner',
      duration: 20,
      calories: 150,
      description: 'Short but intense routine focused strictly on developing ab definition and structural core stability.',
      featured: false,
      exercises: [
        { slug: 'hanging-leg-raise', sets: 3, reps: '12', restSeconds: 45 },
        { slug: 'russian-twist', sets: 3, reps: '20 each side', restSeconds: 35 },
        { slug: 'plank', sets: 3, reps: '60s', restSeconds: 45 }
      ]
    },
    {
      name: 'Upper Body Power',
      slug: 'upper-body-power',
      category: 'Strength',
      difficulty: 'Intermediate',
      duration: 50,
      calories: 390,
      description: 'Balanced upper body split training chest, back, and shoulders. Excellent for proportional upper frame development.',
      featured: false,
      exercises: [
        { slug: 'barbell-bench-press', sets: 3, reps: '8', restSeconds: 90 },
        { slug: 'pull-up', sets: 3, reps: 'to failure', restSeconds: 90 },
        { slug: 'overhead-barbell-press', sets: 3, reps: '10', restSeconds: 75 },
        { slug: 'bent-over-barbell-row', sets: 3, reps: '10', restSeconds: 75 },
        { slug: 'cable-flyes', sets: 3, reps: '12', restSeconds: 60 }
      ]
    },
    {
      name: 'Arms Pump Special',
      slug: 'arms-pump-special',
      category: 'Split',
      difficulty: 'Beginner',
      duration: 35,
      calories: 250,
      description: 'Super-set style workout focusing purely on biceps, triceps, and forearms. Perfect for arm expansion.',
      featured: false,
      exercises: [
        { slug: 'barbell-bicep-curl', sets: 4, reps: '10', restSeconds: 60 },
        { slug: 'tricep-rope-pushdown', sets: 4, reps: '12', restSeconds: 60 },
        { slug: 'dumbbell-hammer-curl', sets: 3, reps: '12', restSeconds: 60 },
        { slug: 'overhead-tricep-extension', sets: 3, reps: '12', restSeconds: 60 }
      ]
    }
  ];

  for (const wp of workoutPlansData) {
    const createdPlan = await prisma.workoutPlan.create({
      data: {
        name: wp.name,
        slug: wp.slug,
        category: wp.category,
        difficulty: wp.difficulty,
        duration: wp.duration,
        calories: wp.calories,
        description: wp.description,
        featured: wp.featured
      }
    });

    let index = 1;
    for (const exInfo of wp.exercises) {
      const exerciseId = exMap.get(exInfo.slug);
      if (exerciseId) {
        await prisma.workoutExercise.create({
          data: {
            workoutPlanId: createdPlan.id,
            exerciseId: exerciseId,
            sets: exInfo.sets,
            reps: exInfo.reps,
            restSeconds: exInfo.restSeconds,
            order: index++
          }
        });
      }
    }
  }
  console.log(`Seeded ${workoutPlansData.length} workout plans and exercises mappings.`);

  // 4. Seed 25 Gym Locations
  console.log('Seeding gym locations...');
  await prisma.gymLocation.deleteMany();

  const citiesList = [
    { name: 'Mumbai', state: 'Maharashtra', count: 3 },
    { name: 'Delhi', state: 'NCR', count: 3 },
    { name: 'Bengaluru', state: 'Karnataka', count: 3 },
    { name: 'Pune', state: 'Maharashtra', count: 2 },
    { name: 'Hyderabad', state: 'Telangana', count: 2 },
    { name: 'Chennai', state: 'Tamil Nadu', count: 2 },
    { name: 'Ahmedabad', state: 'Gujarat', count: 2 },
    { name: 'Kolkata', state: 'West Bengal', count: 2 },
    { name: 'Gurugram', state: 'Haryana', count: 2 },
    { name: 'Noida', state: 'Uttar Pradesh', count: 1 },
    { name: 'Jaipur', state: 'Rajasthan', count: 1 },
    { name: 'Chandigarh', state: 'Chandigarh Union Territory', count: 1 },
    { name: 'Kochi', state: 'Kerala', count: 1 }
  ];

  const amenitiesOptions = ['WiFi', 'Cardio Zone', 'CrossFit', 'Steam Room', 'Cafe', 'Parking', 'Personal Training', 'Spin Studio', 'MMA Cage'];
  const timingsOptions = ['5:00 AM - 11:00 PM', '6:00 AM - 10:00 PM', '24 Hours Open', '5:30 AM - 10:30 PM'];

  // Base coordinates for cities
  const cityCoords: { [key: string]: { lat: number, lng: number } } = {
    'Mumbai': { lat: 19.0760, lng: 72.8777 },
    'Delhi': { lat: 28.7041, lng: 77.1025 },
    'Bengaluru': { lat: 12.9716, lng: 77.5946 },
    'Pune': { lat: 18.5204, lng: 73.8567 },
    'Hyderabad': { lat: 17.3850, lng: 78.4867 },
    'Chennai': { lat: 13.0827, lng: 80.2707 },
    'Ahmedabad': { lat: 23.0225, lng: 72.5714 },
    'Kolkata': { lat: 22.5726, lng: 88.3639 },
    'Gurugram': { lat: 28.4595, lng: 77.0266 },
    'Noida': { lat: 28.5355, lng: 77.3910 },
    'Jaipur': { lat: 26.9124, lng: 75.7873 },
    'Chandigarh': { lat: 30.7333, lng: 76.7794 },
    'Kochi': { lat: 9.9312, lng: 76.2673 }
  };

  const images = [
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=600'
  ];

  const gymLocations = [];

  let idCounter = 1;
  for (const city of citiesList) {
    const coords = cityCoords[city.name] || { lat: 20.5937, lng: 78.9629 };
    for (let i = 1; i <= city.count; i++) {
      const name = i === 1 ? `AB Fitness Elite — ${city.name}` : `AB Fitness ${city.name} — ${i === 2 ? 'West' : 'North'} Hub`;
      const address = `${i * 102 + 15}, Ring Road Phase ${i}, Near Metro Station, ${city.name}`;
      
      // Randomly select 4-6 amenities
      const selectedAmenities = amenitiesOptions
        .sort(() => 0.5 - Math.random())
        .slice(0, 4 + Math.floor(Math.random() * 3));

      const rating = 4.2 + parseFloat((Math.random() * 0.7).toFixed(1));
      const timings = timingsOptions[Math.floor(Math.random() * timingsOptions.length)];
      const phone = `+91 ${9876500000 + idCounter * 123 + i}`;
      const email = `contact.${city.name.toLowerCase()}${i}@abfitness.in`;
      const imageUrl = images[(idCounter + i) % images.length];

      // Add minor offsets to lat/lng for different branches
      const offsetLat = (Math.random() - 0.5) * 0.05;
      const offsetLng = (Math.random() - 0.5) * 0.05;

      gymLocations.push({
        name,
        city: city.name,
        state: city.state,
        address,
        phone,
        email,
        lat: coords.lat + offsetLat,
        lng: coords.lng + offsetLng,
        amenities: JSON.stringify(selectedAmenities),
        timings,
        rating,
        active: true,
        imageUrl
      });
      
      idCounter++;
    }
  }

  console.log('Inserting locations...');
  for (const loc of gymLocations) {
    await prisma.gymLocation.create({ data: loc });
  }
  console.log(`Seeded ${gymLocations.length} locations across India.`);

  console.log('Database seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
