// usecase.js
const TestCase = require("../models/testCase"); 
//const mongoose = require("mongoose");

const defaultTestCases = [
  // Login Module
  { module: "login", testCaseId: "LOGIN_001", title: "Login with valid credentials", expectedResult: "User logged in successfully and redirected to dashboard" },
  { module: "login", testCaseId: "LOGIN_002", title: "Login with invalid password", expectedResult: "Error message displayed: Invalid credentials" },
  { module: "login", testCaseId: "LOGIN_003", title: "Login with unregistered email", expectedResult: "Error message displayed: User not found" },
  { module: "login", testCaseId: "LOGIN_004", title: "Login with empty email field", expectedResult: "Validation message shown for email field" },
  { module: "login", testCaseId: "LOGIN_005", title: "Login with empty password field", expectedResult: "Validation message shown for password field" },
  { module: "login", testCaseId: "LOGIN_006", title: "Login with invalid email format", expectedResult: "Validation error for email format" },

  // Dashboard Module
  { module: "dashboard", testCaseId: "DASH_001", title: "Dashboard loads after login", expectedResult: "Dashboard page loads with user data" },
  { module: "dashboard", testCaseId: "DASH_002", title: "Dashboard without authentication", expectedResult: "User redirected to login page" },
  { module: "dashboard", testCaseId: "DASH_003", title: "Dashboard loads with no projects", expectedResult: "Empty state message displayed" },
  { module: "dashboard", testCaseId: "DASH_004", title: "Dashboard refresh", expectedResult: "Latest data loaded successfully" },

  // Registration Module
  { module: "registration", testCaseId: "REG_001", title: "Signup with valid details", expectedResult: "User account created successfully" },
  { module: "registration", testCaseId: "REG_002", title: "Signup with existing email", expectedResult: "Error message displayed: User already exists" },
  { module: "registration", testCaseId: "REG_003", title: "Signup with weak password", expectedResult: "Password validation error displayed" },
  { module: "registration", testCaseId: "REG_004", title: "Signup with empty fields", expectedResult: "Validation messages shown for required fields" },
  { module: "registration", testCaseId: "REG_005", title: "Signup with invalid email format", expectedResult: "Email format validation error displayed" },

  // Profile Module
  { module: "profile", testCaseId: "PRO_001", title: "Update profile with valid data", expectedResult: "Profile updated successfully" },
  { module: "profile", testCaseId: "PRO_002", title: "Update profile with invalid data", expectedResult: "Validation error message displayed" },
  { module: "profile", testCaseId: "PRO_003", title: "Upload valid profile picture", expectedResult: "Profile picture uploaded successfully" },
  { module: "profile", testCaseId: "PRO_004", title: "Upload unsupported file format", expectedResult: "File format validation error displayed" },

  // Settings Module
  { module: "settings", testCaseId: "SET_001", title: "Change password with valid inputs", expectedResult: "Password updated successfully" },
  { module: "settings", testCaseId: "SET_002", title: "Change password with incorrect old password", expectedResult: "Error message displayed: Incorrect old password" },
  { module: "settings", testCaseId: "SET_003", title: "Save notification settings", expectedResult: "Settings saved successfully" },
  { module: "settings", testCaseId: "SET_004", title: "Save settings with invalid values", expectedResult: "Validation error displayed" },

  // Notifications Module
  { module: "notifications", testCaseId: "NOT_001", title: "Receive notifications", expectedResult: "Notifications displayed" },
  { module: "notifications", testCaseId: "NOT_002", title: "Mark notifications as read", expectedResult: "Notifications updated" },
  { module: "notifications", testCaseId: "NOT_003", title: "Delete notifications", expectedResult: "Notification removed" },
  { module: "notifications", testCaseId: "NOT_004", title: "Notification settings updated", expectedResult: "Settings saved" },
  { module: "notifications", testCaseId: "NOT_005", title: "Push notification received", expectedResult: "Notification shown" },

  // Search Module
  { module: "search", testCaseId: "SRC_001", title: "Search with valid keyword", expectedResult: "Results displayed" },
  { module: "search", testCaseId: "SRC_002", title: "Search with no results", expectedResult: "No results message" },
  { module: "search", testCaseId: "SRC_003", title: "Search with special characters", expectedResult: "Error handled gracefully" },

  // API Module
  { module: "api", testCaseId: "API_001", title: "GET API returns 200", expectedResult: "Data returned" },
  { module: "api", testCaseId: "API_002", title: "POST API creates resource", expectedResult: "Resource created" },
  { module: "api", testCaseId: "API_003", title: "PUT API updates resource", expectedResult: "Resource updated" },

  // Mobile Module
  { module: "mobile", testCaseId: "MOB_001", title: "Mobile app login", expectedResult: "Logged in" },
  { module: "mobile", testCaseId: "MOB_002", title: "Mobile app dashboard loads", expectedResult: "Dashboard visible" },
  { module: "mobile", testCaseId: "MOB_003", title: "Mobile push notifications", expectedResult: "Notification received" },
  { module: "mobile", testCaseId: "MOB_004", title: "Mobile app offline mode", expectedResult: "Data cached" },
  { module: "mobile", testCaseId: "MOB_005", title: "Mobile app settings updated", expectedResult: "Settings saved" },

  // Logout
  { module: "logout", testCaseId: "LOUT_001", title: "Logout with valid credentials", expectedResult: "User logged in" },

  // Forget Password/Reset Password 
  { module: "password", testCaseId: "PASS_001", title: "Forgot password with registered email", expectedResult: "Password reset link or OTP sent successfully" },
  { module: "password", testCaseId: "PASS_002", title: "Forgot password with unregistered email", expectedResult: "Error message displayed: Email not found" },
  { module: "password", testCaseId: "PASS_003", title: "Reset password with valid token", expectedResult: "Password reset successfully" },
  { module: "password", testCaseId: "PASS_004", title: "Reset password with expired token", expectedResult: "Error message displayed: Token expired" },
];

async function seedTestCases() {
  const count = await TestCase.countDocuments();
  if (count === 0) {
    await TestCase.insertMany(defaultTestCases);
    console.log("Default test cases seeded!");
  } else {
    console.log("Test cases already exist, skipping seed.");
  }
}
module.exports = seedTestCases;
