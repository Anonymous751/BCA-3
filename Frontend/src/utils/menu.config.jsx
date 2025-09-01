// src/utils/menu.config.js
export const menuConfig = {
  Guest: [
     { name: "Blogs", path: "guest/blogs" },
    { name: "Home", path: "/" },
    { name: "Login", path: "/login" },
    { name: "Register", path: "/register" },
  ],
  Reader: [
     { name: "Blogs", path: "reader/blogs" },
    { name: "Home", path: "/" },
    { name: "Profile", path: "/profile" },
  ],
  Author: [
     { name: "Blogs", path: "author/blogs" },
    { name: "Home", path: "/" },
      { name: "Create Blog", path: "/author/create-blog" },
    { name: "Profile", path: "/profile" },
  ],
  Admin: [
     { name: "Blogs", path: "admin/blogs" },
    { name: "Dashboard", path: "/admin" },
    { name: "Users", path: "/admin/users" }
  ],
};
