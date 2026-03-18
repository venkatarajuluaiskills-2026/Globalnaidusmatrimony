// =============================================
// GLOBAL NAIDU MATRIMONY — app.js
// Shared utilities, mock data, and localStorage management
// =============================================

const APP = {
  name: "Global Naidu Matrimony",
  version: "1.0.0",
  adminUser: "globalnaidumatrimony@gmail.com",
  adminPass: "Venkat@1903",
  contactNumber: "6374217203",
  profilePrefix: "GNM",
  // TODO: Replace with your actual Firebase config from Firebase Console
  firebaseConfig: {
    apiKey: "AIzaSyB4_1TPid6DhgQvzcqgC9DGeaeVsDRBj8U",
    authDomain: "global-naidu-matrimony.firebaseapp.com",
    projectId: "global-naidu-matrimony",
    storageBucket: "global-naidu-matrimony.firebasestorage.app",
    messagingSenderId: "212110078184",
    appId: "1:212110078184:web:c0a51dd7ee979bd3ce195d",
    measurementId: "G-HWLFK0BLEF"
  }
};

// Initialize Firebase
let db;
try {
  if (typeof firebase !== 'undefined') {
    firebase.initializeApp(APP.firebaseConfig);
    db = firebase.firestore();
  }
} catch (e) {
  console.error("Firebase initialization failed:", e);
}

