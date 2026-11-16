// Initial Data for SkinCure E-Learning Platform
// Clean state: Only the primary administrator account is configured.
const seedUsers = [
  {
    id: "u-admin-01",
    email: "admin@skinecure.com",
    password_hash: "$2a$10$7EqJtq98hPqEX7fNZaFWoO.8Tj9F2e6LpQ1Zk/3aX5m6u7y8z9w0a", // admin123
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
