// Initial Data for SkinCure E-Learning Platform
// Compte Administrateur Officiel :
// User     : admin
// Password : admin
const seedUsers = [
  {
    id: "u-admin-01",
    username: "admin",
    email: "admin",
    password: "admin",
    password_hash: "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy", // "admin"
    full_name: "Administrateur SkinCure",
    role: "admin",
    specialty: "Direction Pédagogique & Administration",
    avatar_url: "/logo.png",
    status: "active"
  }
];

// No fake courses - starts clean
const seedCourses = [];

// No fake transactions - starts clean
const seedTransactions = [];

module.exports = {
  seedUsers,
  seedCourses,
  seedTransactions
};