// =============================================
// MOCK DATA — 40 Naidu Profiles
// =============================================
const MOCK_PROFILES = [
  // BRIDES
  {
    id: "GNM100201",
    gender: "Female",
    name: "Lakshmi Kamakshivalli",
    age: 24,
    dob: "2002-01-15",
    height: "5'3\"",
    complexion: "Fair",
    maritalStatus: "Never Married",
    gotra: "Kashyapa",
    star: "Rohini",
    rasi: "Vrishabha",
    religion: "Hindu",
    caste: "Naidu",
    subCaste: "Kamma Naidu",
    education: "B.Tech (Computer Science)",
    occupation: "Software Engineer",
    annualIncome: "5-7 Lakhs",
    companyName: "TCS",
    city: "Chennai",
    state: "Tamil Nadu",
    country: "India",
    fatherName: "Venkata Rao Kamakshivalli",
    fatherOccupation: "Retired Government Officer",
    motherName: "Saradha Kamakshivalli",
    motherOccupation: "Homemaker",
    siblings: "1 Brother (Married)",
    familyType: "Nuclear",
    familyStatus: "Middle Class",
    about: "I am a simple, family-oriented girl from Chennai. I enjoy reading, cooking, and classical dance. Looking for an educated, understanding life partner.",
    partnerAgeFrom: 26,
    partnerAgeTo: 32,
    partnerHeight: "5'6\" and above",
    partnerEducation: "Graduate and above",
    partnerOccupation: "Any",
    partnerLocation: "Tamil Nadu preferred",
    photo: null,
    profileFor: "Self",
    mobile: "9841001001",
    email: "lakshmi.k@email.com",
    password: "Test@123",
    verified: true,
    premium: true,
    joinDate: "2026-01-10",
    active: true,
  },
  {
    id: "GNM100202",
    gender: "Female",
    name: "Padmavathi Suryanarayana",
    age: 26,
    dob: "2000-04-22",
    height: "5'5\"",
    complexion: "Wheatish",
    maritalStatus: "Never Married",
    gotra: "Bharadwaja",
    star: "Chitra",
    rasi: "Kanya",
    religion: "Hindu",
    caste: "Naidu",
    subCaste: "Velama Naidu",
    education: "MBA (Finance)",
    occupation: "Bank Manager",
    annualIncome: "8-10 Lakhs",
    companyName: "SBI",
    city: "Hyderabad",
    state: "Telangana",
    country: "India",
    fatherName: "Ravi Suryanarayana",
    fatherOccupation: "Business",
    motherName: "Annapurna Suryanarayana",
    motherOccupation: "Teacher",
    siblings: "1 Sister (Unmarried)",
    familyType: "Joint",
    familyStatus: "Upper Middle Class",
    about: "I am an independent, career-driven woman who also values tradition and family. I love traveling and classical music. Seeking a compatible, caring partner.",
    partnerAgeFrom: 28,
    partnerAgeTo: 35,
    partnerHeight: "5'8\" and above",
    partnerEducation: "Post Graduate",
    partnerOccupation: "Professional",
    partnerLocation: "Anywhere in India",
    photo: null,
    profileFor: "Self",
    mobile: "9841002002",
    email: "padmavathi.s@email.com",
    password: "Test@123",
    verified: true,
    premium: false,
    joinDate: "2026-01-15",
    active: true,
  },
  {
    id: "GNM100203",
    gender: "Female",
    name: "Vasantha Durgaprasad",
    age: 22,
    dob: "2003-08-10",
    height: "5'2\"",
    complexion: "Fair",
    maritalStatus: "Never Married",
    gotra: "Vatsa",
    star: "Hasta",
    rasi: "Kanya",
    religion: "Hindu",
    caste: "Naidu",
    subCaste: "Kapu Naidu",
    education: "B.Sc (Nursing)",
    occupation: "Nurse",
    annualIncome: "3-5 Lakhs",
    companyName: "Apollo Hospitals",
    city: "Vijayawada",
    state: "Andhra Pradesh",
    country: "India",
    fatherName: "Krishna Prasad",
    fatherOccupation: "Farmer",
    motherName: "Lakshmidevi",
    motherOccupation: "Homemaker",
    siblings: "2 Brothers",
    familyType: "Joint",
    familyStatus: "Middle Class",
    about: "Simple, homely girl with good values. I am passionate about my work and care deeply about family. Looking for a kind-hearted, responsible partner.",
    partnerAgeFrom: 24,
    partnerAgeTo: 30,
    partnerHeight: "5'5\" and above",
    partnerEducation: "Any Graduate",
    partnerOccupation: "Any",
    partnerLocation: "Andhra Pradesh",
    photo: null,
    profileFor: "Self",
    mobile: "9841003003",
    email: "vasantha.d@email.com",
    password: "Test@123",
    verified: true,
    premium: false,
    joinDate: "2026-01-20",
    active: true,
  },
  {
    id: "GNM100204",
    gender: "Female",
    name: "Radhika Venkateswara",
    age: 28,
    dob: "1997-11-05",
    height: "5'4\"",
    complexion: "Wheatish Fair",
    maritalStatus: "Never Married",
    gotra: "Kaundinya",
    star: "Swati",
    rasi: "Tula",
    religion: "Hindu",
    caste: "Naidu",
    subCaste: "Balija Naidu",
    education: "M.Tech (ECE)",
    occupation: "Senior Engineer",
    annualIncome: "12-15 Lakhs",
    companyName: "Infosys",
    city: "Bangalore",
    state: "Karnataka",
    country: "India",
    fatherName: "Venkateswara Rao",
    fatherOccupation: "Retired Principal",
    motherName: "Sita Devi",
    motherOccupation: "Homemaker",
    siblings: "None",
    familyType: "Nuclear",
    familyStatus: "Upper Middle Class",
    about: "I am an engineer who loves what she does. After hours, I enjoy yoga, painting, and spending time with family. Looking for an intellectual, supportive partner.",
    partnerAgeFrom: 29,
    partnerAgeTo: 36,
    partnerHeight: "5'7\" and above",
    partnerEducation: "Post Graduate",
    partnerOccupation: "Engineer / IT Professional",
    partnerLocation: "Bangalore / Hyderabad",
    photo: null,
    profileFor: "Self",
    mobile: "9841004004",
    email: "radhika.v@email.com",
    password: "Test@123",
    verified: true,
    premium: true,
    joinDate: "2026-02-01",
    active: true,
  },
  {
    id: "GNM100205",
    gender: "Female",
    name: "Meenakshi Narasimhan",
    age: 25,
    dob: "2001-03-18",
    height: "5'4\"",
    complexion: "Fair",
    maritalStatus: "Never Married",
    gotra: "Vasishtha",
    star: "Punarvasu",
    rasi: "Mithuna",
    religion: "Hindu",
    caste: "Naidu",
    subCaste: "Kamma Naidu",
    education: "B.Com (Hons)",
    occupation: "Chartered Accountant",
    annualIncome: "7-9 Lakhs",
    companyName: "Deloitte",
    city: "Chennai",
    state: "Tamil Nadu",
    country: "India",
    fatherName: "Narasimhan Pillai",
    fatherOccupation: "Business",
    motherName: "Gomathy Narasimhan",
    motherOccupation: "Teacher",
    siblings: "1 Brother (Studying)",
    familyType: "Nuclear",
    familyStatus: "Middle Class",
    about: "A CA by profession, a foodie and traveler at heart. I am grounded, family-oriented, and believe in building a beautiful life together with the right person.",
    partnerAgeFrom: 27,
    partnerAgeTo: 33,
    partnerHeight: "5'6\" - 6'0\"",
    partnerEducation: "Graduate and above",
    partnerOccupation: "Any Professional",
    partnerLocation: "South India",
    photo: null,
    profileFor: "Self",
    mobile: "9841005005",
    email: "meenakshi.n@email.com",
    password: "Test@123",
    verified: true,
    premium: true,
    joinDate: "2026-02-05",
    active: true,
  },
  {
    id: "GNM100206",
    gender: "Female",
    name: "Anitha Krishnamurthy",
    age: 27,
    dob: "1998-07-22",
    height: "5'3\"",
    complexion: "Wheatish",
    maritalStatus: "Never Married",
    gotra: "Atri",
    star: "Ashwini",
    rasi: "Mesha",
    religion: "Hindu",
    caste: "Naidu",
    subCaste: "Velama Naidu",
    education: "MBBS",
    occupation: "Doctor",
    annualIncome: "10-12 Lakhs",
    companyName: "Govt. Hospital",
    city: "Tirupati",
    state: "Andhra Pradesh",
    country: "India",
    fatherName: "Krishnamurthy Rao",
    fatherOccupation: "Senior Officer",
    motherName: "Saraswathi Krishnamurthy",
    motherOccupation: "Homemaker",
    siblings: "1 Sister (Married)",
    familyType: "Joint",
    familyStatus: "Upper Middle Class",
    about: "Government doctor with a passion for serving others. I value simplicity, honesty, and emotional connection. Looking for a life partner who is grounded and family-loving.",
    partnerAgeFrom: 28,
    partnerAgeTo: 35,
    partnerHeight: "5'6\" and above",
    partnerEducation: "Any Professional Degree",
    partnerOccupation: "Doctor / Engineer / Government",
    partnerLocation: "Andhra Pradesh / Telangana",
    photo: null,
    profileFor: "Self",
    mobile: "9841006006",
    email: "anitha.k@email.com",
    password: "Test@123",
    verified: true,
    premium: false,
    joinDate: "2026-02-10",
    active: true,
  },
  {
    id: "GNM100207",
    gender: "Female",
    name: "Divya Saraswathidevi",
    age: 23,
    dob: "2003-12-01",
    height: "5'5\"",
    complexion: "Very Fair",
    maritalStatus: "Never Married",
    gotra: "Gargya",
    star: "Mrigasira",
    rasi: "Mithuna",
    religion: "Hindu",
    caste: "Naidu",
    subCaste: "Kamma Naidu",
    education: "B.Sc (Computer Science)",
    occupation: "Web Developer",
    annualIncome: "4-6 Lakhs",
    companyName: "Tech Startup",
    city: "Guntur",
    state: "Andhra Pradesh",
    country: "India",
    fatherName: "Satyanarayan Rao",
    fatherOccupation: "Advocate",
    motherName: "Indira Devi",
    motherOccupation: "School Principal",
    siblings: "1 Brother",
    familyType: "Nuclear",
    familyStatus: "Middle Class",
    about: "Young and ambitious developer with a love for creativity. Looking for a patient, loving partner who enjoys adventure as much as tradition.",
    partnerAgeFrom: 25,
    partnerAgeTo: 32,
    partnerHeight: "5'7\" and above",
    partnerEducation: "Graduate",
    partnerOccupation: "Any",
    partnerLocation: "Any",
    photo: null,
    profileFor: "Self",
    mobile: "9841007007",
    email: "divya.s@email.com",
    password: "Test@123",
    verified: true,
    premium: false,
    joinDate: "2026-02-14",
    active: true,
  },
  {
    id: "GNM100208",
    gender: "Female",
    name: "Kavya Bhavanarayana",
    age: 29,
    dob: "1996-09-30",
    height: "5'6\"",
    complexion: "Fair",
    maritalStatus: "Never Married",
    gotra: "Sandilya",
    star: "Visakha",
    rasi: "Tula",
    religion: "Hindu",
    caste: "Naidu",
    subCaste: "Balija Naidu",
    education: "MBA (HR)",
    occupation: "HR Manager",
    annualIncome: "8-10 Lakhs",
    companyName: "HCL Technologies",
    city: "Hyderabad",
    state: "Telangana",
    country: "India",
    fatherName: "Bhavanarayana Goud",
    fatherOccupation: "Business",
    motherName: "Kamala Devi",
    motherOccupation: "Homemaker",
    siblings: "None",
    familyType: "Nuclear",
    familyStatus: "Upper Middle Class",
    about: "HR professional who understands the importance of communication and empathy. Loves cooking, gardening, and long drives. Seeking an equal partner.",
    partnerAgeFrom: 30,
    partnerAgeTo: 37,
    partnerHeight: "5'8\" and above",
    partnerEducation: "Post Graduate",
    partnerOccupation: "Professional",
    partnerLocation: "Hyderabad / Bangalore",
    photo: null,
    profileFor: "Self",
    mobile: "9841008008",
    email: "kavya.b@email.com",
    password: "Test@123",
    verified: true,
    premium: true,
    joinDate: "2026-02-18",
    active: true,
  },
  {
    id: "GNM100209",
    gender: "Female",
    name: "Sravanthi Naidu",
    age: 25,
    dob: "2001-05-12",
    height: "5'3\"",
    complexion: "Wheatish Fair",
    maritalStatus: "Never Married",
    gotra: "Kashyapa",
    star: "Bharani",
    rasi: "Mesha",
    religion: "Hindu",
    caste: "Naidu",
    subCaste: "Kamma Naidu",
    education: "B.Pharm",
    occupation: "Pharmacist",
    annualIncome: "3-5 Lakhs",
    companyName: "MedPlus",
    city: "Vizag",
    state: "Andhra Pradesh",
    country: "India",
    fatherName: "Ramana Naidu",
    fatherOccupation: "Retired Teacher",
    motherName: "Suguna Naidu",
    motherOccupation: "Homemaker",
    siblings: "1 Sister",
    familyType: "Joint",
    familyStatus: "Middle Class",
    about: "A pharmacist with a warm heart and a love for Carnatic music. Looking for a simple, loving partner from the Naidu community.",
    partnerAgeFrom: 26,
    partnerAgeTo: 33,
    partnerHeight: "5'5\" and above",
    partnerEducation: "Graduate",
    partnerOccupation: "Any",
    partnerLocation: "Vizag / Andhra Pradesh",
    photo: null,
    profileFor: "Self",
    mobile: "9841009009",
    email: "sravanthi.n@email.com",
    password: "Test@123",
    verified: true,
    premium: false,
    joinDate: "2026-02-21",
    active: true,
  },
  {
    id: "GNM100210",
    gender: "Female",
    name: "Nandini Veerabhadra",
    age: 26,
    dob: "2000-02-28",
    height: "5'4\"",
    complexion: "Fair",
    maritalStatus: "Never Married",
    gotra: "Bharadwaja",
    star: "Uttara",
    rasi: "Simha",
    religion: "Hindu",
    caste: "Naidu",
    subCaste: "Velama Naidu",
    education: "LLB",
    occupation: "Advocate",
    annualIncome: "6-8 Lakhs",
    companyName: "Self Employed",
    city: "Nellore",
    state: "Andhra Pradesh",
    country: "India",
    fatherName: "Veerabhadra Rao",
    fatherOccupation: "Senior Advocate",
    motherName: "Vijayalakshmi",
    motherOccupation: "Teacher",
    siblings: "1 Brother",
    familyType: "Nuclear",
    familyStatus: "Upper Middle Class",
    about: "A young advocate following in my father's footsteps. Strong believer in justice and family values. Looking for a supportive, understanding partner.",
    partnerAgeFrom: 27,
    partnerAgeTo: 34,
    partnerHeight: "5'6\" and above",
    partnerEducation: "Graduate and above",
    partnerOccupation: "Any Professional",
    partnerLocation: "South India",
    photo: null,
    profileFor: "Self",
    mobile: "9841010010",
    email: "nandini.v@email.com",
    password: "Test@123",
    verified: true,
    premium: false,
    joinDate: "2026-03-01",
    active: true,
  },
  // GROOMS
  {
    id: "GNM100301",
    gender: "Male",
    name: "Venkataramana Choudary",
    age: 29,
    dob: "1996-06-14",
    height: "5'9\"",
    complexion: "Wheatish",
    maritalStatus: "Never Married",
    gotra: "Kashyapa",
    star: "Krittika",
    rasi: "Vrishabha",
    religion: "Hindu",
    caste: "Naidu",
    subCaste: "Kamma Naidu",
    education: "B.Tech (IT)",
    occupation: "Software Engineer",
    annualIncome: "10-12 Lakhs",
    companyName: "Wipro",
    city: "Bangalore",
    state: "Karnataka",
    country: "India",
    fatherName: "Subba Rao Choudary",
    fatherOccupation: "Retired Army Officer",
    motherName: "Mahalakshmi Choudary",
    motherOccupation: "Homemaker",
    siblings: "1 Sister (Married)",
    familyType: "Nuclear",
    familyStatus: "Middle Class",
    about: "Software engineer with a passion for technology and cricket. I am a simple, understanding person who values honesty and family above all. Looking for a compatible, educated partner.",
    partnerAgeFrom: 24,
    partnerAgeTo: 28,
    partnerHeight: "5'2\" and above",
    partnerEducation: "Graduate and above",
    partnerOccupation: "Any",
    partnerLocation: "Any",
    photo: null,
    profileFor: "Self",
    mobile: "9841011011",
    email: "venkat.c@email.com",
    password: "Test@123",
    verified: true,
    premium: true,
    joinDate: "2026-01-08",
    active: true,
  },
  {
    id: "GNM100302",
    gender: "Male",
    name: "Surendra Narasimha Rao",
    age: 31,
    dob: "1994-10-25",
    height: "5'11\"",
    complexion: "Wheatish Fair",
    maritalStatus: "Never Married",
    gotra: "Vasishtha",
    star: "Anuradha",
    rasi: "Vrischika",
    religion: "Hindu",
    caste: "Naidu",
    subCaste: "Velama Naidu",
    education: "MBA (Marketing)",
    occupation: "Marketing Director",
    annualIncome: "20-25 Lakhs",
    companyName: "Unilever India",
    city: "Mumbai",
    state: "Maharashtra",
    country: "India",
    fatherName: "Narasimha Rao",
    fatherOccupation: "Business",
    motherName: "Padmavathi Devi",
    motherOccupation: "Homemaker",
    siblings: "1 Brother",
    familyType: "Nuclear",
    familyStatus: "Affluent",
    about: "I lead a busy professional life but deeply cherish quiet moments at home. I am looking for a partner who complements my personality — warm, educated, and family-oriented.",
    partnerAgeFrom: 25,
    partnerAgeTo: 30,
    partnerHeight: "5'3\" and above",
    partnerEducation: "Post Graduate",
    partnerOccupation: "Professional or Homemaker",
    partnerLocation: "Metro cities preferred",
    photo: null,
    profileFor: "Self",
    mobile: "9841012012",
    email: "surendra.nr@email.com",
    password: "Test@123",
    verified: true,
    premium: true,
    joinDate: "2026-01-12",
    active: true,
  },
  {
    id: "GNM100303",
    gender: "Male",
    name: "Kalyan Veeramachaneni",
    age: 27,
    dob: "1999-02-09",
    height: "5'8\"",
    complexion: "Fair",
    maritalStatus: "Never Married",
    gotra: "Bharadwaja",
    star: "Magha",
    rasi: "Simha",
    religion: "Hindu",
    caste: "Naidu",
    subCaste: "Kapu Naidu",
    education: "B.Tech (Civil)",
    occupation: "Site Engineer",
    annualIncome: "6-8 Lakhs",
    companyName: "L&T Construction",
    city: "Chennai",
    state: "Tamil Nadu",
    country: "India",
    fatherName: "Apparao Veeramachaneni",
    fatherOccupation: "Contractor",
    motherName: "Anasuya Devi",
    motherOccupation: "Homemaker",
    siblings: "2 Sisters (One Married)",
    familyType: "Joint",
    familyStatus: "Middle Class",
    about: "Hardworking civil engineer who loves the outdoors and trekking. I value tradition and am looking for a loving, traditional partner.",
    partnerAgeFrom: 22,
    partnerAgeTo: 27,
    partnerHeight: "5'0\" and above",
    partnerEducation: "Graduate",
    partnerOccupation: "Any",
    partnerLocation: "Tamil Nadu / Andhra Pradesh",
    photo: null,
    profileFor: "Self",
    mobile: "9841013013",
    email: "kalyan.v@email.com",
    password: "Test@123",
    verified: true,
    premium: false,
    joinDate: "2026-01-18",
    active: true,
  },
  {
    id: "GNM100304",
    gender: "Male",
    name: "Praveen Kumar Reddy",
    age: 33,
    dob: "1992-08-17",
    height: "6'0\"",
    complexion: "Wheatish",
    maritalStatus: "Never Married",
    gotra: "Kaundinya",
    star: "Jyeshta",
    rasi: "Vrischika",
    religion: "Hindu",
    caste: "Naidu",
    subCaste: "Balija Naidu",
    education: "MS (Computer Science)",
    occupation: "Data Scientist",
    annualIncome: "35-40 Lakhs",
    companyName: "Google India",
    city: "Hyderabad",
    state: "Telangana",
    country: "India",
    fatherName: "Suresh Reddy",
    fatherOccupation: "Farmer",
    motherName: "Bhavani Devi",
    motherOccupation: "School Teacher",
    siblings: "1 Sister (Married)",
    familyType: "Nuclear",
    familyStatus: "Upper Middle Class",
    about: "A data scientist who grew up in a modest family and worked hard to achieve his goals. Values education, humility, and strong family bonds. Seeking a life partner who shares similar values.",
    partnerAgeFrom: 26,
    partnerAgeTo: 32,
    partnerHeight: "5'2\" and above",
    partnerEducation: "Post Graduate",
    partnerOccupation: "Professional",
    partnerLocation: "Hyderabad",
    photo: null,
    profileFor: "Self",
    mobile: "9841014014",
    email: "praveen.kr@email.com",
    password: "Test@123",
    verified: true,
    premium: true,
    joinDate: "2026-01-22",
    active: true,
  },
  {
    id: "GNM100305",
    gender: "Male",
    name: "Harish Nageswara",
    age: 28,
    dob: "1997-12-03",
    height: "5'10\"",
    complexion: "Fair",
    maritalStatus: "Never Married",
    gotra: "Atri",
    star: "Revati",
    rasi: "Meena",
    religion: "Hindu",
    caste: "Naidu",
    subCaste: "Kamma Naidu",
    education: "MBBS + MD",
    occupation: "Physician",
    annualIncome: "18-22 Lakhs",
    companyName: "AIIMS Hyderabad",
    city: "Hyderabad",
    state: "Telangana",
    country: "India",
    fatherName: "Nageswara Rao",
    fatherOccupation: "Retired Bank Officer",
    motherName: "Kamakshi Devi",
    motherOccupation: "Homemaker",
    siblings: "None",
    familyType: "Nuclear",
    familyStatus: "Upper Middle Class",
    about: "A physician dedicated to healthcare. Outside medicine, I am a quiet, contemplative person who loves reading, chess, and nature walks. Looking for a warm, educated partner.",
    partnerAgeFrom: 24,
    partnerAgeTo: 30,
    partnerHeight: "5'2\" and above",
    partnerEducation: "Graduate and above",
    partnerOccupation: "Doctor or Professional",
    partnerLocation: "Telangana / Andhra Pradesh",
    photo: null,
    profileFor: "Self",
    mobile: "9841015015",
    email: "harish.n@email.com",
    password: "Test@123",
    verified: true,
    premium: true,
    joinDate: "2026-01-28",
    active: true,
  },
  {
    id: "GNM100306",
    gender: "Male",
    name: "Srinivas Bhaskara",
    age: 30,
    dob: "1995-05-20",
    height: "5'8\"",
    complexion: "Wheatish Fair",
    maritalStatus: "Never Married",
    gotra: "Gargya",
    star: "Sravana",
    rasi: "Makara",
    religion: "Hindu",
    caste: "Naidu",
    subCaste: "Velama Naidu",
    education: "CA (Chartered Accountant)",
    occupation: "Finance Manager",
    annualIncome: "15-18 Lakhs",
    companyName: "KPMG",
    city: "Chennai",
    state: "Tamil Nadu",
    country: "India",
    fatherName: "Bhaskara Rao",
    fatherOccupation: "Retired IAS Officer",
    motherName: "Gayathri Devi",
    motherOccupation: "Teacher",
    siblings: "1 Brother",
    familyType: "Nuclear",
    familyStatus: "Upper Middle Class",
    about: "Chartered Accountant with a love for numbers and classical music. I am settled and looking to start a beautiful family. Seeking a cultured, family-oriented partner.",
    partnerAgeFrom: 25,
    partnerAgeTo: 29,
    partnerHeight: "5'2\" and above",
    partnerEducation: "Post Graduate preferred",
    partnerOccupation: "Any",
    partnerLocation: "Chennai / Tamil Nadu",
    photo: null,
    profileFor: "Self",
    mobile: "9841016016",
    email: "srinivas.b@email.com",
    password: "Test@123",
    verified: true,
    premium: false,
    joinDate: "2026-02-03",
    active: true,
  },
  {
    id: "GNM100307",
    gender: "Male",
    name: "Mahesh Kondareddy",
    age: 32,
    dob: "1993-04-08",
    height: "5'9\"",
    complexion: "Wheatish",
    maritalStatus: "Never Married",
    gotra: "Vatsa",
    star: "Dhanistha",
    rasi: "Kumbha",
    religion: "Hindu",
    caste: "Naidu",
    subCaste: "Kamma Naidu",
    education: "B.E. (Mechanical)",
    occupation: "Senior Manager (Manufacturing)",
    annualIncome: "14-16 Lakhs",
    companyName: "Tata Motors",
    city: "Pune",
    state: "Maharashtra",
    country: "India",
    fatherName: "Kondareddy Rao",
    fatherOccupation: "Business",
    motherName: "Anuradha Devi",
    motherOccupation: "Homemaker",
    siblings: "2 Sisters (Both Married)",
    familyType: "Joint",
    familyStatus: "Middle Class",
    about: "A grounded, hard-working professional. I believe family is the foundation of happiness. I am looking for a partner who is warm, understanding, and ready to build a home together.",
    partnerAgeFrom: 25,
    partnerAgeTo: 30,
    partnerHeight: "5'2\" and above",
    partnerEducation: "Graduate",
    partnerOccupation: "Any",
    partnerLocation: "Maharashtra / Andhra Pradesh",
    photo: null,
    profileFor: "Self",
    mobile: "9841017017",
    email: "mahesh.k@email.com",
    password: "Test@123",
    verified: true,
    premium: false,
    joinDate: "2026-02-07",
    active: true,
  },
  {
    id: "GNM100308",
    gender: "Male",
    name: "Aravind Seshadri Naidu",
    age: 26,
    dob: "2000-01-30",
    height: "5'7\"",
    complexion: "Fair",
    maritalStatus: "Never Married",
    gotra: "Sandilya",
    star: "Pushya",
    rasi: "Kataka",
    religion: "Hindu",
    caste: "Naidu",
    subCaste: "Balija Naidu",
    education: "B.Tech (EEE)",
    occupation: "Electrical Engineer",
    annualIncome: "5-7 Lakhs",
    companyName: "BHEL",
    city: "Vizag",
    state: "Andhra Pradesh",
    country: "India",
    fatherName: "Seshadri Naidu",
    fatherOccupation: "Retired APSRTC Employee",
    motherName: "Lalitha Naidu",
    motherOccupation: "Teacher",
    siblings: "1 Brother",
    familyType: "Nuclear",
    familyStatus: "Middle Class",
    about: "Calm and caring engineer who enjoys photography and cooking. Looking for a like-minded partner who appreciates simplicity and laughter in life.",
    partnerAgeFrom: 22,
    partnerAgeTo: 27,
    partnerHeight: "5'0\" and above",
    partnerEducation: "Graduate",
    partnerOccupation: "Any",
    partnerLocation: "Vizag preferred",
    photo: null,
    profileFor: "Self",
    mobile: "9841018018",
    email: "aravind.sn@email.com",
    password: "Test@123",
    verified: true,
    premium: false,
    joinDate: "2026-02-12",
    active: true,
  },
  {
    id: "GNM100309",
    gender: "Male",
    name: "Ravi Teja Gangavarapu",
    age: 29,
    dob: "1996-07-19",
    height: "5'8\"",
    complexion: "Wheatish Fair",
    maritalStatus: "Never Married",
    gotra: "Bharadwaja",
    star: "Shatabhisha",
    rasi: "Kumbha",
    religion: "Hindu",
    caste: "Naidu",
    subCaste: "Kapu Naidu",
    education: "B.Tech + MBA",
    occupation: "Product Manager",
    annualIncome: "18-22 Lakhs",
    companyName: "Flipkart",
    city: "Bangalore",
    state: "Karnataka",
    country: "India",
    fatherName: "Gangavarapu Rao",
    fatherOccupation: "Retired Government Officer",
    motherName: "Visalakshi",
    motherOccupation: "Homemaker",
    siblings: "1 Sister (Married)",
    familyType: "Nuclear",
    familyStatus: "Upper Middle Class",
    about: "A product guy by day, a foodie and music lover by evening. I am focused and driven professionally, but deeply value family time. Looking for a partner who is independent yet family-oriented.",
    partnerAgeFrom: 25,
    partnerAgeTo: 30,
    partnerHeight: "5'2\" and above",
    partnerEducation: "Graduate and above",
    partnerOccupation: "Professional or Homemaker",
    partnerLocation: "Bangalore",
    photo: null,
    profileFor: "Self",
    mobile: "9841019019",
    email: "raviteja.g@email.com",
    password: "Test@123",
    verified: true,
    premium: true,
    joinDate: "2026-02-15",
    active: true,
  },
  {
    id: "GNM100310",
    gender: "Male",
    name: "Deepak Narasimhulu",
    age: 34,
    dob: "1992-03-22",
    height: "6'1\"",
    complexion: "Wheatish",
    maritalStatus: "Never Married",
    gotra: "Kashyapa",
    star: "Poorvabhadra",
    rasi: "Kumbha",
    religion: "Hindu",
    caste: "Naidu",
    subCaste: "Velama Naidu",
    education: "PhD (Physics)",
    occupation: "Research Scientist",
    annualIncome: "20-25 Lakhs",
    companyName: "ISRO",
    city: "Bangalore",
    state: "Karnataka",
    country: "India",
    fatherName: "Narasimhulu Rao",
    fatherOccupation: "Agriculture",
    motherName: "Kamala Bai",
    motherOccupation: "Homemaker",
    siblings: "1 Sister",
    familyType: "Joint",
    familyStatus: "Middle Class",
    about: "Scientist at ISRO, hailing from a simple agricultural background. I believe in the power of education and family. Looking for an intellectually curious, warm partner who values both science and tradition.",
    partnerAgeFrom: 27,
    partnerAgeTo: 33,
    partnerHeight: "5'2\" and above",
    partnerEducation: "Post Graduate",
    partnerOccupation: "Any",
    partnerLocation: "Bangalore / South India",
    photo: null,
    profileFor: "Self",
    mobile: "9841020020",
    email: "deepak.n@email.com",
    password: "Test@123",
    verified: true,
    premium: true,
    joinDate: "2026-02-20",
    active: true,
  },
];

