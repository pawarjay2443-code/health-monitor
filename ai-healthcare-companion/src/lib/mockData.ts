export const mockDoctors = [
  {
    id: "1",
    name: "Dr. Rahul Sharma",
    specialty: "General Physician",
    clinic: "City Care Clinic",
    address: "123 Health Ave, Medical District",
    distance: "1.8 km",
    about: "Dr. Rahul Sharma is a highly experienced general physician dedicated to providing comprehensive healthcare for adults.",
    services: ["General Checkup", "Preventive Care", "Chronic Disease Management", "Vaccinations"],
  },
  {
    id: "2",
    name: "Dr. Anjali Desai",
    specialty: "Cardiologist",
    clinic: "Heart Wellness Center",
    address: "456 Pulse Road, Cardiac Wing",
    distance: "3.2 km",
    about: "Dr. Anjali Desai specializes in cardiovascular health, focusing on preventive cardiology and heart disease management.",
    services: ["Echocardiogram", "ECG/EKG", "Blood Pressure Management", "Heart Health Consultation"],
  },
  {
    id: "3",
    name: "Dr. Vikram Singh",
    specialty: "Orthopedic",
    clinic: "Bone & Joint Clinic",
    address: "789 Spine Street, Ortho Block",
    distance: "4.5 km",
    about: "Dr. Vikram Singh provides expert care for musculoskeletal issues, specializing in joint pain, fractures, and sports injuries.",
    services: ["Joint Pain Treatment", "Fracture Care", "Sports Injury Rehab", "Arthritis Management"],
  },
  {
    id: "4",
    name: "Dr. Priya Patel",
    specialty: "Dermatologist",
    clinic: "Clear Skin Clinic",
    address: "101 Derma Blvd",
    distance: "2.1 km",
    about: "Dr. Priya Patel is an expert in diagnosing and treating skin, hair, and nail conditions.",
    services: ["Acne Treatment", "Skin Cancer Screening", "Eczema Care", "Hair Loss Treatment"],
  }
];

export const commonSymptoms = [
  "Cough",
  "Cold",
  "Headache",
  "Fever",
  "Sore Throat",
  "Stomach Pain",
  "Back Pain",
  "Leg Pain",
  "Joint Pain",
  "Ear Pain",
  "Tooth Pain",
  "Skin Problems"
];

export const mockHealthMetrics = {
  heartRate: [
    { time: "08:00 AM", value: 68 },
    { time: "10:00 AM", value: 72 },
    { time: "12:00 PM", value: 75 },
    { time: "02:00 PM", value: 71 },
    { time: "04:00 PM", value: 74 },
    { time: "06:00 PM", value: 70 },
  ],
  bloodPressure: [
    { date: "Oct 24", systolic: 118, diastolic: 78 },
    { date: "Oct 25", systolic: 120, diastolic: 80 },
    { date: "Oct 26", systolic: 122, diastolic: 82 },
    { date: "Oct 27", systolic: 119, diastolic: 79 },
    { date: "Oct 28", systolic: 121, diastolic: 81 },
    { date: "Oct 29", systolic: 120, diastolic: 80 },
  ],
  weight: [
    { date: "Oct 24", value: 58.5 },
    { date: "Oct 25", value: 58.4 },
    { date: "Oct 26", value: 58.6 },
    { date: "Oct 27", value: 58.3 },
    { date: "Oct 28", value: 58.1 },
    { date: "Oct 29", value: 58.0 },
  ]
};

export const mockDietPlan = [
  {
    day: "Day 1",
    breakfast: "Oatmeal with berries and a handful of almonds",
    lunch: "Grilled chicken salad with mixed greens and vinaigrette",
    snack: "Greek yogurt with honey",
    dinner: "Baked salmon with quinoa and steamed broccoli",
    water: "2.5 Liters",
    activity: "30 mins walking"
  },
  {
    day: "Day 2",
    breakfast: "Scrambled eggs with spinach and whole wheat toast",
    lunch: "Quinoa bowl with black beans, corn, and avocado",
    snack: "Apple slices with peanut butter",
    dinner: "Stir-fried tofu with mixed vegetables and brown rice",
    water: "2.5 Liters",
    activity: "45 mins yoga"
  }
];

export const mockHistory = [
  { id: 1, type: "Symptom Check", title: "Cough & Headache", date: "Oct 28, 2026", details: "Recommended: General Physician" },
  { id: 2, type: "Diet Plan", title: "7-Day Wellness Plan", date: "Oct 25, 2026", details: "Goal: General Wellness" },
  { id: 3, type: "Doctor Search", title: "Cardiologist", date: "Oct 20, 2026", details: "Found 3 specialists near you" },
  { id: 4, type: "Meditation", title: "Daily Focus", date: "Oct 19, 2026", details: "Completed 15 minutes" },
];
