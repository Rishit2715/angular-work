// let number1 = 10;
// let number2 = 20;
// var number3 = 30;
// const number4 = 40;


// function addition(){}

//     let number1 = 10;
// let number2 = 20;
// console.log(typeof(number1+number2));

// var arr=[1,2,3]
// console.log(typeof(arr));

// var firstname = "rishit"
// var lastname = "rathod"
// var name = firstname + lastname
// console.log(name[0]);




// let text = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
// let length = text.length;

// console.log(text.charAt(0));
// console.log(text.charCodeAt(0));
// console.log(text.codePointAt(0));
// console.log(text.concat("123")); 
// console.log(text.endsWith("Z"));
// console.log(text.includes("ABC"));
// console.log(text.indexOf("A")); 
// console.log(text.lastIndexOf("A")); 
// console.log(text.match(/[A-Z]/g)); 
// console.log(text.repeat(2)); 
// console.log(text.replace("A", "a")); 
// console.log(text.replaceAll("A", "a")); 
// console.log(text.search("Z")); 
// console.log(text.slice(0, 3)); 
// console.log(text.split("")); 
// console.log(text.startsWith("A")); 
// console.log(text.substring(0, 3)); 
// console.log(text.toLowerCase()); 
// console.log(text.toUpperCase()); 
// console.log(text.trim()); 
// console.log(text.trimStart()); 
// console.log(text.trimEnd()); 
// console.log(text.valueOf()); 


// players=["Rishit", "Rathod", "hello", "world"];
// players2=["jay", "patel", "hello", "world"];

// // players.push("new player");
// console.log(players.length);
// console.log(players.join("-"));

// console.log(players
//     + players2);


// console.log(players.concat(players2));
// console.log(players.includes("Rishit"));
// console.log(players.indexOf("hello"));
// console.log(players.slice(1, 3));
// console.log(players);
// console.log(players.splice(1, 2, "new player"));
// console.log(players);
// players.sort();
// console.log("after sorted "+players);

// console.log(players.reverse());
// console.log(players.toString());
// console.log(players.join(", "));

// console.log(players.pop());
// console.log(players); 
// console.log(players.shift());
// console.log(players);
// console.log(players.unshift("new player at start"));
// console.log(players);
// console.log(players.indexOf("Rishit"));
// console.log(players.lastIndexOf("Rishit"));




// function calculateTotalWithTax(products, taxRate) {
//   const total = products.reduce((sum, price) => {
//     const priceWithTax = price + (price * taxRate);
//     return sum + priceWithTax;
//   }, 0);
  
//   return total;
// }

// const productPrices = [100, 200, 300, 150]; 
// const taxRate = 0.18;

// const totalAmount = calculateTotalWithTax(productPrices, taxRate);
// console.log("Total amount after tax:", totalAmount.toFixed(2));




// function categorizeNumbers(arr) {
//     const even = [];
//     const odd = [];
//     const divisibleBy3Not2 = [];

//     arr.forEach(num => {
//         if (num % 2 === 0) {
//             even.push(num);
//         } else {
//             odd.push(num);
//         }

//         if (num % 3 === 0 && num % 2 !== 0) {
//             divisibleBy3Not2.push(num);
//         }
//     });

//     return { even, odd, divisibleBy3Not2 };
// }

// const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
// const { even, odd, divisibleBy3Not2 } = categorizeNumbers(nums);
// console.log("Even:", even);
// console.log("Odd:", odd);
// console.log("Divisible by 3 but not by 2:", divisibleBy3Not2);



// function findDuplicates(arr) {

//     const seen = {};    
//     const duplicates = [];
//     for (let i = 0; i < arr.length; i++) {
//         const num = arr[i];
//         if (seen[num]) {
//             if (!duplicates.includes(num)) {
//                 duplicates.push(num);
//             }
//         } else {
//             seen[num] = true;
//         }
//     }

//     return duplicates;

// }

// const input = [1, 2, 3, 4, 2, 1, 3, 5, 3, 6, 1];
// const dupes = findDuplicates(input);
// console.log("Duplicates:", dupes);




// function removeWhitespaces(str) {
//     return str.split(' ').join('');
// }

// const input = "a b c d";
// const output = removeWhitespaces(input);
// console.log(output); 




// function areRotations(str1, str2) {
//     if (str1.length !== str2.length) return false;

//     return (str1 + str1).includes(str2);
// }


// const s1 = "abcd";
// const s2 = "cdab";
// const result = areRotations(s1, s2);
// console.log(result); 

// let user = {
//     name: "Rishit",
//     age: 25,
//     email: "rishit@example.com",
//     blogs: ["blog1", "blog2", "blog3"],
//     login: function() {
//         console.log(`${this.name}  has logged in`);
//     },
//     logout:() => {
//         console.log(`${user.name} has logged out`);
//     }
// };

// console.log(user);
// console.log(typeof user);
// console.log(user.name);
// console.log(user.age);
// console.log(user.email);
// console.log(user.blogs);
// console.log(user.blogs[0]);
// user.name = "Rishit Rathod";
// console.log(user.name);

// const key = "email";
// console.log(user.key);

// user.logout();


//create an object as blog contains title author content  publish() unpublish() methods
// create array of blogs and print them on console using a user defined method