const MOCK_SUCCESS_STORIES = [
  {
    id: "SS001",
    brideName: "Lakshmi & Ravi",
    brideProfile: "GNM100201",
    groomProfile: "GNM100301",
    marriedDate: "February 2025",
    testimonial: "We found each other through Global Naidu Matrimony and it was like destiny. The platform made it easy to connect, and we are now happily married with the blessings of our families. Thank you GNM!",
    city: "Chennai",
  },
  {
    id: "SS002",
    brideName: "Padmavathi & Surendra",
    brideProfile: "GNM100202",
    groomProfile: "GNM100302",
    marriedDate: "March 2025",
    testimonial: "After years of searching, we found the perfect match here. The verified profiles gave us confidence, and our families connected beautifully. Global Naidu Matrimony is truly a blessing!",
    city: "Hyderabad",
  },
  {
    id: "SS003",
    brideName: "Meenakshi & Harish",
    brideProfile: "GNM100205",
    groomProfile: "GNM100305",
    marriedDate: "January 2026",
    testimonial: "We both were looking for someone who understood our values. GNM's detailed profiles helped us find exactly that. Our wedding was the most beautiful day of our lives!",
    city: "Hyderabad",
  },
  {
    id: "SS004",
    brideName: "Radhika & Praveen",
    brideProfile: "GNM100204",
    groomProfile: "GNM100304",
    marriedDate: "December 2024",
    testimonial: "Two engineers finding each other — what are the odds? GNM made it happen! The platform is intuitive, the profiles are genuine, and the process was smooth. Highly recommended!",
    city: "Bangalore",
  },
  {
    id: "SS005",
    brideName: "Kavya & Ravi Teja",
    brideProfile: "GNM100208",
    groomProfile: "GNM100309",
    marriedDate: "November 2024",
    testimonial: "We were both skeptical about online matrimony, but GNM changed our minds. The team was helpful and supportive throughout our journey to finding love!",
    city: "Hyderabad",
  },
  {
    id: "SS006",
    brideName: "Anitha & Srinivas",
    brideProfile: "GNM100206",
    groomProfile: "GNM100306",
    marriedDate: "October 2024",
    testimonial: "Doctor meets CA — a perfect match made on GNM! Everything from the profile format to the interest-sending process was seamless. We are grateful every day!",
    city: "Chennai",
  },
];

