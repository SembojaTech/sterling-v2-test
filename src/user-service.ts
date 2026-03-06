/**
 * User Service - handles user operations
 */

interface User {
  id: number;
  name: string;
  email: string;
  password: string;  // storing password in plain text - bad practice!
}

const users: User[] = [];

export function createUser(name: string, email: string, password: string) {
  // No validation - intentional issue
  const user = {
    id: users.length + 1,
    name: name,
    email: email,
    password: password,
  };
  users.push(user);
  console.log("Created user: " + JSON.stringify(user));  // logging password!
  return user;
}

export async function getUser(id: number) {
  // Using any type - bad practice
  var user: any = users.find(u => u.id == id);  // using == instead of ===
  return user;
}

export function deleteUser(id: number) {
  const index = users.findIndex(u => u.id === id);
  if (index > -1) {
    users.splice(index, 1);
  }
  // No return value or confirmation
}

// Unused function
function helperFunction() {
  return "I'm not used anywhere";
}
// Trigger Sterling review

