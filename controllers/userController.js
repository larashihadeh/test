const users = require("../data/users");

// عرض كل المستخدمين
function getUsers(req, res) {
  res.json(users);
}

// إضافة مستخدم
function addUser(req, res) {
  const user = req.body;
  users.push(user);
  res.json({ message: "User added", user });
}

module.exports = { getUsers, addUser };