// =============================================
// DATA MANAGEMENT (FIRESTORE + LOCAL CACHE)
// =============================================
async function initializeApp() {
  if (!db) return;
  
  // Seed initial data if Firestore is empty
  const snapshot = await db.collection("profiles").limit(1).get();
  if (snapshot.empty) {
    console.log("Seeding initial data to Firestore...");
    const batch = db.batch();
    
    MOCK_PROFILES.forEach(p => {
      const ref = db.collection("profiles").doc(p.id);
      batch.set(ref, p);
    });
    
    MOCK_SUCCESS_STORIES.forEach(s => {
      const ref = db.collection("success_stories").doc(s.id);
      batch.set(ref, s);
    });
    
    await batch.commit();
    localStorage.setItem("gnm_initialized", "true");
  }
}

async function getAllProfiles() {
  if (!db) return JSON.parse(localStorage.getItem("gnm_profiles") || "[]");
  const snapshot = await db.collection("profiles").get();
  return snapshot.docs.map(doc => doc.data());
}

async function getProfileById(id) {
  if (!db) {
    const profiles = JSON.parse(localStorage.getItem("gnm_profiles") || "[]");
    return profiles.find((p) => p.id === id) || null;
  }
  const doc = await db.collection("profiles").doc(id).get();
  return doc.exists ? doc.data() : null;
}