// let blog = {
//     title: "My First Blog",
//     author: "Rishit",
//     content: "This is the content of my first blog.",
//     published: false,
//     publish: function() {
//         this.published = false;
//         console.log(`Blog titled "${this.title}" has been published.`);
//     },
//     unpublish: function() {
//         this.published = true;
//         console.log(`Blog titled "${this.title}" has been unpublished.`);
//     }
// };
// let blog2 = {
//     title: "My Second Blog",
//     author: "Jay",
//     content: "This is the content of my second blog.",
//     published : true,
//     publish: function() {
//         this.published = true;
//         console.log(`Blog titled "${this.title}" has been published.`);
//     },
//     unpublish: function() {
//         this.published = false;
//         console.log(`Blog titled "${this.title}" has been unpublished.`);
//     }
// };

// let blogs = [blog, blog2];

// function printBlogs(blogsArray) {
//     blogsArray.forEach(blog => {
//         console.log(`Title: ${blog.title}`);
//         console.log(`Author: ${blog.author}`);
//         console.log(`Content: ${blog.content}`);
//         if (blog.published) {
//             blog.publish();
//         } else {
//             blog.unpublish();
//         }
//     });
// }


// printBlogs(blogs);



// function Blog(title, author, content) {
//     this.title = title;
//     this.author = author;
//     this.content = content;


//     this.publish = function () {
//     }

//     this.unpublish = function () {
//     }
// }

// blog1 = new Blog("JAVA", "SWAPNIL", "This is Java");
// blogs = [new Blog("JavaScript", "hello ", "This is JavaScript"), new Blog("Python", "hello", "This is Python")];

// console.log(blog1);
// console.log(blogs);




// function Blog(title, content, author) {
//     this.title = title;
//     this.content = content;
//     this.author = author;
//     this.published = false;

//     this.publish = function () {
//         this.published = true;
//     };

//     this.unpublish = function () {
//         this.published = false;
//     };
// }

// function User(username) {
//     this.username = username;
//     this.isLoggedIn = false;
//     this.blogs = [];

//     this.login = function () {
//         this.isLoggedIn = true;
//         console.log(`${this.username} logged in.`);
//     };

//     this.logout = () => {
//         this.isLoggedIn = false;
//         console.log(`${this.username} logged out.`);
//     };

//     this.createBlog = function (title, content) {
//         if (!this.isLoggedIn) {
//             console.log("Please login to create a blog.");
//             return;
//         }

//         const newBlog = new Blog(title, content, this.username);
//         newBlog.publish(); 
//         this.blogs.push(newBlog);
//         console.log(`Blog "${title}" created and published.`);
//     };

//     this.unpublishBlog = function (title) {
//         const blog = this.blogs.find(b => b.title === title);
//         if (blog) {
//             blog.unpublish();
//             console.log(`Blog "${title}" has been unpublished.`);
//         } else {
//             console.log(`No blog found with title "${title}".`);
//         }
//     };

//     this.listBlogs = function () {
//         console.log(`Blogs by ${this.username}:`);
//         this.blogs.forEach(blog => {
//             console.log(`- ${blog.title} [${blog.published ? "Published" : "Unpublished"}]`);
//         });
//     };

//     this.searchBlogs = function (keyword) {
//         const result = this.blogs.filter(blog =>
//             blog.title.includes(keyword) || blog.content.includes(keyword)
//         );
//         console.log(`Search results for "${keyword}":`);
//         result.forEach(blog => {
//             console.log(`- ${blog.title}`);
//         });
//     };

//     this.countPublishedBlogs = function () {
//         const count = this.blogs.filter(blog => blog.published).length;
//         console.log(`Total published blogs: ${count}`);
//         return count;
//     };
// }


// const user1 = new User("Rishit");

// user1.login();
// user1.createBlog("JavaScript learning", "learning javascript is crazy");
// user1.createBlog("angular learning", "I learned lifecycle today.");
// user1.unpublishBlog("angular learning");
// user1.listBlogs();
// user1.searchBlogs("JS");
// user1.countPublishedBlogs();
// user1.logout();



    // let players = ["Virat", "Rohit", "Sachin", "Rahul"];
    // const playerTable = document.querySelector('.table');
    // let count = 1;

    // players.forEach(player => {
    //   playerTable.innerHTML += "<tr><td>" + (count++) + "</td><td>" + player + "</td></tr>";
    // });


// const allP = document.querySelectorAll('p');
// allP.forEach(para => {
//     const text = para.textContent.trim().toLowerCase();
//     if (text.includes('error')) 
//         para.classList.add('error');
//     if (text.includes('success'))
//         para.classList.add('success');
// });


// const nameInput = document.querySelector('.nameTxt');
// const submitButton = document.querySelector('.submit');
// const displayDiv = document.querySelector('.displayDiv');

// submitButton.addEventListener('click',  () => {
//   displayDiv.innerText = `${nameInput.value}`;
//   nameInput.value = ''; 
// });


// const inputTxt = document.querySelector('.inputTxt');
// const outputTxt = document.querySelector('.outputTxt');
// inputTxt.addEventListener('input', () => {
//   outputTxt.value = inputTxt.value.toUpperCase();
// });