async function saveProfile(profile) {
  if (!db) {
    const profiles = JSON.parse(localStorage.getItem("gnm_profiles") || "[]");
    const idx = profiles.findIndex((p) => p.id === profile.id);
    if (idx > -1) profiles[idx] = profile;
    else profiles.push(profile);
    localStorage.setItem("gnm_profiles", JSON.stringify(profiles));
    return;
  }
  await db.collection("profiles").doc(profile.id).set(profile, { merge: true });
}

async function deleteProfile(id) {
  if (!db) {
    let profiles = JSON.parse(localStorage.getItem("gnm_profiles") || "[]");
    profiles = profiles.filter((p) => p.id !== id);
    localStorage.setItem("gnm_profiles", JSON.stringify(profiles));
    return;
  }
  await db.collection("profiles").doc(id).delete();
}

async function getSuccessStories() {
  if (!db) return JSON.parse(localStorage.getItem("gnm_success_stories") || "[]");
  const snapshot = await db.collection("success_stories").get();
  return snapshot.docs.map(doc => doc.data());
}

async function saveSuccessStory(story) {
  if (!db) {
    const stories = JSON.parse(localStorage.getItem("gnm_success_stories") || "[]");
    const idx = stories.findIndex((s) => s.id === story.id);
    if (idx > -1) stories[idx] = story;
    else stories.push(story);
    localStorage.setItem("gnm_success_stories", JSON.stringify(stories));
    return;
  }
  await db.collection("success_stories").doc(story.id).set(story, { merge: true });
}

async function deleteSuccessStory(id) {
  if (!db) {
    let stories = JSON.parse(localStorage.getItem("gnm_success_stories") || "[]");
    stories = stories.filter((s) => s.id !== id);
    localStorage.setItem("gnm_success_stories", JSON.stringify(stories));
    return;
  }
  await db.collection("success_stories").doc(id).delete();
}

async function getInterests() {
  if (!db) return JSON.parse(localStorage.getItem("gnm_interests") || "[]");
  const snapshot = await db.collection("interests").get();
  return snapshot.docs.map(doc => doc.data());
}

async function saveInterest(interest) {
  if (!db) {
    const interests = JSON.parse(localStorage.getItem("gnm_interests") || "[]");
    interests.push(interest);
    localStorage.setItem("gnm_interests", JSON.stringify(interests));
    return;
  }
  await db.collection("interests").add(interest);
}

// =============================================
// SESSION MANAGEMENT
// =============================================
function getCurrentUser() {
  const session = localStorage.getItem("gnm_session");
  if (!session) return null;
  return JSON.parse(session);
}

function setCurrentUser(profile) {
  localStorage.setItem("gnm_session", JSON.stringify(profile));
}

function logout() {
  localStorage.removeItem("gnm_session");
  window.location.href = "index.html";
}

function requireLogin() {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = "login.html";
    return null;
  }
  return user;
}

// =============================================
// UTILITY FUNCTIONS
// =============================================
async function generateProfileId() {
  const profiles = await getAllProfiles();
  const maxId = profiles.reduce((max, p) => {
    const num = parseInt(p.id.replace("GNM", ""));
    return num > max ? num : max;
  }, 100400);
  return `GNM${maxId + 1}`;
}

async function generateStoryId() {
  const stories = await getSuccessStories();
  return `SS${String(stories.length + 1).padStart(3, "0")}`;
}

function formatAge(dob) {
  if (!dob) return "N/A";
  const today = new Date();
  const birth = new Date(dob);
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return age;
}

function getInitials(name) {
  if (!name) return "?";
  const words = name.trim().split(" ");
  return words.length > 1
    ? words[0][0].toUpperCase() + words[1][0].toUpperCase()
    : words[0][0].toUpperCase();
}

function getAvatarColor(gender) {
  return gender === "Female"
    ? "linear-gradient(135deg, #e91e8c, #c2185b)"
    : "linear-gradient(135deg, #4a90d9, #1a5276)";
}

function truncate(str, n) {
  return str && str.length > n ? str.slice(0, n - 1) + "…" : str;
}

function showToast(message, type = "success") {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.style.cssText =
      "position:fixed;top:20px;right:20px;z-index:9999;display:flex;flex-direction:column;gap:10px;";
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  const colors = {
    success: "#2e7d32",
    error: "#c62828",
    info: "#1565c0",
    warning: "#e65100",
  };
  toast.style.cssText = `background:${colors[type] || colors.success};color:white;padding:14px 22px;border-radius:8px;box-shadow:0 4px 16px rgba(0,0,0,0.2);font-family:Inter,sans-serif;font-size:14px;font-weight:500;max-width:320px;animation:toastIn 0.3s ease;`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = "toastOut 0.3s ease forwards";
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Update nav based on login state
function updateNav() {
  const user = getCurrentUser();
  const loginLinks = document.querySelectorAll(".nav-login-link");
  const registerLinks = document.querySelectorAll(".nav-register-link");
  const dashboardLinks = document.querySelectorAll(".nav-dashboard-link");
  const logoutLinks = document.querySelectorAll(".nav-logout-link");
  const userNameEls = document.querySelectorAll(".nav-username");

  if (user) {
    loginLinks.forEach((el) => (el.style.display = "none"));
    registerLinks.forEach((el) => (el.style.display = "none"));
    dashboardLinks.forEach((el) => (el.style.display = ""));
    logoutLinks.forEach((el) => (el.style.display = ""));
    userNameEls.forEach((el) => (el.textContent = user.name.split(" ")[0]));
  } else {
    loginLinks.forEach((el) => (el.style.display = ""));
    registerLinks.forEach((el) => (el.style.display = ""));
    dashboardLinks.forEach((el) => (el.style.display = "none"));
    logoutLinks.forEach((el) => (el.style.display = "none"));
  }
}

// Initialize on load
document.addEventListener("DOMContentLoaded", () => {
  initializeApp();
  updateNav();
});
