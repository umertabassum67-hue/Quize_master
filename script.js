document.addEventListener("DOMContentLoaded", function () {

    const categoryLinks = document.querySelectorAll(".category-card a");
    const setupSection = document.getElementById("quizSetup");
    const selectedCategory = document.getElementById("selectedCategory");
    const difficultyButtons = document.querySelectorAll(".difficulty-btn");
    const startQuizBtn = document.getElementById("startQuizBtn");

    const quizSection = document.getElementById("quizSection");
    const quizContainer = document.getElementById("quizContainer");
    const resultContainer = document.getElementById("resultContainer");

    const quizCategory = document.getElementById("quizCategory");
    const questionText = document.getElementById("questionText");
    const answerOptions = document.getElementById("answerOptions");
    const questionNumber = document.getElementById("questionNumber");
    const scoreDisplay = document.getElementById("score");
    const timerDisplay = document.getElementById("timer");
    const progressFill = document.getElementById("progressFill");
    const answerMessage = document.getElementById("answerMessage");
    const nextBtn = document.getElementById("nextBtn");
    const restartBtn = document.getElementById("restartBtn");

    let currentCategory = "";
    let currentDifficulty = "Easy";
    let questions = [];
    let currentQuestion = 0;
    let score = 0;
    let correctCount = 0;
    let wrongCount = 0;
    let timeLeft = 20;
    let timerInterval;
    let answered = false;
let playerName = "";

    

    const questionBanks = {

        Easy: [
            {
                question: "What does HTML stand for?",
                options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Tool Multi Language", "Home Text Markup Language"],
                answer: 0
            },
            {
                question: "Which language is used to style web pages?",
                options: ["HTML", "CSS", "Python", "SQL"],
                answer: 1
            },
            {
                question: "Which symbol is used for an ID selector in CSS?",
                options: [".", "#", "*", "&"],
                answer: 1
            },
            {
                question: "Which language makes web pages interactive?",
                options: ["CSS", "HTML", "JavaScript", "XML"],
                answer: 2
            },
            {
                question: "Which HTML tag creates a hyperlink?",
                options: ["<link>", "<a>", "<href>", "<url>"],
                answer: 1
            },
            {
                question: "Which HTML tag creates the largest heading?",
                options: ["<h6>", "<head>", "<h1>", "<heading>"],
                answer: 2
            },
            {
                question: "Which CSS property changes text color?",
                options: ["font-style", "background", "color", "text-size"],
                answer: 2
            },
            {
                question: "Which keyword can declare a variable in JavaScript?",
                options: ["var", "int", "string", "define"],
                answer: 0
            },
            {
                question: "Which HTML tag adds an image?",
                options: ["<picture>", "<img>", "<image>", "<src>"],
                answer: 1
            },
            {
                question: "What does CSS stand for?",
                options: ["Computer Style Sheets", "Creative Style System", "Cascading Style Sheets", "Colorful Style Sheets"],
                answer: 2
            },
            {
                question: "Which method displays a popup message in JavaScript?",
                options: ["console.log()", "alert()", "print()", "message()"],
                answer: 1
            },
            {
                question: "Which HTML attribute specifies an image path?",
                options: ["href", "link", "src", "path"],
                answer: 2
            },
            {
                question: "Which CSS property creates space inside an element?",
                options: ["margin", "padding", "border", "outline"],
                answer: 1
            },
            {
                question: "Which operator checks strict equality in JavaScript?",
                options: ["=", "==", "===", "!="],
                answer: 2
            },
            {
                question: "Which HTML tag creates an unordered list?",
                options: ["<ol>", "<li>", "<ul>", "<list>"],
                answer: 2
            },
            {
                question: "Which HTML attribute applies a CSS class?",
                options: ["id", "class", "styleName", "css"],
                answer: 1
            },
            {
                question: "Which CSS layout system is one-dimensional?",
                options: ["Grid", "Flexbox", "Table", "Position"],
                answer: 1
            },
            {
                question: "Which method selects an element by its ID?",
                options: ["getElementById()", "getElementsByClass()", "queryAll()", "selectId()"],
                answer: 0
            },
            {
                question: "Which HTML element contains visible page content?",
                options: ["<head>", "<meta>", "<body>", "<title>"],
                answer: 2
            },
            {
                question: "Which CSS property creates rounded corners?",
                options: ["border-style", "border-radius", "corner", "round"],
                answer: 1
            }
        ],

        Medium: [
            {
                question: "Which JavaScript method adds an element to the end of an array?",
                options: ["push()", "pop()", "shift()", "slice()"],
                answer: 0
            },
            {
                question: "What does DOM stand for?",
                options: ["Data Object Model", "Document Object Model", "Digital Ordinance Model", "Document Order Method"],
                answer: 1
            },
            {
                question: "Which CSS property controls the stacking order of elements?",
                options: ["position", "display", "z-index", "overflow"],
                answer: 2
            },
            {
                question: "Which JavaScript method converts JSON text into an object?",
                options: ["JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.object()"],
                answer: 1
            },
            {
                question: "What does the === operator compare?",
                options: ["Only values", "Only data types", "Value and data type", "Only variable names"],
                answer: 2
            },
            {
                question: "Which CSS unit is relative to the root element's font size?",
                options: ["em", "rem", "px", "%"],
                answer: 1
            },
            {
                question: "Which method removes the last element of an array?",
                options: ["push()", "shift()", "pop()", "unshift()"],
                answer: 2
            },
            {
                question: "Which event occurs when a user clicks an element?",
                options: ["change", "click", "submit", "load"],
                answer: 1
            },
            {
                question: "Which HTML attribute opens a link in a new tab?",
                options: ["target='_blank'", "open='new'", "tab='new'", "window='blank'"],
                answer: 0
            },
            {
                question: "What is the default display value of a div?",
                options: ["inline", "inline-block", "block", "flex"],
                answer: 2
            },
            {
                question: "Which JavaScript keyword is used to define a constant?",
                options: ["let", "var", "const", "static"],
                answer: 2
            },
            {
                question: "Which CSS property makes an element transparent?",
                options: ["visibility", "opacity", "display", "filter-color"],
                answer: 1
            },
            {
                question: "Which array method creates a new array by transforming each element?",
                options: ["filter()", "map()", "find()", "reduce()"],
                answer: 1
            },
            {
                question: "Which method attaches an event handler to an element?",
                options: ["addEventListener()", "createEvent()", "appendChild()", "setAttribute()"],
                answer: 0
            },
            {
                question: "Which CSS rule is used to create responsive layouts at different screen widths?",
                options: ["@import", "@keyframes", "@media", "@font-face"],
                answer: 2
            },
            {
                question: "What does the flex-direction property control?",
                options: ["Text color", "Direction of flex items", "Element width", "Border size"],
                answer: 1
            },
            {
                question: "Which JavaScript method selects the first matching CSS selector?",
                options: ["querySelector()", "querySelectorAll()", "getElementById()", "getElementsByTagName()"],
                answer: 0
            },
            {
                question: "What does NaN mean in JavaScript?",
                options: ["No assigned Number", "Not a Number", "New array Number", "Negative and Null"],
                answer: 1
            },
            {
                question: "Which HTML element is used to collect user input?",
                options: ["<section>", "<input>", "<article>", "<footer>"],
                answer: 1
            },
            {
                question: "Which CSS property controls content that overflows an element?",
                options: ["overflow", "float", "clear", "visibility"],
                answer: 0
            }
        ],

        Hard: [
            {
                question: "What does the JavaScript closure concept allow a function to do?",
                options: ["Delete global variables", "Remember its outer scope", "Stop all events", "Change HTML automatically"],
                answer: 1
            },
            {
                question: "What does Promise.all() do?",
                options: ["Runs promises one at a time", "Waits for all promises to fulfill or one to reject", "Cancels every promise", "Converts promises into strings"],
                answer: 1
            },
            {
                question: "What is event delegation in JavaScript?",
                options: ["Adding listeners to every child", "Handling child events through a common ancestor", "Removing all event listeners", "Preventing every browser event"],
                answer: 1
            },
            {
                question: "What does the JavaScript spread operator look like?",
                options: ["&&", "...", "??", "**"],
                answer: 1
            },
            {
                question: "What is the result of typeof null in JavaScript?",
                options: ["null", "undefined", "object", "number"],
                answer: 2
            },
            {
                question: "Which method creates a shallow copy of an array?",
                options: ["slice()", "splice()", "sort()", "reverse()"],
                answer: 0
            },
            {
                question: "What does async do when used before a JavaScript function?",
                options: ["Makes it return a Promise", "Stops the function", "Makes it run only once", "Turns it into a loop"],
                answer: 0
            },
            {
                question: "Which CSS feature defines a reusable set of custom property values?",
                options: ["Pseudo-elements", "CSS custom properties", "Media queries", "Transforms"],
                answer: 1
            },
            {
                question: "What does event.preventDefault() do?",
                options: ["Stops event bubbling", "Prevents the browser's default action", "Removes an event listener", "Reloads the page"],
                answer: 1
            },
            {
                question: "What is the purpose of the CSS grid-template-columns property?",
                options: ["Defines grid column sizes", "Sets text alignment", "Changes row gaps only", "Sets element opacity"],
                answer: 0
            },
            {
                question: "What does Array.filter() return?",
                options: ["The first matching item", "A new array containing matching items", "A single number", "The original array only"],
                answer: 1
            },
            {
                question: "What is the purpose of the finally block in JavaScript?",
                options: ["Runs only when an error occurs", "Runs after try/catch whether an error occurred or not", "Defines a new function", "Stops a Promise"],
                answer: 1
            },
            {
                question: "Which method converts a JavaScript object into JSON text?",
                options: ["JSON.parse()", "JSON.stringify()", "JSON.object()", "JSON.toArray()"],
                answer: 1
            },
            {
                question: "What is a JavaScript module used for?",
                options: ["Organizing and sharing code between files", "Styling HTML elements", "Creating database tables", "Compressing images"],
                answer: 0
            },
            {
                question: "What does the nullish coalescing operator (??) check?",
                options: ["Whether a value is false", "Whether a value is null or undefined", "Whether two values are equal", "Whether a number is positive"],
                answer: 1
            },
            {
                question: "Which CSS property can change the order of a flex item?",
                options: ["order", "z-index", "flex-wrap", "align-content"],
                answer: 0
            },
            {
                question: "What does the defer attribute do on an external script?",
                options: ["Runs the script before HTML parsing", "Defers execution until HTML parsing is complete", "Repeats the script", "Deletes the script after loading"],
                answer: 1
            },
            {
                question: "What does Object.keys() return?",
                options: ["An array of an object's property names", "An array of property values", "A JSON string", "The object's prototype"],
                answer: 0
            },
            {
                question: "What is the purpose of the CSS transform property?",
                options: ["Change an element's visual position, size or rotation", "Change the HTML structure", "Load a font", "Create a media query"],
                answer: 0
            },
            {
                question: "What does the JavaScript reduce() method commonly do?",
                options: ["Removes all array items", "Combines array values into a single result", "Sorts an array alphabetically", "Selects the last item"],
                answer: 1
            }
        ]

    };
        const generalKnowledgeBanks = {
        Easy: [
            {
                question: "How many continents are there in the world?",
                options: ["5", "6", "7", "8"],
                answer: "7"
            },
            {
                question: "What is the capital of France?",
                options: ["London", "Paris", "Rome", "Berlin"],
                answer: "Paris"
            },
            {
                question: "Which is the largest ocean in the world?",
                options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
                answer: "Pacific Ocean"
            },
            {
                question: "How many days are there in a leap year?",
                options: ["364", "365", "366", "367"],
                answer: "366"
            },
            {
                question: "Which planet is known as the Red Planet?",
                options: ["Venus", "Mars", "Jupiter", "Mercury"],
                answer: "Mars"
            },
            {
                question: "What is the national language of Pakistan?",
                options: ["Punjabi", "English", "Urdu", "Sindhi"],
                answer: "Urdu"
            },
            {
                question: "How many colors are there in a rainbow?",
                options: ["5", "6", "7", "8"],
                answer: "7"
            },
            {
                question: "Which animal is known as the King of the Jungle?",
                options: ["Tiger", "Elephant", "Lion", "Leopard"],
                answer: "Lion"
            },
            {
                question: "Which is the largest land animal?",
                options: ["Giraffe", "Elephant", "Rhino", "Hippo"],
                answer: "Elephant"
            },
            {
                question: "What is the capital of Japan?",
                options: ["Seoul", "Beijing", "Tokyo", "Bangkok"],
                answer: "Tokyo"
            },
            {
                question: "How many hours are there in one day?",
                options: ["12", "18", "24", "36"],
                answer: "24"
            },
            {
                question: "Which bird is famous for its ability to mimic human speech?",
                options: ["Eagle", "Parrot", "Sparrow", "Penguin"],
                answer: "Parrot"
            },
            {
                question: "Which country is famous for the pyramids of Giza?",
                options: ["Greece", "Egypt", "Mexico", "Turkey"],
                answer: "Egypt"
            },
            {
                question: "What is the currency of Pakistan?",
                options: ["Dollar", "Rupee", "Riyal", "Taka"],
                answer: "Rupee"
            },
            {
                question: "Which season comes after summer?",
                options: ["Spring", "Winter", "Autumn", "Monsoon"],
                answer: "Autumn"
            },
            {
                question: "Which is the fastest land animal?",
                options: ["Lion", "Horse", "Cheetah", "Deer"],
                answer: "Cheetah"
            },
            {
                question: "What is the capital of Italy?",
                options: ["Madrid", "Rome", "Athens", "Lisbon"],
                answer: "Rome"
            },
            {
                question: "How many months are there in a year?",
                options: ["10", "11", "12", "13"],
                answer: "12"
            },
            {
                question: "Which is the largest planet in our solar system?",
                options: ["Earth", "Saturn", "Jupiter", "Neptune"],
                answer: "Jupiter"
            },
            {
                question: "Which instrument is used to tell direction?",
                options: ["Thermometer", "Compass", "Barometer", "Clock"],
                answer: "Compass"
            }
        ],

        Medium: [
            {
                question: "Which country has the largest population in the world?",
                options: ["United States", "India", "Russia", "Indonesia"],
                answer: "India"
            },
            {
                question: "What is the capital of Canada?",
                options: ["Toronto", "Vancouver", "Ottawa", "Montreal"],
                answer: "Ottawa"
            },
            {
                question: "Who was the first person to walk on the Moon?",
                options: ["Yuri Gagarin", "Neil Armstrong", "Buzz Aldrin", "John Glenn"],
                answer: "Neil Armstrong"
            },
            {
                question: "Which is the smallest country in the world by area?",
                options: ["Monaco", "Maldives", "Vatican City", "Singapore"],
                answer: "Vatican City"
            },
            {
                question: "In which year did World War II end?",
                options: ["1942", "1945", "1948", "1950"],
                answer: "1945"
            },
            {
                question: "What is the currency of Japan?",
                options: ["Yuan", "Won", "Yen", "Ringgit"],
                answer: "Yen"
            },
            {
                question: "Which is the longest river in South America?",
                options: ["Nile", "Amazon", "Yangtze", "Mississippi"],
                answer: "Amazon"
            },
            {
                question: "Who painted the Mona Lisa?",
                options: ["Pablo Picasso", "Vincent van Gogh", "Leonardo da Vinci", "Michelangelo"],
                answer: "Leonardo da Vinci"
            },
            {
                question: "Which country gifted the Statue of Liberty to the United States?",
                options: ["United Kingdom", "France", "Germany", "Italy"],
                answer: "France"
            },
            {
                question: "What is the capital of Australia?",
                options: ["Sydney", "Melbourne", "Canberra", "Perth"],
                answer: "Canberra"
            },
            {
                question: "Which mountain is the highest above sea level?",
                options: ["K2", "Mount Everest", "Kangchenjunga", "Lhotse"],
                answer: "Mount Everest"
            },
            {
                question: "How many players are on the field for one football team?",
                options: ["9", "10", "11", "12"],
                answer: "11"
            },
            {
                question: "Which ocean lies between Africa and Australia?",
                options: ["Pacific Ocean", "Atlantic Ocean", "Indian Ocean", "Arctic Ocean"],
                answer: "Indian Ocean"
            },
            {
                question: "Who wrote the play Romeo and Juliet?",
                options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
                answer: "William Shakespeare"
            },
            {
                question: "Which country is known as the Land of the Rising Sun?",
                options: ["China", "Thailand", "Japan", "South Korea"],
                answer: "Japan"
            },
            {
                question: "What is the largest hot desert in the world?",
                options: ["Gobi Desert", "Sahara Desert", "Arabian Desert", "Kalahari Desert"],
                answer: "Sahara Desert"
            },
            {
                question: "Which organization has its headquarters in New York City?",
                options: ["WHO", "UN", "NATO", "OPEC"],
                answer: "UN"
            },
            {
                question: "Which country hosted the 2016 Summer Olympics?",
                options: ["China", "Brazil", "Japan", "United Kingdom"],
                answer: "Brazil"
            },
            {
                question: "What is the study of maps called?",
                options: ["Geology", "Cartography", "Astronomy", "Archaeology"],
                answer: "Cartography"
            },
            {
                question: "Which gas makes up most of Earth's atmosphere?",
                options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
                answer: "Nitrogen"
            }
        ],

        Hard: [
            {
                question: "Which treaty formally ended World War I between Germany and the Allied Powers?",
                options: ["Treaty of Paris", "Treaty of Versailles", "Treaty of Rome", "Treaty of Vienna"],
                answer: "Treaty of Versailles"
            },
            {
                question: "What is the capital of Kazakhstan?",
                options: ["Almaty", "Tashkent", "Astana", "Bishkek"],
                answer: "Astana"
            },
            {
                question: "Which strait separates Europe and Asia near Istanbul?",
                options: ["Strait of Gibraltar", "Bosporus Strait", "Dover Strait", "Bering Strait"],
                answer: "Bosporus Strait"
            },
            {
                question: "Who developed the theory of general relativity?",
                options: ["Isaac Newton", "Albert Einstein", "Galileo Galilei", "Niels Bohr"],
                answer: "Albert Einstein"
            },
            {
                question: "Which ancient civilization built Machu Picchu?",
                options: ["Maya", "Aztec", "Inca", "Roman"],
                answer: "Inca"
            },
            {
                question: "What is the deepest known ocean trench?",
                options: ["Tonga Trench", "Java Trench", "Mariana Trench", "Puerto Rico Trench"],
                answer: "Mariana Trench"
            },
            {
                question: "Which country was formerly known as Abyssinia?",
                options: ["Ethiopia", "Eritrea", "Sudan", "Somalia"],
                answer: "Ethiopia"
            },
            {
                question: "Who was the first woman to win a Nobel Prize?",
                options: ["Mother Teresa", "Marie Curie", "Rosalind Franklin", "Dorothy Hodgkin"],
                answer: "Marie Curie"
            },
            {
                question: "Which African lake is the largest by surface area?",
                options: ["Lake Tanganyika", "Lake Malawi", "Lake Victoria", "Lake Chad"],
                answer: "Lake Victoria"
            },
            {
                question: "In which year did the Berlin Wall fall?",
                options: ["1985", "1987", "1989", "1991"],
                answer: "1989"
            },
            {
                question: "Which philosopher wrote The Republic?",
                options: ["Aristotle", "Socrates", "Plato", "Confucius"],
                answer: "Plato"
            },
            {
                question: "What is the official language of Brazil?",
                options: ["Spanish", "Portuguese", "French", "Italian"],
                answer: "Portuguese"
            },
            {
                question: "Which element has the chemical symbol W?",
                options: ["Tin", "Tungsten", "Titanium", "Tantalum"],
                answer: "Tungsten"
            },
            {
                question: "Which city was the capital of the Byzantine Empire?",
                options: ["Athens", "Rome", "Constantinople", "Alexandria"],
                answer: "Constantinople"
            },
            {
                question: "Which is the largest island in the world, excluding continents?",
                options: ["Borneo", "Madagascar", "Greenland", "New Guinea"],
                answer: "Greenland"
            },
            {
                question: "Who composed the Four Seasons?",
                options: ["Mozart", "Beethoven", "Antonio Vivaldi", "Bach"],
                answer: "Antonio Vivaldi"
            },
            {
                question: "Which country contains the ancient city of Petra?",
                options: ["Lebanon", "Jordan", "Iraq", "Syria"],
                answer: "Jordan"
            },
            {
                question: "What is the smallest bone in the human body?",
                options: ["Femur", "Stapes", "Radius", "Patella"],
                answer: "Stapes"
            },
            {
                question: "Which scientist proposed the three laws of planetary motion?",
                options: ["Galileo Galilei", "Johannes Kepler", "Nicolaus Copernicus", "Edwin Hubble"],
                answer: "Johannes Kepler"
            },
            {
                question: "Which sea has no coastline and is defined by ocean currents?",
                options: ["Coral Sea", "Sargasso Sea", "Arabian Sea", "Baltic Sea"],
                answer: "Sargasso Sea"
            }
        ]
    };

        const moviesEntertainmentBanks = {
        Easy: [
            {
                question: "Which superhero is also known as the Dark Knight?",
                options: ["Superman", "Batman", "Iron Man", "Thor"],
                answer: "Batman"
            },
            {
                question: "What is the name of the snowman in Frozen?",
                options: ["Sven", "Kristoff", "Olaf", "Hans"],
                answer: "Olaf"
            },
            {
                question: "Which movie features the character Jack Sparrow?",
                options: ["The Hobbit", "Pirates of the Caribbean", "Titanic", "Avatar"],
                answer: "Pirates of the Caribbean"
            },
            {
                question: "What is the name of Harry Potter's school?",
                options: ["Nevermore", "Hogwarts", "Narnia", "Sherwood"],
                answer: "Hogwarts"
            },
            {
                question: "Which superhero is known as the Man of Steel?",
                options: ["Batman", "Spider-Man", "Superman", "Hulk"],
                answer: "Superman"
            },
            {
                question: "In Toy Story, what type of toy is Woody?",
                options: ["Robot", "Cowboy doll", "Space ranger", "Dinosaur"],
                answer: "Cowboy doll"
            },
            {
                question: "Which animated movie features a clownfish named Nemo?",
                options: ["Shrek", "Finding Nemo", "Cars", "Up"],
                answer: "Finding Nemo"
            },
            {
                question: "What is the name of Mickey Mouse's dog?",
                options: ["Pluto", "Goofy", "Daisy", "Donald"],
                answer: "Pluto"
            },
            {
                question: "Which movie series features a wizard named Gandalf?",
                options: ["Harry Potter", "The Lord of the Rings", "Star Wars", "The Matrix"],
                answer: "The Lord of the Rings"
            },
            {
                question: "Which character lives in a pineapple under the sea?",
                options: ["Patrick", "Squidward", "SpongeBob", "Mr. Krabs"],
                answer: "SpongeBob"
            },
            {
                question: "What is the name of the princess in Aladdin?",
                options: ["Cinderella", "Jasmine", "Ariel", "Belle"],
                answer: "Jasmine"
            },
            {
                question: "Which superhero uses a shield as his main weapon?",
                options: ["Iron Man", "Captain America", "Flash", "Aquaman"],
                answer: "Captain America"
            },
            {
                question: "Which movie features a character named Shrek?",
                options: ["Madagascar", "Shrek", "Kung Fu Panda", "Ice Age"],
                answer: "Shrek"
            },
            {
                question: "What is the name of the cowboy in Toy Story?",
                options: ["Buzz", "Woody", "Rex", "Andy"],
                answer: "Woody"
            },
            {
                question: "Which movie features the song and story of a kingdom called Arendelle?",
                options: ["Moana", "Frozen", "Tangled", "Brave"],
                answer: "Frozen"
            },
            {
                question: "Which superhero is famous for climbing walls?",
                options: ["Spider-Man", "Thor", "Hulk", "Doctor Strange"],
                answer: "Spider-Man"
            },
            {
                question: "What is the name of the lion in The Lion King?",
                options: ["Mufasa", "Simba", "Scar", "Timon"],
                answer: "Simba"
            },
            {
                question: "Which movie series takes place in a galaxy far, far away?",
                options: ["Star Wars", "Fast & Furious", "Jurassic Park", "Rocky"],
                answer: "Star Wars"
            },
            {
                question: "Which character is a famous mouse created by Disney?",
                options: ["Tom", "Jerry", "Mickey Mouse", "Stuart Little"],
                answer: "Mickey Mouse"
            },
            {
                question: "What is the name of the green ogre in the movie Shrek?",
                options: ["Donkey", "Shrek", "Fiona", "Puss"],
                answer: "Shrek"
            }
        ],

        Medium: [
            {
                question: "Who directed the movie Titanic (1997)?",
                options: ["Steven Spielberg", "James Cameron", "Christopher Nolan", "Peter Jackson"],
                answer: "James Cameron"
            },
            {
                question: "What is the fictional African nation in Black Panther?",
                options: ["Genovia", "Wakanda", "Zamunda", "Latveria"],
                answer: "Wakanda"
            },
            {
                question: "Which actor played Iron Man in the Marvel Cinematic Universe?",
                options: ["Chris Evans", "Robert Downey Jr.", "Chris Hemsworth", "Mark Ruffalo"],
                answer: "Robert Downey Jr."
            },
            {
                question: "What is the name of the coffee shop in Friends?",
                options: ["Central Perk", "Coffee House", "The Daily Grind", "Monk's Cafe"],
                answer: "Central Perk"
            },
            {
                question: "Which movie won the Academy Award for Best Picture for 2020?",
                options: ["Joker", "1917", "Parasite", "Ford v Ferrari"],
                answer: "Parasite"
            },
            {
                question: "Who played Jack in the movie Titanic?",
                options: ["Brad Pitt", "Leonardo DiCaprio", "Tom Cruise", "Matt Damon"],
                answer: "Leonardo DiCaprio"
            },
            {
                question: "What is the name of the fictional newspaper in Spider-Man?",
                options: ["Daily Planet", "Daily Bugle", "New York Times", "Gotham Gazette"],
                answer: "Daily Bugle"
            },
            {
                question: "Which actor played the Joker in The Dark Knight (2008)?",
                options: ["Joaquin Phoenix", "Jared Leto", "Heath Ledger", "Jack Nicholson"],
                answer: "Heath Ledger"
            },
            {
                question: "Which animated film features a rat who dreams of becoming a chef?",
                options: ["Ratatouille", "Cars", "WALL-E", "Monsters, Inc."],
                answer: "Ratatouille"
            },
            {
                question: "What is the name of the fictional continent in Game of Thrones where King's Landing is located?",
                options: ["Essos", "Westeros", "Sothoryos", "Ulthos"],
                answer: "Westeros"
            },
            {
                question: "Which director made the movie Inception?",
                options: ["James Cameron", "Christopher Nolan", "Ridley Scott", "Tim Burton"],
                answer: "Christopher Nolan"
            },
            {
                question: "What is the name of the kingdom in the movie Frozen?",
                options: ["Corona", "Arendelle", "Agrabah", "Atlantica"],
                answer: "Arendelle"
            },
            {
                question: "Which actor played Wolverine in the X-Men film series?",
                options: ["Ryan Reynolds", "Hugh Jackman", "Chris Pratt", "Ben Affleck"],
                answer: "Hugh Jackman"
            },
            {
                question: "Which TV series features the character Walter White?",
                options: ["Sherlock", "Breaking Bad", "The Walking Dead", "Lost"],
                answer: "Breaking Bad"
            },
            {
                question: "What is the name of the fictional dinosaur park in Jurassic Park?",
                options: ["Dino World", "Jurassic Park", "Lost Island", "Cretaceous Land"],
                answer: "Jurassic Park"
            },
            {
                question: "Which movie features a robot named WALL-E?",
                options: ["Big Hero 6", "WALL-E", "Robots", "The Iron Giant"],
                answer: "WALL-E"
            },
            {
                question: "Who played the character of Hermione Granger in the Harry Potter films?",
                options: ["Emma Watson", "Emma Stone", "Natalie Portman", "Keira Knightley"],
                answer: "Emma Watson"
            },
            {
                question: "Which TV show features the fictional town of Hawkins?",
                options: ["Wednesday", "Stranger Things", "Dark", "Riverdale"],
                answer: "Stranger Things"
            },
            {
                question: "Which film series features a character named Dominic Toretto?",
                options: ["Mission: Impossible", "Fast & Furious", "John Wick", "Transporter"],
                answer: "Fast & Furious"
            },
            {
                question: "What is the name of the kingdom ruled by T'Challa in Black Panther?",
                options: ["Wakanda", "Asgard", "Atlantis", "Sokovia"],
                answer: "Wakanda"
            }
        ],

        Hard: [
            {
                question: "Who directed the 1994 film Pulp Fiction?",
                options: ["Martin Scorsese", "Quentin Tarantino", "David Fincher", "Francis Ford Coppola"],
                answer: "Quentin Tarantino"
            },
            {
                question: "What was the first feature-length animated film released by Disney?",
                options: ["Pinocchio", "Fantasia", "Snow White and the Seven Dwarfs", "Dumbo"],
                answer: "Snow White and the Seven Dwarfs"
            },
            {
                question: "Which actor portrayed the character of Vito Corleone in The Godfather?",
                options: ["Al Pacino", "Marlon Brando", "Robert De Niro", "James Caan"],
                answer: "Marlon Brando"
            },
            {
                question: "Which director made the film The Grand Budapest Hotel?",
                options: ["Wes Anderson", "Guillermo del Toro", "Bong Joon-ho", "Sofia Coppola"],
                answer: "Wes Anderson"
            },
            {
                question: "What is the name of the fictional planet in the movie Avatar?",
                options: ["Krypton", "Pandora", "Arrakis", "Tatooine"],
                answer: "Pandora"
            },
            {
                question: "Which film won the first Academy Award for Best Picture?",
                options: ["Wings", "The Jazz Singer", "Sunrise", "Metropolis"],
                answer: "Wings"
            },
            {
                question: "Who composed the musical score for the original Star Wars trilogy?",
                options: ["Hans Zimmer", "John Williams", "Danny Elfman", "Howard Shore"],
                answer: "John Williams"
            },
            {
                question: "Which actor played the lead role in the 1999 film The Matrix?",
                options: ["Brad Pitt", "Keanu Reeves", "Tom Cruise", "Christian Bale"],
                answer: "Keanu Reeves"
            },
            {
                question: "Which Japanese animation studio produced Spirited Away?",
                options: ["Madhouse", "Studio Ghibli", "Toei Animation", "Kyoto Animation"],
                answer: "Studio Ghibli"
            },
            {
                question: "Who directed the movie Schindler's List?",
                options: ["Steven Spielberg", "Stanley Kubrick", "Ridley Scott", "George Lucas"],
                answer: "Steven Spielberg"
            },
            {
                question: "What is the name of the fictional metal used in Captain America's shield?",
                options: ["Adamantium", "Vibranium", "Kryptonite", "Mithril"],
                answer: "Vibranium"
            },
            {
                question: "Which actor played the character of Hannibal Lecter in The Silence of the Lambs?",
                options: ["Anthony Hopkins", "Gary Oldman", "Jack Nicholson", "Al Pacino"],
                answer: "Anthony Hopkins"
            },
            {
                question: "Which film features the fictional hotel called the Overlook Hotel?",
                options: ["Psycho", "The Shining", "Get Out", "The Conjuring"],
                answer: "The Shining"
            },
            {
                question: "Who directed the animated movie Princess Mononoke?",
                options: ["Makoto Shinkai", "Hayao Miyazaki", "Mamoru Hosoda", "Satoshi Kon"],
                answer: "Hayao Miyazaki"
            },
            {
                question: "Which actor played Maximus in the 2000 film Gladiator?",
                options: ["Russell Crowe", "Joaquin Phoenix", "Gerard Butler", "Eric Bana"],
                answer: "Russell Crowe"
            },
            {
                question: "Which TV series is based on the books written by George R. R. Martin?",
                options: ["The Witcher", "Game of Thrones", "Vikings", "The Last Kingdom"],
                answer: "Game of Thrones"
            },
            {
                question: "Which director made the science-fiction film 2001: A Space Odyssey?",
                options: ["Stanley Kubrick", "Alfred Hitchcock", "Orson Welles", "Akira Kurosawa"],
                answer: "Stanley Kubrick"
            },
            {
                question: "What is the name of the fictional city where Batman operates?",
                options: ["Metropolis", "Central City", "Gotham City", "Star City"],
                answer: "Gotham City"
            },
            {
                question: "Which actor portrayed the character of Forrest Gump?",
                options: ["Tom Hanks", "Robin Williams", "Kevin Costner", "Bill Murray"],
                answer: "Tom Hanks"
            },
            {
                question: "Which South Korean film became the first non-English-language film to win the Academy Award for Best Picture?",
                options: ["Oldboy", "The Handmaiden", "Parasite", "Train to Busan"],
                answer: "Parasite"
            }
        ]
    };


const sportsBanks = {
    Easy: [
        {
            question: "How many players are there in a football team on the field?",
            options: ["9", "10", "11", "12"],
            answer: "11"
        },
        {
            question: "Which sport is played with a bat and ball?",
            options: ["Swimming", "Cricket", "Boxing", "Tennis"],
            answer: "Cricket"
        },
        {
            question: "How many rings are there in the Olympic symbol?",
            options: ["4", "5", "6", "7"],
            answer: "5"
        },
        {
            question: "Which country is famous for sumo wrestling?",
            options: ["China", "Japan", "India", "Brazil"],
            answer: "Japan"
        },
        {
            question: "What is the shape of a basketball?",
            options: ["Square", "Triangle", "Round", "Oval"],
            answer: "Round"
        },
        {
            question: "Which sport uses a racket and shuttlecock?",
            options: ["Tennis", "Badminton", "Hockey", "Golf"],
            answer: "Badminton"
        },
        {
            question: "How many players are on a cricket team?",
            options: ["9", "10", "11", "12"],
            answer: "11"
        },
        {
            question: "Which sport is played at Wimbledon?",
            options: ["Cricket", "Football", "Tennis", "Rugby"],
            answer: "Tennis"
        },
        {
            question: "Which country won the FIFA World Cup in 2022?",
            options: ["France", "Brazil", "Argentina", "Germany"],
            answer: "Argentina"
        },
        {
            question: "What is the highest score possible with one dart?",
            options: ["20", "50", "60", "100"],
            answer: "60"
        },
        {
            question: "Which sport is associated with the Tour de France?",
            options: ["Running", "Cycling", "Swimming", "Skiing"],
            answer: "Cycling"
        },
        {
            question: "What do players try to hit in baseball?",
            options: ["A puck", "A ball", "A shuttlecock", "A disc"],
            answer: "A ball"
        },
        {
            question: "Which sport uses a net, court, and volleyball?",
            options: ["Volleyball", "Golf", "Boxing", "Wrestling"],
            answer: "Volleyball"
        },
        {
            question: "How many points is a free throw worth in basketball?",
            options: ["1", "2", "3", "4"],
            answer: "1"
        },
        {
            question: "Which sport is played in a swimming pool?",
            options: ["Hockey", "Swimming", "Cricket", "Golf"],
            answer: "Swimming"
        },
        {
            question: "What is the name of the person who controls a football match?",
            options: ["Coach", "Referee", "Captain", "Manager"],
            answer: "Referee"
        },
        {
            question: "Which sport uses a puck?",
            options: ["Ice Hockey", "Tennis", "Cricket", "Basketball"],
            answer: "Ice Hockey"
        },
        {
            question: "How many bases are there in baseball?",
            options: ["2", "3", "4", "5"],
            answer: "4"
        },
        {
            question: "Which country is strongly associated with the martial art Taekwondo?",
            options: ["South Korea", "France", "Canada", "Spain"],
            answer: "South Korea"
        },
        {
            question: "What color card means a player is sent off in football?",
            options: ["Blue", "Green", "Yellow", "Red"],
            answer: "Red"
        }
    ],

    Medium: [
        {
            question: "Which country hosted the 2016 Summer Olympics?",
            options: ["China", "Brazil", "Japan", "Russia"],
            answer: "Brazil"
        },
        {
            question: "Who holds the record for the most men's Grand Slam singles tennis titles as of 2024?",
            options: ["Roger Federer", "Rafael Nadal", "Novak Djokovic", "Pete Sampras"],
            answer: "Novak Djokovic"
        },
        {
            question: "In cricket, what does LBW stand for?",
            options: ["Long Bat Width", "Leg Before Wicket", "Last Ball Win", "Leg By Wide"],
            answer: "Leg Before Wicket"
        },
        {
            question: "Which country won the 2019 Cricket World Cup?",
            options: ["India", "Australia", "England", "New Zealand"],
            answer: "England"
        },
        {
            question: "How long is a standard outdoor football match, excluding added time?",
            options: ["80 minutes", "90 minutes", "100 minutes", "120 minutes"],
            answer: "90 minutes"
        },
        {
            question: "Which athlete is nicknamed the fastest man in the world?",
            options: ["Usain Bolt", "Mo Farah", "Carl Lewis", "Michael Johnson"],
            answer: "Usain Bolt"
        },
        {
            question: "In which sport would you perform a slam dunk?",
            options: ["Volleyball", "Basketball", "Tennis", "Handball"],
            answer: "Basketball"
        },
        {
            question: "Which country won the 2018 FIFA World Cup?",
            options: ["Germany", "Argentina", "France", "Croatia"],
            answer: "France"
        },
        {
            question: "What is the maximum break in snooker?",
            options: ["100", "147", "155", "180"],
            answer: "147"
        },
        {
            question: "Which city hosted the 2020 Summer Olympics, held in 2021?",
            options: ["Beijing", "Tokyo", "Paris", "London"],
            answer: "Tokyo"
        },
        {
            question: "How many players from one team are on the court in basketball?",
            options: ["4", "5", "6", "7"],
            answer: "5"
        },
        {
            question: "Which country has won the most men's FIFA World Cups?",
            options: ["Germany", "Italy", "Brazil", "Argentina"],
            answer: "Brazil"
        },
        {
            question: "In tennis, what is a score of zero called?",
            options: ["Nil", "Love", "Blank", "Duck"],
            answer: "Love"
        },
        {
            question: "Which sport features the terms birdie and eagle?",
            options: ["Golf", "Cricket", "Rugby", "Badminton"],
            answer: "Golf"
        },
        {
            question: "What is the national sport of Japan traditionally associated with wrestling?",
            options: ["Judo", "Karate", "Sumo", "Kendo"],
            answer: "Sumo"
        },
        {
            question: "How many overs are there in a standard T20 cricket innings?",
            options: ["10", "15", "20", "25"],
            answer: "20"
        },
        {
            question: "Which country won the 2023 Men's Cricket World Cup?",
            options: ["India", "Australia", "England", "South Africa"],
            answer: "Australia"
        },
        {
            question: "What is the name of the international governing body of football?",
            options: ["ICC", "FIFA", "IOC", "FIBA"],
            answer: "FIFA"
        },
        {
            question: "Which sport is associated with the Davis Cup?",
            options: ["Golf", "Tennis", "Cricket", "Hockey"],
            answer: "Tennis"
        },
        {
            question: "In which sport is the term knockout commonly used?",
            options: ["Boxing", "Swimming", "Cycling", "Golf"],
            answer: "Boxing"
        }
    ],

    Hard: [
        {
            question: "Which country won the first-ever FIFA World Cup in 1930?",
            options: ["Brazil", "Italy", "Uruguay", "Argentina"],
            answer: "Uruguay"
        },
        {
            question: "Who was the first gymnast to score a perfect 10 at the Olympics?",
            options: ["Simone Biles", "Nadia Comaneci", "Olga Korbut", "Mary Lou Retton"],
            answer: "Nadia Comaneci"
        },
        {
            question: "Which country has won the most men's Hockey World Cups?",
            options: ["Australia", "Netherlands", "Germany", "Pakistan"],
            answer: "Pakistan"
        },
        {
            question: "What is the length of a marathon in kilometers?",
            options: ["40.195 km", "41.195 km", "42.195 km", "43.195 km"],
            answer: "42.195 km"
        },
        {
            question: "Who was the first person to run a mile in under four minutes?",
            options: ["Usain Bolt", "Roger Bannister", "Paavo Nurmi", "Sebastian Coe"],
            answer: "Roger Bannister"
        },
        {
            question: "Which country hosted the first modern Olympic Games in 1896?",
            options: ["France", "Greece", "Italy", "United Kingdom"],
            answer: "Greece"
        },
        {
            question: "In which year did Pakistan win its first Cricket World Cup?",
            options: ["1983", "1987", "1992", "1996"],
            answer: "1992"
        },
        {
            question: "Which swimmer won eight gold medals at the 2008 Beijing Olympics?",
            options: ["Ian Thorpe", "Mark Spitz", "Michael Phelps", "Ryan Lochte"],
            answer: "Michael Phelps"
        },
        {
            question: "What is the maximum possible score in a single frame of ten-pin bowling?",
            options: ["200", "250", "300", "350"],
            answer: "300"
        },
        {
            question: "Which country invented the sport of badminton in its modern form?",
            options: ["England", "India", "China", "Malaysia"],
            answer: "England"
        },
        {
            question: "Who was the first Asian country to reach the FIFA World Cup semi-finals?",
            options: ["Japan", "South Korea", "China", "Saudi Arabia"],
            answer: "South Korea"
        },
        {
            question: "Which athlete won four gold medals at the 1936 Berlin Olympics?",
            options: ["Carl Lewis", "Jesse Owens", "Emil Zatopek", "Paavo Nurmi"],
            answer: "Jesse Owens"
        },
        {
            question: "What is the name of the trophy awarded to the winner of the men's Rugby World Cup?",
            options: ["Webb Ellis Cup", "Stanley Cup", "Davis Cup", "Ashes Urn"],
            answer: "Webb Ellis Cup"
        },
        {
            question: "Which country won the first ICC Men's T20 World Cup in 2007?",
            options: ["Pakistan", "Australia", "India", "Sri Lanka"],
            answer: "India"
        },
        {
            question: "In Formula One, what does the black-and-white chequered flag indicate?",
            options: ["Race start", "Safety car", "Race finish", "Pit stop"],
            answer: "Race finish"
        },
        {
            question: "Which tennis player completed the Golden Slam in 1988?",
            options: ["Steffi Graf", "Serena Williams", "Martina Navratilova", "Monica Seles"],
            answer: "Steffi Graf"
        },
        {
            question: "Which country has won the most men's Olympic field hockey gold medals?",
            options: ["Pakistan", "Germany", "India", "Australia"],
            answer: "India"
        },
        {
            question: "What is the official distance of an Olympic swimming long-course pool?",
            options: ["25 meters", "40 meters", "50 meters", "100 meters"],
            answer: "50 meters"
        },
        {
            question: "Which chess player became the youngest undisputed World Chess Champion in 1985?",
            options: ["Viswanathan Anand", "Garry Kasparov", "Magnus Carlsen", "Bobby Fischer"],
            answer: "Garry Kasparov"
        },
        {
            question: "Which country won the first-ever Rugby World Cup in 1987?",
            options: ["England", "South Africa", "New Zealand", "Australia"],
            answer: "New Zealand"
        }
    ]
};


const scienceBanks = {
    Easy: [
        {
            question: "Which planet is known as the Red Planet?",
            options: ["Venus", "Mars", "Jupiter", "Mercury"],
            answer: "Mars"
        },
        {
            question: "What gas do humans need to breathe?",
            options: ["Carbon Dioxide", "Nitrogen", "Oxygen", "Hydrogen"],
            answer: "Oxygen"
        },
        {
            question: "What is the chemical symbol for water?",
            options: ["CO2", "H2O", "O2", "NaCl"],
            answer: "H2O"
        },
        {
            question: "Which organ pumps blood around the human body?",
            options: ["Brain", "Lungs", "Heart", "Liver"],
            answer: "Heart"
        },
        {
            question: "How many legs does an insect have?",
            options: ["4", "6", "8", "10"],
            answer: "6"
        },
        {
            question: "What is the center of our solar system?",
            options: ["Earth", "Moon", "Sun", "Mars"],
            answer: "Sun"
        },
        {
            question: "Which part of a plant absorbs water from the soil?",
            options: ["Leaves", "Flowers", "Roots", "Stem"],
            answer: "Roots"
        },
        {
            question: "What force pulls objects toward Earth?",
            options: ["Magnetism", "Gravity", "Friction", "Electricity"],
            answer: "Gravity"
        },
        {
            question: "Which is the largest planet in our solar system?",
            options: ["Earth", "Saturn", "Jupiter", "Neptune"],
            answer: "Jupiter"
        },
        {
            question: "What do bees collect from flowers?",
            options: ["Sand", "Nectar", "Water only", "Leaves"],
            answer: "Nectar"
        },
        {
            question: "Which gas do plants absorb from the atmosphere?",
            options: ["Oxygen", "Carbon Dioxide", "Hydrogen", "Helium"],
            answer: "Carbon Dioxide"
        },
        {
            question: "What is the boiling point of water at sea level?",
            options: ["50°C", "75°C", "100°C", "150°C"],
            answer: "100°C"
        },
        {
            question: "Which part of the human body is used for hearing?",
            options: ["Eyes", "Ears", "Nose", "Tongue"],
            answer: "Ears"
        },
        {
            question: "What is the closest star to Earth?",
            options: ["Sirius", "The Sun", "Polaris", "Vega"],
            answer: "The Sun"
        },
        {
            question: "Which natural material is known as the hardest?",
            options: ["Gold", "Iron", "Diamond", "Silver"],
            answer: "Diamond"
        },
        {
            question: "What is the chemical symbol for oxygen?",
            options: ["O", "Ox", "Og", "Om"],
            answer: "O"
        },
        {
            question: "Which animal is a mammal?",
            options: ["Shark", "Frog", "Dolphin", "Crocodile"],
            answer: "Dolphin"
        },
        {
            question: "How many bones are there in a typical adult human body?",
            options: ["106", "206", "306", "406"],
            answer: "206"
        },
        {
            question: "Which vitamin is commonly produced in the skin with sunlight exposure?",
            options: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"],
            answer: "Vitamin D"
        },
        {
            question: "What is the natural satellite of Earth?",
            options: ["Mars", "The Moon", "The Sun", "Venus"],
            answer: "The Moon"
        }
    ],

    Medium: [
        {
            question: "What is the chemical symbol for gold?",
            options: ["Ag", "Au", "Fe", "Go"],
            answer: "Au"
        },
        {
            question: "Which blood cells help the body fight infections?",
            options: ["Red Blood Cells", "White Blood Cells", "Platelets", "Plasma"],
            answer: "White Blood Cells"
        },
        {
            question: "What is the SI unit of force?",
            options: ["Joule", "Watt", "Newton", "Pascal"],
            answer: "Newton"
        },
        {
            question: "Which planet has the most prominent ring system?",
            options: ["Mars", "Saturn", "Earth", "Mercury"],
            answer: "Saturn"
        },
        {
            question: "What is the process by which plants make their food?",
            options: ["Respiration", "Photosynthesis", "Digestion", "Fermentation"],
            answer: "Photosynthesis"
        },
        {
            question: "What is the pH value of pure water at room temperature?",
            options: ["3", "5", "7", "9"],
            answer: "7"
        },
        {
            question: "Which scientist developed the theory of relativity?",
            options: ["Isaac Newton", "Albert Einstein", "Galileo Galilei", "Nikola Tesla"],
            answer: "Albert Einstein"
        },
        {
            question: "Which part of the cell contains most of its genetic material?",
            options: ["Cell Wall", "Nucleus", "Cytoplasm", "Membrane"],
            answer: "Nucleus"
        },
        {
            question: "What is the most abundant gas in Earth's atmosphere?",
            options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
            answer: "Nitrogen"
        },
        {
            question: "Which instrument is used to measure atmospheric pressure?",
            options: ["Thermometer", "Barometer", "Hygrometer", "Anemometer"],
            answer: "Barometer"
        },
        {
            question: "What is the chemical formula for table salt?",
            options: ["H2O", "NaCl", "CO2", "HCl"],
            answer: "NaCl"
        },
        {
            question: "Which planet is famous for its Great Red Spot?",
            options: ["Neptune", "Jupiter", "Venus", "Uranus"],
            answer: "Jupiter"
        },
        {
            question: "What is the basic unit of life?",
            options: ["Atom", "Tissue", "Cell", "Organ"],
            answer: "Cell"
        },
        {
            question: "Which type of energy is stored in food?",
            options: ["Chemical Energy", "Sound Energy", "Light Energy", "Nuclear Energy"],
            answer: "Chemical Energy"
        },
        {
            question: "What is the approximate speed of light in a vacuum?",
            options: ["30,000 km/s", "150,000 km/s", "300,000 km/s", "500,000 km/s"],
            answer: "300,000 km/s"
        },
        {
            question: "Which organ filters blood and produces urine?",
            options: ["Heart", "Kidneys", "Stomach", "Pancreas"],
            answer: "Kidneys"
        },
        {
            question: "Which scientist is famous for the laws of motion?",
            options: ["Charles Darwin", "Isaac Newton", "Louis Pasteur", "Gregor Mendel"],
            answer: "Isaac Newton"
        },
        {
            question: "What is the largest organ of the human body?",
            options: ["Liver", "Brain", "Skin", "Lungs"],
            answer: "Skin"
        },
        {
            question: "Which particle has a negative electric charge?",
            options: ["Proton", "Neutron", "Electron", "Photon"],
            answer: "Electron"
        },
        {
            question: "What is the study of fossils called?",
            options: ["Ecology", "Paleontology", "Astronomy", "Geology"],
            answer: "Paleontology"
        }
    ],

    Hard: [
        {
            question: "What is the SI unit of electrical resistance?",
            options: ["Volt", "Ampere", "Ohm", "Watt"],
            answer: "Ohm"
        },
        {
            question: "Which subatomic particle has no electric charge?",
            options: ["Proton", "Electron", "Neutron", "Positron"],
            answer: "Neutron"
        },
        {
            question: "What is the approximate value of Avogadro's constant?",
            options: ["6.022 × 10²³", "3.14 × 10⁸", "9.81 × 10²", "1.602 × 10⁻¹⁹"],
            answer: "6.022 × 10²³"
        },
        {
            question: "Which scientist proposed the three laws of planetary motion?",
            options: ["Galileo Galilei", "Johannes Kepler", "Isaac Newton", "Edwin Hubble"],
            answer: "Johannes Kepler"
        },
        {
            question: "What is the most abundant element in the universe?",
            options: ["Oxygen", "Carbon", "Hydrogen", "Helium"],
            answer: "Hydrogen"
        },
        {
            question: "Which organelle is primarily responsible for producing ATP in cells?",
            options: ["Nucleus", "Mitochondrion", "Ribosome", "Golgi Apparatus"],
            answer: "Mitochondrion"
        },
        {
            question: "What is the chemical formula of ozone?",
            options: ["O2", "O3", "CO3", "H2O3"],
            answer: "O3"
        },
        {
            question: "Which scientist discovered penicillin?",
            options: ["Marie Curie", "Alexander Fleming", "Louis Pasteur", "Robert Koch"],
            answer: "Alexander Fleming"
        },
        {
            question: "What is the SI unit of frequency?",
            options: ["Joule", "Hertz", "Newton", "Tesla"],
            answer: "Hertz"
        },
        {
            question: "Which layer of Earth's atmosphere contains most of the ozone layer?",
            options: ["Troposphere", "Stratosphere", "Mesosphere", "Thermosphere"],
            answer: "Stratosphere"
        },
        {
            question: "What is the name of the boundary around a black hole beyond which light cannot escape?",
            options: ["Singularity", "Event Horizon", "Accretion Disk", "Photon Sphere"],
            answer: "Event Horizon"
        },
        {
            question: "Which scientist formulated the uncertainty principle?",
            options: ["Niels Bohr", "Werner Heisenberg", "Erwin Schrödinger", "Max Planck"],
            answer: "Werner Heisenberg"
        },
        {
            question: "What is the approximate pH of human blood?",
            options: ["5.5", "6.0", "7.4", "8.5"],
            answer: "7.4"
        },
        {
            question: "Which type of chemical bond involves sharing electron pairs?",
            options: ["Ionic Bond", "Covalent Bond", "Metallic Bond", "Hydrogen Bond"],
            answer: "Covalent Bond"
        },
        {
            question: "Which planet has the shortest year in our solar system?",
            options: ["Venus", "Mercury", "Mars", "Earth"],
            answer: "Mercury"
        },
        {
            question: "What is the name of the process in which a solid changes directly into a gas?",
            options: ["Condensation", "Sublimation", "Evaporation", "Freezing"],
            answer: "Sublimation"
        },
        {
            question: "Which scientist is known for the theory of evolution by natural selection?",
            options: ["Gregor Mendel", "Charles Darwin", "James Watson", "Antonie van Leeuwenhoek"],
            answer: "Charles Darwin"
        },
        {
            question: "What is the SI unit of magnetic flux?",
            options: ["Tesla", "Weber", "Henry", "Farad"],
            answer: "Weber"
        },
        {
            question: "Which part of the brain is mainly responsible for balance and coordination?",
            options: ["Cerebrum", "Cerebellum", "Medulla", "Hypothalamus"],
            answer: "Cerebellum"
        },
        {
            question: "What is the name of the boundary between Earth's crust and mantle?",
            options: ["Core Boundary", "Moho Discontinuity", "Gutenberg Discontinuity", "Lithosphere"],
            answer: "Moho Discontinuity"
        }
    ]
};


const historyBanks = {
    Easy: [
        {
            question: "Who was the founder of Pakistan?",
            options: ["Allama Iqbal", "Quaid-e-Azam", "Liaquat Ali Khan", "Sir Syed Ahmed Khan"],
            answer: "Quaid-e-Azam"
        },
        {
            question: "In which year did Pakistan become independent?",
            options: ["1940", "1945", "1947", "1950"],
            answer: "1947"
        },
        {
            question: "Who was the first President of the United States?",
            options: ["Abraham Lincoln", "George Washington", "John Adams", "Thomas Jefferson"],
            answer: "George Washington"
        },
        {
            question: "Which ancient civilization built the pyramids of Giza?",
            options: ["Romans", "Greeks", "Egyptians", "Persians"],
            answer: "Egyptians"
        },
        {
            question: "Who was known as the first Mughal emperor in India?",
            options: ["Akbar", "Babur", "Humayun", "Aurangzeb"],
            answer: "Babur"
        },
        {
            question: "In which year did World War II end?",
            options: ["1942", "1943", "1945", "1948"],
            answer: "1945"
        },
        {
            question: "Who discovered America in 1492 according to traditional European accounts?",
            options: ["Vasco da Gama", "Christopher Columbus", "Ferdinand Magellan", "Marco Polo"],
            answer: "Christopher Columbus"
        },
        {
            question: "Which wall was built in China as a major defensive structure?",
            options: ["Berlin Wall", "Great Wall of China", "Hadrian's Wall", "Western Wall"],
            answer: "Great Wall of China"
        },
        {
            question: "Who was the first Prime Minister of Pakistan?",
            options: ["Ayub Khan", "Liaquat Ali Khan", "Zulfikar Ali Bhutto", "Benazir Bhutto"],
            answer: "Liaquat Ali Khan"
        },
        {
            question: "Which city was the capital of the Roman Empire?",
            options: ["Athens", "Rome", "Paris", "London"],
            answer: "Rome"
        },
        {
            question: "Who was the famous queen of ancient Egypt?",
            options: ["Joan of Arc", "Cleopatra", "Queen Victoria", "Elizabeth I"],
            answer: "Cleopatra"
        },
        {
            question: "In which year did the French Revolution begin?",
            options: ["1776", "1789", "1804", "1815"],
            answer: "1789"
        },
        {
            question: "Who was the first man to walk on the Moon?",
            options: ["Yuri Gagarin", "Neil Armstrong", "Buzz Aldrin", "Michael Collins"],
            answer: "Neil Armstrong"
        },
        {
            question: "Which empire was ruled by Julius Caesar?",
            options: ["Ottoman Empire", "Roman Empire", "Mongol Empire", "British Empire"],
            answer: "Roman Empire"
        },
        {
            question: "Who was the founder of the Maurya Empire?",
            options: ["Ashoka", "Chandragupta Maurya", "Harsha", "Akbar"],
            answer: "Chandragupta Maurya"
        },
        {
            question: "Which country gifted the Statue of Liberty to the United States?",
            options: ["Germany", "France", "Italy", "Spain"],
            answer: "France"
        },
        {
            question: "What was the name of the ship that carried the Pilgrims to America in 1620?",
            options: ["Santa Maria", "Mayflower", "Titanic", "Endeavour"],
            answer: "Mayflower"
        },
        {
            question: "Who was the British queen during much of the Victorian era?",
            options: ["Queen Elizabeth I", "Queen Victoria", "Queen Mary", "Queen Anne"],
            answer: "Queen Victoria"
        },
        {
            question: "Which ancient city was buried by the eruption of Mount Vesuvius in 79 CE?",
            options: ["Athens", "Pompeii", "Sparta", "Carthage"],
            answer: "Pompeii"
        },
        {
            question: "Who gave the famous 'I Have a Dream' speech?",
            options: ["Nelson Mandela", "Martin Luther King Jr.", "Malcolm X", "Barack Obama"],
            answer: "Martin Luther King Jr."
        }
    ],

    Medium: [
        {
            question: "Who was the last Mughal emperor of India?",
            options: ["Aurangzeb", "Shah Alam II", "Bahadur Shah Zafar", "Akbar II"],
            answer: "Bahadur Shah Zafar"
        },
        {
            question: "Which treaty formally ended World War I between Germany and the Allied Powers?",
            options: ["Treaty of Paris", "Treaty of Versailles", "Treaty of Rome", "Treaty of Vienna"],
            answer: "Treaty of Versailles"
        },
        {
            question: "Who was the first woman to become Prime Minister of Pakistan?",
            options: ["Fatima Jinnah", "Benazir Bhutto", "Hina Rabbani Khar", "Begum Ra'ana Liaquat Ali Khan"],
            answer: "Benazir Bhutto"
        },
        {
            question: "Which civilization developed the writing system known as cuneiform?",
            options: ["Romans", "Sumerians", "Aztecs", "Vikings"],
            answer: "Sumerians"
        },
        {
            question: "In which year did the Berlin Wall fall?",
            options: ["1985", "1987", "1989", "1991"],
            answer: "1989"
        },
        {
            question: "Who was the first emperor of a unified China?",
            options: ["Kublai Khan", "Qin Shi Huang", "Sun Yat-sen", "Liu Bang"],
            answer: "Qin Shi Huang"
        },
        {
            question: "Which explorer was the first to lead an expedition that circumnavigated the Earth?",
            options: ["Christopher Columbus", "Ferdinand Magellan", "James Cook", "Vasco da Gama"],
            answer: "Ferdinand Magellan"
        },
        {
            question: "Who founded the Ottoman Empire?",
            options: ["Suleiman the Magnificent", "Osman I", "Mehmed II", "Selim I"],
            answer: "Osman I"
        },
        {
            question: "Which event is commonly considered the beginning of World War II in Europe?",
            options: ["Invasion of Poland", "Attack on Pearl Harbor", "Battle of Britain", "Fall of France"],
            answer: "Invasion of Poland"
        },
        {
            question: "Who was the first Governor-General of Pakistan?",
            options: ["Liaquat Ali Khan", "Quaid-e-Azam", "Iskander Mirza", "Ayub Khan"],
            answer: "Quaid-e-Azam"
        },
        {
            question: "Which ancient Greek city-state was famous for its military society?",
            options: ["Athens", "Sparta", "Corinth", "Thebes"],
            answer: "Sparta"
        },
        {
            question: "Who was the leader of the Soviet Union during the Cuban Missile Crisis?",
            options: ["Joseph Stalin", "Vladimir Lenin", "Nikita Khrushchev", "Mikhail Gorbachev"],
            answer: "Nikita Khrushchev"
        },
        {
            question: "In which year did the Indian Rebellion of 1857 begin?",
            options: ["1757", "1807", "1857", "1907"],
            answer: "1857"
        },
        {
            question: "Which empire was ruled by Genghis Khan?",
            options: ["Roman Empire", "Mongol Empire", "Persian Empire", "Byzantine Empire"],
            answer: "Mongol Empire"
        },
        {
            question: "Who was the first Secretary-General of the United Nations?",
            options: ["Dag Hammarskjöld", "Trygve Lie", "U Thant", "Kofi Annan"],
            answer: "Trygve Lie"
        },
        {
            question: "Which city was the capital of the Byzantine Empire?",
            options: ["Rome", "Constantinople", "Alexandria", "Jerusalem"],
            answer: "Constantinople"
        },
        {
            question: "Who was the first female ruler of the Delhi Sultanate?",
            options: ["Nur Jahan", "Razia Sultan", "Jahanara Begum", "Mumtaz Mahal"],
            answer: "Razia Sultan"
        },
        {
            question: "Which country was formerly known as Persia?",
            options: ["Iraq", "Iran", "Turkey", "Afghanistan"],
            answer: "Iran"
        },
        {
            question: "Who was the first President of South Africa after apartheid?",
            options: ["Desmond Tutu", "Nelson Mandela", "Thabo Mbeki", "F. W. de Klerk"],
            answer: "Nelson Mandela"
        },
        {
            question: "Which document was signed in 1215 to limit the power of the English king?",
            options: ["Bill of Rights", "Magna Carta", "Declaration of Independence", "Act of Union"],
            answer: "Magna Carta"
        }
    ],

    Hard: [
        {
            question: "In which year was the Treaty of Westphalia signed?",
            options: ["1517", "1648", "1715", "1815"],
            answer: "1648"
        },
        {
            question: "Who was the last ruler of the Ptolemaic Kingdom of Egypt?",
            options: ["Nefertiti", "Hatshepsut", "Cleopatra VII", "Arsinoe II"],
            answer: "Cleopatra VII"
        },
        {
            question: "Which battle in 1066 led to Norman rule in England?",
            options: ["Battle of Agincourt", "Battle of Hastings", "Battle of Waterloo", "Battle of Bosworth"],
            answer: "Battle of Hastings"
        },
        {
            question: "Who founded the Safavid dynasty in Persia?",
            options: ["Shah Abbas I", "Ismail I", "Nader Shah", "Tahmasp I"],
            answer: "Ismail I"
        },
        {
            question: "Which ancient Greek historian is often called the Father of History?",
            options: ["Thucydides", "Herodotus", "Plato", "Aristotle"],
            answer: "Herodotus"
        },
        {
            question: "Which treaty divided the lands of Charlemagne's empire in 843?",
            options: ["Treaty of Paris", "Treaty of Verdun", "Treaty of Tordesillas", "Treaty of Utrecht"],
            answer: "Treaty of Verdun"
        },
        {
            question: "Who was the first emperor of the Roman Empire?",
            options: ["Julius Caesar", "Augustus", "Nero", "Trajan"],
            answer: "Augustus"
        },
        {
            question: "Which civilization built the city of Machu Picchu?",
            options: ["Maya", "Aztec", "Inca", "Olmec"],
            answer: "Inca"
        },
        {
            question: "In which year did the Battle of Plassey take place?",
            options: ["1757", "1764", "1776", "1857"],
            answer: "1757"
        },
        {
            question: "Who was the first ruler of the Delhi Sultanate's Mamluk dynasty?",
            options: ["Iltutmish", "Qutb al-Din Aibak", "Balban", "Alauddin Khilji"],
            answer: "Qutb al-Din Aibak"
        },
        {
            question: "Which agreement established the division of the Roman Empire after Theodosius I?",
            options: ["Edict of Milan", "Permanent division between East and West", "Treaty of Tordesillas", "Peace of Augsburg"],
            answer: "Permanent division between East and West"
        },
        {
            question: "Who was the British Prime Minister at the start of World War II?",
            options: ["Winston Churchill", "Neville Chamberlain", "Clement Attlee", "Anthony Eden"],
            answer: "Neville Chamberlain"
        },
        {
            question: "Which ancient civilization developed the city of Teotihuacan?",
            options: ["Inca", "Maya", "Teotihuacano civilization", "Phoenicians"],
            answer: "Teotihuacano civilization"
        },
        {
            question: "Who was the first woman to win a Nobel Prize?",
            options: ["Rosalind Franklin", "Marie Curie", "Dorothy Hodgkin", "Bertha von Suttner"],
            answer: "Marie Curie"
        },
        {
            question: "Which Mughal emperor commissioned the construction of the Taj Mahal?",
            options: ["Akbar", "Jahangir", "Shah Jahan", "Aurangzeb"],
            answer: "Shah Jahan"
        },
        {
            question: "In which year was the Lahore Resolution passed?",
            options: ["1930", "1935", "1940", "1947"],
            answer: "1940"
        },
        {
            question: "Which dynasty ruled China during the construction of much of the Forbidden City?",
            options: ["Tang", "Song", "Ming", "Qing"],
            answer: "Ming"
        },
        {
            question: "Who was the Carthaginian general famous for crossing the Alps with elephants?",
            options: ["Scipio Africanus", "Hannibal", "Julius Caesar", "Hasdrubal"],
            answer: "Hannibal"
        },
        {
            question: "Which conference in 1884–1885 regulated European colonization and trade in Africa?",
            options: ["Congress of Vienna", "Berlin Conference", "Yalta Conference", "Potsdam Conference"],
            answer: "Berlin Conference"
        },
        {
            question: "Who was the first caliph of the Rashidun Caliphate?",
            options: ["Umar ibn al-Khattab", "Uthman ibn Affan", "Ali ibn Abi Talib", "Abu Bakr"],
            answer: "Abu Bakr"
        }
    ]
};


const geographyBanks = {
    Easy: [
        {
            question: "What is the largest continent in the world?",
            options: ["Africa", "Asia", "Europe", "Australia"],
            answer: "Asia"
        },
        {
            question: "What is the capital of Pakistan?",
            options: ["Lahore", "Karachi", "Islamabad", "Peshawar"],
            answer: "Islamabad"
        },
        {
            question: "Which is the largest ocean on Earth?",
            options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
            answer: "Pacific Ocean"
        },
        {
            question: "Which country is famous for the Eiffel Tower?",
            options: ["Italy", "France", "Germany", "Spain"],
            answer: "France"
        },
        {
            question: "How many continents are there?",
            options: ["5", "6", "7", "8"],
            answer: "7"
        },
        {
            question: "What is the capital of Japan?",
            options: ["Seoul", "Beijing", "Tokyo", "Bangkok"],
            answer: "Tokyo"
        },
        {
            question: "Which desert is the largest hot desert in the world?",
            options: ["Gobi", "Sahara", "Thar", "Kalahari"],
            answer: "Sahara"
        },
        {
            question: "Which country is shaped like a boot?",
            options: ["Greece", "Italy", "Portugal", "Norway"],
            answer: "Italy"
        },
        {
            question: "Which is the smallest continent?",
            options: ["Europe", "Antarctica", "Australia", "South America"],
            answer: "Australia"
        },
        {
            question: "What is the capital of the United Kingdom?",
            options: ["Manchester", "London", "Liverpool", "Edinburgh"],
            answer: "London"
        },
        {
            question: "Which river flows through Egypt?",
            options: ["Amazon", "Nile", "Danube", "Thames"],
            answer: "Nile"
        },
        {
            question: "Mount Everest is located in which mountain range?",
            options: ["Alps", "Andes", "Himalayas", "Rockies"],
            answer: "Himalayas"
        },
        {
            question: "Which country has the city of Dubai?",
            options: ["Saudi Arabia", "Qatar", "United Arab Emirates", "Oman"],
            answer: "United Arab Emirates"
        },
        {
            question: "What is the capital of China?",
            options: ["Shanghai", "Beijing", "Hong Kong", "Wuhan"],
            answer: "Beijing"
        },
        {
            question: "Which ocean is between Africa and Australia?",
            options: ["Atlantic Ocean", "Pacific Ocean", "Indian Ocean", "Arctic Ocean"],
            answer: "Indian Ocean"
        },
        {
            question: "Which country is famous for the pyramids of Giza?",
            options: ["Mexico", "Egypt", "India", "Turkey"],
            answer: "Egypt"
        },
        {
            question: "What is the capital of Turkey?",
            options: ["Istanbul", "Ankara", "Izmir", "Antalya"],
            answer: "Ankara"
        },
        {
            question: "Which continent is the Sahara Desert located in?",
            options: ["Asia", "Africa", "Australia", "Europe"],
            answer: "Africa"
        },
        {
            question: "Which country has a maple leaf on its national flag?",
            options: ["Canada", "USA", "Sweden", "Finland"],
            answer: "Canada"
        },
        {
            question: "Which is the coldest continent?",
            options: ["Europe", "Asia", "Antarctica", "North America"],
            answer: "Antarctica"
        }
    ],

    Medium: [
        {
            question: "What is the capital of Australia?",
            options: ["Sydney", "Melbourne", "Canberra", "Perth"],
            answer: "Canberra"
        },
        {
            question: "Which is the longest river in South America?",
            options: ["Nile", "Amazon", "Paraná", "Orinoco"],
            answer: "Amazon"
        },
        {
            question: "Which country has the most natural lakes?",
            options: ["Russia", "Canada", "Brazil", "China"],
            answer: "Canada"
        },
        {
            question: "What is the capital of New Zealand?",
            options: ["Auckland", "Christchurch", "Wellington", "Hamilton"],
            answer: "Wellington"
        },
        {
            question: "Which mountain range separates Europe and Asia in Russia?",
            options: ["Alps", "Andes", "Ural Mountains", "Carpathians"],
            answer: "Ural Mountains"
        },
        {
            question: "Which African country was historically known as Abyssinia?",
            options: ["Ethiopia", "Kenya", "Sudan", "Ghana"],
            answer: "Ethiopia"
        },
        {
            question: "What is the capital of Argentina?",
            options: ["Santiago", "Lima", "Buenos Aires", "Montevideo"],
            answer: "Buenos Aires"
        },
        {
            question: "Which sea separates Europe and Africa?",
            options: ["Red Sea", "Mediterranean Sea", "Arabian Sea", "Black Sea"],
            answer: "Mediterranean Sea"
        },
        {
            question: "Which country is home to the ancient city of Petra?",
            options: ["Jordan", "Lebanon", "Syria", "Iraq"],
            answer: "Jordan"
        },
        {
            question: "What is the capital of South Korea?",
            options: ["Busan", "Seoul", "Incheon", "Daegu"],
            answer: "Seoul"
        },
        {
            question: "Which strait separates Asia and North America?",
            options: ["Strait of Gibraltar", "Bering Strait", "Strait of Malacca", "Bosporus Strait"],
            answer: "Bering Strait"
        },
        {
            question: "Which country is completely surrounded by South Africa?",
            options: ["Botswana", "Lesotho", "Namibia", "Zimbabwe"],
            answer: "Lesotho"
        },
        {
            question: "What is the capital of Switzerland?",
            options: ["Zurich", "Geneva", "Bern", "Basel"],
            answer: "Bern"
        },
        {
            question: "Which is the largest island in the world?",
            options: ["Madagascar", "Borneo", "Greenland", "New Guinea"],
            answer: "Greenland"
        },
        {
            question: "The Andes Mountains are mainly located on which continent?",
            options: ["Asia", "South America", "Africa", "Europe"],
            answer: "South America"
        },
        {
            question: "Which country has the most time zones when overseas territories are included?",
            options: ["Russia", "United States", "France", "China"],
            answer: "France"
        },
        {
            question: "What is the capital of Morocco?",
            options: ["Casablanca", "Marrakesh", "Rabat", "Fez"],
            answer: "Rabat"
        },
        {
            question: "Which river flows through Paris?",
            options: ["Rhine", "Seine", "Danube", "Loire"],
            answer: "Seine"
        },
        {
            question: "Which country is home to Mount Kilimanjaro?",
            options: ["Kenya", "Tanzania", "Uganda", "Ethiopia"],
            answer: "Tanzania"
        },
        {
            question: "Which is the deepest ocean trench in the world?",
            options: ["Tonga Trench", "Java Trench", "Mariana Trench", "Puerto Rico Trench"],
            answer: "Mariana Trench"
        }
    ],

    Hard: [
        {
            question: "Which country has the longest coastline in the world?",
            options: ["Russia", "Australia", "Canada", "Indonesia"],
            answer: "Canada"
        },
        {
            question: "What is the capital of Bhutan?",
            options: ["Paro", "Thimphu", "Punakha", "Kathmandu"],
            answer: "Thimphu"
        },
        {
            question: "Which lake is the deepest freshwater lake in the world?",
            options: ["Lake Victoria", "Lake Superior", "Lake Baikal", "Lake Tanganyika"],
            answer: "Lake Baikal"
        },
        {
            question: "Which country contains the region of Transylvania?",
            options: ["Hungary", "Romania", "Bulgaria", "Serbia"],
            answer: "Romania"
        },
        {
            question: "What is the capital of Kazakhstan?",
            options: ["Almaty", "Astana", "Tashkent", "Bishkek"],
            answer: "Astana"
        },
        {
            question: "Which desert stretches across parts of Mongolia and China?",
            options: ["Sahara", "Gobi", "Atacama", "Namib"],
            answer: "Gobi"
        },
        {
            question: "Which river forms much of the border between the United States and Mexico?",
            options: ["Colorado River", "Mississippi River", "Rio Grande", "Columbia River"],
            answer: "Rio Grande"
        },
        {
            question: "Which country has the largest population in South America?",
            options: ["Argentina", "Colombia", "Brazil", "Peru"],
            answer: "Brazil"
        },
        {
            question: "What is the capital of Mongolia?",
            options: ["Ulaanbaatar", "Astana", "Dushanbe", "Baku"],
            answer: "Ulaanbaatar"
        },
        {
            question: "Which African lake is the largest by surface area?",
            options: ["Lake Tanganyika", "Lake Malawi", "Lake Victoria", "Lake Chad"],
            answer: "Lake Victoria"
        },
        {
            question: "Which country is home to the region of Patagonia?",
            options: ["Brazil and Uruguay", "Argentina and Chile", "Peru and Bolivia", "Ecuador and Colombia"],
            answer: "Argentina and Chile"
        },
        {
            question: "What is the highest mountain outside Asia?",
            options: ["Mount Elbrus", "Denali", "Aconcagua", "Kilimanjaro"],
            answer: "Aconcagua"
        },
        {
            question: "Which sea has no land coastline and is defined by ocean currents?",
            options: ["Caribbean Sea", "Sargasso Sea", "Baltic Sea", "Coral Sea"],
            answer: "Sargasso Sea"
        },
        {
            question: "Which country is home to the ancient city of Timbuktu?",
            options: ["Niger", "Mali", "Chad", "Senegal"],
            answer: "Mali"
        },
        {
            question: "What is the capital of Suriname?",
            options: ["Georgetown", "Paramaribo", "Cayenne", "Caracas"],
            answer: "Paramaribo"
        },
        {
            question: "Which strait connects the Persian Gulf to the Gulf of Oman?",
            options: ["Bosphorus Strait", "Strait of Hormuz", "Bab-el-Mandeb", "Dardanelles"],
            answer: "Strait of Hormuz"
        },
        {
            question: "Which country has the most volcanoes that are considered potentially active?",
            options: ["Japan", "Indonesia", "Iceland", "Italy"],
            answer: "Indonesia"
        },
        {
            question: "Which plateau is often called the Roof of the World?",
            options: ["Deccan Plateau", "Tibetan Plateau", "Colorado Plateau", "Iranian Plateau"],
            answer: "Tibetan Plateau"
        },
        {
            question: "Which European river passes through or along ten countries?",
            options: ["Rhine", "Danube", "Seine", "Volga"],
            answer: "Danube"
        },
        {
            question: "What is the capital of Madagascar?",
            options: ["Toamasina", "Antananarivo", "Mahajanga", "Fianarantsoa"],
            answer: "Antananarivo"
        }
    ]
};


const gamingBanks = {
    Easy: [
        {
            question: "Which company created Minecraft?",
            options: ["Mojang", "Nintendo", "Ubisoft", "EA"],
            answer: "Mojang"
        },
        {
            question: "What is the main character's name in the Super Mario series?",
            options: ["Luigi", "Mario", "Wario", "Yoshi"],
            answer: "Mario"
        },
        {
            question: "Which game features the character Pikachu?",
            options: ["Minecraft", "Pokemon", "Fortnite", "Sonic"],
            answer: "Pokemon"
        },
        {
            question: "Which company makes PlayStation?",
            options: ["Microsoft", "Sony", "Nintendo", "Sega"],
            answer: "Sony"
        },
        {
            question: "What is the main objective in a battle royale game?",
            options: ["Build a house", "Be the last player or team standing", "Solve puzzles", "Collect coins only"],
            answer: "Be the last player or team standing"
        },
        {
            question: "Which game features the location called Erangel?",
            options: ["Free Fire", "PUBG", "Minecraft", "GTA V"],
            answer: "PUBG"
        },
        {
            question: "Which character is famous for saying 'It's-a me!'?",
            options: ["Sonic", "Mario", "Link", "Kirby"],
            answer: "Mario"
        },
        {
            question: "What does NPC stand for in gaming?",
            options: ["New Player Character", "Non-Player Character", "Next Play Controller", "National Player Club"],
            answer: "Non-Player Character"
        },
        {
            question: "Which game is known for building with blocks?",
            options: ["Minecraft", "FIFA", "Tekken", "Need for Speed"],
            answer: "Minecraft"
        },
        {
            question: "Which company developed Fortnite?",
            options: ["Valve", "Epic Games", "Rockstar Games", "Activision"],
            answer: "Epic Games"
        },
        {
            question: "Which game series features Sonic the Hedgehog?",
            options: ["Mario", "Sonic the Hedgehog", "Pokemon", "Halo"],
            answer: "Sonic the Hedgehog"
        },
        {
            question: "What is the name of the main currency in Fortnite?",
            options: ["Coins", "Gems", "V-Bucks", "Gold"],
            answer: "V-Bucks"
        },
        {
            question: "Which game is famous for its battle arena mode called Summoner's Rift?",
            options: ["Dota 2", "League of Legends", "Valorant", "Overwatch"],
            answer: "League of Legends"
        },
        {
            question: "Which company developed Grand Theft Auto V?",
            options: ["Rockstar Games", "Ubisoft", "Nintendo", "Capcom"],
            answer: "Rockstar Games"
        },
        {
            question: "What does HP usually represent in video games?",
            options: ["High Power", "Health Points", "Hero Player", "Hyper Play"],
            answer: "Health Points"
        },
        {
            question: "Which game features Creepers?",
            options: ["Roblox", "Minecraft", "Fortnite", "Terraria"],
            answer: "Minecraft"
        },
        {
            question: "Which console is made by Nintendo?",
            options: ["Xbox", "PlayStation", "Nintendo Switch", "Steam Deck"],
            answer: "Nintendo Switch"
        },
        {
            question: "Which game series features Master Chief?",
            options: ["Halo", "Call of Duty", "Gears of War", "Doom"],
            answer: "Halo"
        },
        {
            question: "Which sport is featured in the EA Sports FC series?",
            options: ["Basketball", "Football", "Cricket", "Tennis"],
            answer: "Football"
        },
        {
            question: "Which platform is primarily known for user-created games and experiences?",
            options: ["Roblox", "Netflix", "Spotify", "YouTube"],
            answer: "Roblox"
        }
    ],

    Medium: [
        {
            question: "Who is the main protagonist of The Legend of Zelda series?",
            options: ["Zelda", "Link", "Ganondorf", "Mario"],
            answer: "Link"
        },
        {
            question: "Which studio developed Red Dead Redemption 2?",
            options: ["Naughty Dog", "Rockstar Games", "CD Projekt Red", "Bethesda"],
            answer: "Rockstar Games"
        },
        {
            question: "What is the name of the fictional city in GTA V?",
            options: ["Liberty City", "Vice City", "Los Santos", "San Fierro"],
            answer: "Los Santos"
        },
        {
            question: "Which game features the character Geralt of Rivia?",
            options: ["Skyrim", "The Witcher 3", "Dark Souls", "Dragon Age"],
            answer: "The Witcher 3"
        },
        {
            question: "Which company developed the Dark Souls series?",
            options: ["FromSoftware", "Ubisoft", "EA", "Square Enix"],
            answer: "FromSoftware"
        },
        {
            question: "What is the name of the main villain in the Super Mario series?",
            options: ["Bowser", "Wario", "Donkey Kong", "King Boo"],
            answer: "Bowser"
        },
        {
            question: "Which game popularized the phrase 'Winner Winner Chicken Dinner'?",
            options: ["Fortnite", "PUBG", "Apex Legends", "Call of Duty"],
            answer: "PUBG"
        },
        {
            question: "Which character is the mascot of the Sonic franchise?",
            options: ["Tails", "Knuckles", "Sonic", "Shadow"],
            answer: "Sonic"
        },
        {
            question: "Which game takes place in the fictional world of Tamriel?",
            options: ["The Elder Scrolls", "The Witcher", "Fallout", "Mass Effect"],
            answer: "The Elder Scrolls"
        },
        {
            question: "Which studio created the game God of War?",
            options: ["Santa Monica Studio", "Insomniac Games", "Naughty Dog", "Bungie"],
            answer: "Santa Monica Studio"
        },
        {
            question: "What is the name of the protagonist in the original Half-Life?",
            options: ["Master Chief", "Gordon Freeman", "Doom Slayer", "Marcus Fenix"],
            answer: "Gordon Freeman"
        },
        {
            question: "Which game features the island called Tsushima?",
            options: ["Ghost of Tsushima", "Sekiro", "Nioh", "Assassin's Creed"],
            answer: "Ghost of Tsushima"
        },
        {
            question: "Which company owns the Xbox brand?",
            options: ["Sony", "Microsoft", "Nintendo", "Google"],
            answer: "Microsoft"
        },
        {
            question: "Which game features the battle arena called Dust II?",
            options: ["Valorant", "Counter-Strike", "Overwatch", "Rainbow Six Siege"],
            answer: "Counter-Strike"
        },
        {
            question: "Which game features the character Kratos?",
            options: ["God of War", "Devil May Cry", "Mortal Kombat", "Darksiders"],
            answer: "God of War"
        },
        {
            question: "What is the name of the main character in the Portal series?",
            options: ["Chell", "Alyx", "Lara", "Ellie"],
            answer: "Chell"
        },
        {
            question: "Which game series features the fictional country of Kyrat?",
            options: ["Far Cry", "GTA", "Watch Dogs", "Battlefield"],
            answer: "Far Cry"
        },
        {
            question: "Which studio developed The Last of Us?",
            options: ["Insomniac Games", "Naughty Dog", "Rockstar Games", "Remedy"],
            answer: "Naughty Dog"
        },
        {
            question: "Which game features the character Agent 47?",
            options: ["Splinter Cell", "Hitman", "Max Payne", "Metal Gear Solid"],
            answer: "Hitman"
        },
        {
            question: "What is the name of the main island in Fortnite's original Battle Royale map?",
            options: ["Athena", "Erangel", "Verdansk", "San Andreas"],
            answer: "Athena"
        }
    ],

    Hard: [
        {
            question: "Which year was the original Doom released?",
            options: ["1991", "1993", "1995", "1997"],
            answer: "1993"
        },
        {
            question: "Which game was the first in the Metal Gear series?",
            options: ["Metal Gear Solid", "Metal Gear", "Metal Gear 2", "Snake Eater"],
            answer: "Metal Gear"
        },
        {
            question: "Who composed the music for the original Super Mario Bros.?",
            options: ["Nobuo Uematsu", "Koji Kondo", "Yoko Shimomura", "Hans Zimmer"],
            answer: "Koji Kondo"
        },
        {
            question: "Which studio developed Bloodborne?",
            options: ["Capcom", "FromSoftware", "Konami", "PlatinumGames"],
            answer: "FromSoftware"
        },
        {
            question: "What is the name of the protagonist in BioShock Infinite?",
            options: ["Booker DeWitt", "Jack Ryan", "Andrew Ryan", "Atlas"],
            answer: "Booker DeWitt"
        },
        {
            question: "Which game introduced the fictional language Dovahzul?",
            options: ["The Elder Scrolls V: Skyrim", "Oblivion", "Morrowind", "Fallout 4"],
            answer: "The Elder Scrolls V: Skyrim"
        },
        {
            question: "Which company originally created the Resident Evil franchise?",
            options: ["Konami", "Capcom", "Square Enix", "Sega"],
            answer: "Capcom"
        },
        {
            question: "What is the name of the kingdom in Hollow Knight?",
            options: ["Lordran", "Hallownest", "Drangleic", "Yharnam"],
            answer: "Hallownest"
        },
        {
            question: "Which game won The Game Awards Game of the Year in 2020?",
            options: ["Ghost of Tsushima", "The Last of Us Part II", "Hades", "Doom Eternal"],
            answer: "The Last of Us Part II"
        },
        {
            question: "Which studio created the original Dark Souls?",
            options: ["FromSoftware", "PlatinumGames", "Team Ninja", "Bandai Namco"],
            answer: "FromSoftware"
        },
        {
            question: "What is the name of the protagonist in Persona 5?",
            options: ["Yu Narukami", "Joker", "Makoto Yuki", "Ryuji Sakamoto"],
            answer: "Joker"
        },
        {
            question: "Which game features the fictional city of Rapture?",
            options: ["BioShock", "Dishonored", "Prey", "Deus Ex"],
            answer: "BioShock"
        },
        {
            question: "Which company developed the original Final Fantasy game?",
            options: ["Capcom", "Square", "Sega", "Atlus"],
            answer: "Square"
        },
        {
            question: "What is the name of the main character in Celeste?",
            options: ["Madeline", "Chara", "Frisk", "Mae"],
            answer: "Madeline"
        },
        {
            question: "Which game features the fictional region of Toussaint?",
            options: ["Skyrim", "The Witcher 3: Blood and Wine", "Dragon Age: Inquisition", "Elden Ring"],
            answer: "The Witcher 3: Blood and Wine"
        },
        {
            question: "Which game engine is associated with the original Unreal Tournament?",
            options: ["Unity", "Unreal Engine", "Frostbite", "Source"],
            answer: "Unreal Engine"
        },
        {
            question: "Who is the main antagonist of the first Portal game?",
            options: ["Cortana", "GLaDOS", "SHODAN", "Wheatley"],
            answer: "GLaDOS"
        },
        {
            question: "Which game features the character Solaire of Astora?",
            options: ["Dark Souls", "Bloodborne", "Sekiro", "Demon's Souls"],
            answer: "Dark Souls"
        },
        {
            question: "Which studio developed the game Disco Elysium?",
            options: ["ZA/UM", "Obsidian", "Larian Studios", "CD Projekt Red"],
            answer: "ZA/UM"
        },
        {
            question: "Which game introduced the character Lara Croft?",
            options: ["Uncharted", "Tomb Raider", "Prince of Persia", "Resident Evil"],
            answer: "Tomb Raider"
        }
    ]
};


const foodCookingBanks = {
    Easy: [
        {
            question: "Which fruit is commonly used to make guacamole?",
            options: ["Apple", "Avocado", "Banana", "Orange"],
            answer: "Avocado"
        },
        {
            question: "Which ingredient makes bread rise?",
            options: ["Salt", "Sugar", "Yeast", "Butter"],
            answer: "Yeast"
        },
        {
            question: "What is the main ingredient in an omelette?",
            options: ["Milk", "Eggs", "Flour", "Rice"],
            answer: "Eggs"
        },
        {
            question: "Which vegetable is known for making people cry when cut?",
            options: ["Potato", "Carrot", "Onion", "Cucumber"],
            answer: "Onion"
        },
        {
            question: "Which drink is made by brewing coffee beans?",
            options: ["Tea", "Coffee", "Juice", "Milkshake"],
            answer: "Coffee"
        },
        {
            question: "What is the main ingredient in French fries?",
            options: ["Potato", "Tomato", "Onion", "Cabbage"],
            answer: "Potato"
        },
        {
            question: "Which fruit is famous for having a yellow peel?",
            options: ["Grapes", "Banana", "Strawberry", "Cherry"],
            answer: "Banana"
        },
        {
            question: "What do we use to sweeten tea?",
            options: ["Salt", "Pepper", "Sugar", "Vinegar"],
            answer: "Sugar"
        },
        {
            question: "Which food is made from milk?",
            options: ["Cheese", "Bread", "Rice", "Pasta"],
            answer: "Cheese"
        },
        {
            question: "Which kitchen tool is used to cut vegetables?",
            options: ["Spoon", "Knife", "Plate", "Cup"],
            answer: "Knife"
        },
        {
            question: "Which fruit is used to make orange juice?",
            options: ["Lemon", "Apple", "Orange", "Mango"],
            answer: "Orange"
        },
        {
            question: "What is the main ingredient in popcorn?",
            options: ["Rice", "Corn", "Wheat", "Barley"],
            answer: "Corn"
        },
        {
            question: "Which food is commonly used to make a sandwich?",
            options: ["Bread", "Soup", "Ice cream", "Cake"],
            answer: "Bread"
        },
        {
            question: "Which spice is commonly used to make food spicy?",
            options: ["Cinnamon", "Chili", "Vanilla", "Cardamom"],
            answer: "Chili"
        },
        {
            question: "What is sushi commonly associated with?",
            options: ["Italy", "Japan", "Mexico", "France"],
            answer: "Japan"
        },
        {
            question: "Which of these is a dairy product?",
            options: ["Butter", "Rice", "Apple", "Chicken"],
            answer: "Butter"
        },
        {
            question: "What do we use to boil water?",
            options: ["Freezer", "Kettle", "Toaster", "Blender"],
            answer: "Kettle"
        },
        {
            question: "Which food is usually served cold as a dessert?",
            options: ["Ice cream", "Soup", "Curry", "Fried rice"],
            answer: "Ice cream"
        },
        {
            question: "Which grain is commonly used to make rice dishes?",
            options: ["Corn", "Rice", "Oats", "Wheat"],
            answer: "Rice"
        },
        {
            question: "Which utensil is commonly used for eating soup?",
            options: ["Fork", "Spoon", "Knife", "Chopsticks"],
            answer: "Spoon"
        }
    ],

    Medium: [
        {
            question: "Which country is famous for inventing pizza in its modern form?",
            options: ["France", "Italy", "Germany", "Spain"],
            answer: "Italy"
        },
        {
            question: "What is the main ingredient in hummus?",
            options: ["Lentils", "Chickpeas", "Potatoes", "Peas"],
            answer: "Chickpeas"
        },
        {
            question: "Which herb is traditionally used in pesto?",
            options: ["Basil", "Mint", "Parsley", "Dill"],
            answer: "Basil"
        },
        {
            question: "What does the cooking term 'sauté' mean?",
            options: ["Boil slowly", "Fry quickly in a little fat", "Bake in an oven", "Freeze food"],
            answer: "Fry quickly in a little fat"
        },
        {
            question: "Which cheese is traditionally used in a Greek salad?",
            options: ["Cheddar", "Feta", "Mozzarella", "Gouda"],
            answer: "Feta"
        },
        {
            question: "Which country is associated with the dish paella?",
            options: ["Spain", "India", "China", "Turkey"],
            answer: "Spain"
        },
        {
            question: "What is the main ingredient in traditional miso soup?",
            options: ["Tomato paste", "Miso paste", "Cream", "Coconut milk"],
            answer: "Miso paste"
        },
        {
            question: "Which cooking method uses hot air inside an oven?",
            options: ["Boiling", "Baking", "Steaming", "Poaching"],
            answer: "Baking"
        },
        {
            question: "What is tofu mainly made from?",
            options: ["Rice", "Soybeans", "Wheat", "Corn"],
            answer: "Soybeans"
        },
        {
            question: "Which spice gives turmeric its bright yellow color?",
            options: ["Curcumin", "Capsaicin", "Caffeine", "Menthol"],
            answer: "Curcumin"
        },
        {
            question: "Which pasta is shaped like small rice grains?",
            options: ["Penne", "Orzo", "Fusilli", "Lasagna"],
            answer: "Orzo"
        },
        {
            question: "What is the main ingredient in traditional falafel?",
            options: ["Chickpeas or fava beans", "Potatoes", "Cheese", "Rice"],
            answer: "Chickpeas or fava beans"
        },
        {
            question: "Which sauce is traditionally served with eggs Benedict?",
            options: ["Tomato sauce", "Hollandaise sauce", "Soy sauce", "Barbecue sauce"],
            answer: "Hollandaise sauce"
        },
        {
            question: "What is the process of cooking food in hot oil called?",
            options: ["Steaming", "Frying", "Grilling", "Poaching"],
            answer: "Frying"
        },
        {
            question: "Which nut is used to make marzipan?",
            options: ["Peanut", "Almond", "Cashew", "Walnut"],
            answer: "Almond"
        },
        {
            question: "Which country is famous for the dish kimchi?",
            options: ["South Korea", "Brazil", "Egypt", "Greece"],
            answer: "South Korea"
        },
        {
            question: "What is the main ingredient in traditional gazpacho?",
            options: ["Tomato", "Potato", "Chicken", "Lentils"],
            answer: "Tomato"
        },
        {
            question: "Which kitchen tool is used to remove the skin of vegetables?",
            options: ["Whisk", "Peeler", "Grater", "Ladle"],
            answer: "Peeler"
        },
        {
            question: "What does 'al dente' mean when cooking pasta?",
            options: ["Very soft", "Firm to the bite", "Burnt", "Completely raw"],
            answer: "Firm to the bite"
        },
        {
            question: "Which ingredient is essential in traditional mayonnaise?",
            options: ["Egg yolk", "Rice flour", "Cocoa powder", "Yeast"],
            answer: "Egg yolk"
        }
    ],

    Hard: [
        {
            question: "What is the French cooking term 'julienne'?",
            options: ["Cutting food into thin strips", "Cooking in steam", "Roasting whole", "Mixing ingredients"],
            answer: "Cutting food into thin strips"
        },
        {
            question: "Which Japanese seasoning is made from fermented soybeans?",
            options: ["Miso", "Wasabi", "Mirin", "Ponzu"],
            answer: "Miso"
        },
        {
            question: "What is the primary ingredient in traditional béchamel sauce?",
            options: ["Tomatoes", "Milk", "Olive oil", "Vinegar"],
            answer: "Milk"
        },
        {
            question: "Which chemical reaction causes browning in seared meat?",
            options: ["Fermentation", "Maillard reaction", "Photosynthesis", "Caramelization only"],
            answer: "Maillard reaction"
        },
        {
            question: "What is the main ingredient in the Middle Eastern dish tabbouleh?",
            options: ["Bulgur wheat", "Potato", "Cornmeal", "Barley malt"],
            answer: "Bulgur wheat"
        },
        {
            question: "Which French term describes cooking food in a vacuum-sealed bag at a controlled temperature?",
            options: ["Flambé", "Sous vide", "Confit", "Braising"],
            answer: "Sous vide"
        },
        {
            question: "What is the main ingredient in traditional Japanese dashi stock?",
            options: ["Kombu and bonito flakes", "Tomatoes and onions", "Milk and butter", "Chickpeas and lentils"],
            answer: "Kombu and bonito flakes"
        },
        {
            question: "Which spice is obtained from the dried stigmas of a flower?",
            options: ["Cumin", "Saffron", "Paprika", "Nutmeg"],
            answer: "Saffron"
        },
        {
            question: "What is the process of slowly cooking food in fat called?",
            options: ["Confit", "Blanching", "Grilling", "Broiling"],
            answer: "Confit"
        },
        {
            question: "Which ingredient gives traditional sourdough bread its fermentation culture?",
            options: ["Baking soda", "Sourdough starter", "Corn syrup", "Gelatin"],
            answer: "Sourdough starter"
        },
        {
            question: "What is the culinary term for removing fat or impurities from the surface of a liquid?",
            options: ["Skimming", "Whisking", "Folding", "Kneading"],
            answer: "Skimming"
        },
        {
            question: "Which Italian rice variety is commonly used for risotto?",
            options: ["Arborio", "Basmati", "Jasmine", "Wild rice"],
            answer: "Arborio"
        },
        {
            question: "What is the main ingredient in traditional pesto alla Genovese besides basil?",
            options: ["Pine nuts", "Peanuts", "Pumpkin seeds", "Sesame seeds"],
            answer: "Pine nuts"
        },
        {
            question: "Which process turns cream into butter?",
            options: ["Churning", "Distillation", "Pickling", "Blanching"],
            answer: "Churning"
        },
        {
            question: "What is the purpose of blanching vegetables?",
            options: ["Briefly cooking them before cooling", "Freezing them raw", "Drying them completely", "Cooking them in sugar"],
            answer: "Briefly cooking them before cooling"
        },
        {
            question: "Which French mother sauce is made using a roux and milk?",
            options: ["Velouté", "Béchamel", "Espagnole", "Hollandaise"],
            answer: "Béchamel"
        },
        {
            question: "What does the term 'emulsification' mean in cooking?",
            options: ["Combining liquids that normally do not mix", "Burning sugar", "Removing water by freezing", "Grinding spices"],
            answer: "Combining liquids that normally do not mix"
        },
        {
            question: "Which grain is traditionally used in Ethiopian injera?",
            options: ["Teff", "Quinoa", "Barley", "Rye"],
            answer: "Teff"
        },
        {
            question: "What is the culinary term for cooking food slowly in a small amount of liquid?",
            options: ["Braising", "Deep-frying", "Grilling", "Blanching"],
            answer: "Braising"
        },
        {
            question: "Which ingredient is responsible for the heat in chili peppers?",
            options: ["Curcumin", "Capsaicin", "Lycopene", "Pectin"],
            answer: "Capsaicin"
        }
    ]
};


const travelPlacesBanks = {
    Easy: [
        {
            question: "What is the capital of France?",
            options: ["London", "Paris", "Rome", "Madrid"],
            answer: "Paris"
        },
        {
            question: "Which country is famous for the Great Wall?",
            options: ["Japan", "China", "India", "Thailand"],
            answer: "China"
        },
        {
            question: "Which city is known as the Big Apple?",
            options: ["Los Angeles", "New York City", "Chicago", "Miami"],
            answer: "New York City"
        },
        {
            question: "Which country has the Eiffel Tower?",
            options: ["Italy", "France", "Germany", "Spain"],
            answer: "France"
        },
        {
            question: "What is the capital of Japan?",
            options: ["Seoul", "Beijing", "Tokyo", "Bangkok"],
            answer: "Tokyo"
        },
        {
            question: "Which country is famous for the pyramids of Giza?",
            options: ["Egypt", "Mexico", "Greece", "Turkey"],
            answer: "Egypt"
        },
        {
            question: "Which city is famous for the Colosseum?",
            options: ["Athens", "Rome", "Paris", "Lisbon"],
            answer: "Rome"
        },
        {
            question: "Which country is shaped like a boot?",
            options: ["Portugal", "Italy", "Norway", "Brazil"],
            answer: "Italy"
        },
        {
            question: "What is the capital of Pakistan?",
            options: ["Karachi", "Lahore", "Islamabad", "Peshawar"],
            answer: "Islamabad"
        },
        {
            question: "Which ocean is the largest in the world?",
            options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
            answer: "Pacific Ocean"
        },
        {
            question: "Which country is famous for kangaroos?",
            options: ["Australia", "Canada", "Russia", "South Africa"],
            answer: "Australia"
        },
        {
            question: "Which city is famous for the Statue of Liberty?",
            options: ["London", "New York City", "Toronto", "Sydney"],
            answer: "New York City"
        },
        {
            question: "What is the capital of the United Kingdom?",
            options: ["Manchester", "London", "Liverpool", "Birmingham"],
            answer: "London"
        },
        {
            question: "Which country is home to the Taj Mahal?",
            options: ["Pakistan", "India", "Bangladesh", "Nepal"],
            answer: "India"
        },
        {
            question: "Which city is famous for its canals and gondolas?",
            options: ["Venice", "Berlin", "Dubai", "Moscow"],
            answer: "Venice"
        },
        {
            question: "Which country is famous for the Amazon Rainforest?",
            options: ["Brazil", "Japan", "Iceland", "Egypt"],
            answer: "Brazil"
        },
        {
            question: "What is the capital of Saudi Arabia?",
            options: ["Jeddah", "Riyadh", "Mecca", "Medina"],
            answer: "Riyadh"
        },
        {
            question: "Which country is famous for Mount Fuji?",
            options: ["China", "Japan", "South Korea", "Nepal"],
            answer: "Japan"
        },
        {
            question: "Which city is famous for the Burj Khalifa?",
            options: ["Doha", "Abu Dhabi", "Dubai", "Muscat"],
            answer: "Dubai"
        },
        {
            question: "Which country is known for its maple leaf symbol?",
            options: ["Canada", "Australia", "Germany", "Sweden"],
            answer: "Canada"
        }
    ],

    Medium: [
        {
            question: "What is the capital of Switzerland?",
            options: ["Zurich", "Geneva", "Bern", "Basel"],
            answer: "Bern"
        },
        {
            question: "Which European city is divided by the River Danube?",
            options: ["Budapest", "Madrid", "Lisbon", "Oslo"],
            answer: "Budapest"
        },
        {
            question: "Petra, an ancient archaeological city, is located in which country?",
            options: ["Jordan", "Egypt", "Lebanon", "Iran"],
            answer: "Jordan"
        },
        {
            question: "Which country has the city of Marrakech?",
            options: ["Morocco", "Tunisia", "Algeria", "Libya"],
            answer: "Morocco"
        },
        {
            question: "What is the capital of New Zealand?",
            options: ["Auckland", "Wellington", "Christchurch", "Hamilton"],
            answer: "Wellington"
        },
        {
            question: "Which country is home to the ancient city of Machu Picchu?",
            options: ["Chile", "Peru", "Argentina", "Bolivia"],
            answer: "Peru"
        },
        {
            question: "Which city is known as the City of Canals in Belgium?",
            options: ["Bruges", "Brussels", "Antwerp", "Ghent"],
            answer: "Bruges"
        },
        {
            question: "What is the capital of South Korea?",
            options: ["Busan", "Seoul", "Incheon", "Daegu"],
            answer: "Seoul"
        },
        {
            question: "Which country has the famous city of Dubrovnik?",
            options: ["Croatia", "Greece", "Serbia", "Romania"],
            answer: "Croatia"
        },
        {
            question: "Which desert is mainly located in northern Africa?",
            options: ["Gobi", "Sahara", "Kalahari", "Atacama"],
            answer: "Sahara"
        },
        {
            question: "What is the capital of Norway?",
            options: ["Stockholm", "Oslo", "Helsinki", "Copenhagen"],
            answer: "Oslo"
        },
        {
            question: "Which country is home to the ancient city of Angkor Wat?",
            options: ["Vietnam", "Cambodia", "Laos", "Thailand"],
            answer: "Cambodia"
        },
        {
            question: "Which city is famous for the Sagrada Família?",
            options: ["Madrid", "Barcelona", "Seville", "Valencia"],
            answer: "Barcelona"
        },
        {
            question: "What is the capital of Turkey?",
            options: ["Istanbul", "Ankara", "Izmir", "Antalya"],
            answer: "Ankara"
        },
        {
            question: "Which country is home to the Galápagos Islands?",
            options: ["Ecuador", "Colombia", "Peru", "Mexico"],
            answer: "Ecuador"
        },
        {
            question: "Which city is famous for the Acropolis?",
            options: ["Athens", "Rome", "Cairo", "Istanbul"],
            answer: "Athens"
        },
        {
            question: "What is the capital of Iceland?",
            options: ["Reykjavik", "Dublin", "Helsinki", "Tallinn"],
            answer: "Reykjavik"
        },
        {
            question: "Which country is home to the Serengeti National Park?",
            options: ["Kenya", "Tanzania", "Uganda", "Namibia"],
            answer: "Tanzania"
        },
        {
            question: "Which city is famous for the Golden Gate Bridge?",
            options: ["San Francisco", "Seattle", "Boston", "New York"],
            answer: "San Francisco"
        },
        {
            question: "What is the capital of Portugal?",
            options: ["Porto", "Lisbon", "Faro", "Coimbra"],
            answer: "Lisbon"
        }
    ],

    Hard: [
        {
            question: "What is the capital of Bhutan?",
            options: ["Paro", "Thimphu", "Punakha", "Phuentsholing"],
            answer: "Thimphu"
        },
        {
            question: "Which country contains the ancient city of Samarkand?",
            options: ["Uzbekistan", "Kazakhstan", "Turkmenistan", "Tajikistan"],
            answer: "Uzbekistan"
        },
        {
            question: "Which strait separates Spain from Morocco?",
            options: ["Bering Strait", "Strait of Gibraltar", "Malacca Strait", "Dover Strait"],
            answer: "Strait of Gibraltar"
        },
        {
            question: "What is the capital of Mongolia?",
            options: ["Ulaanbaatar", "Astana", "Bishkek", "Dushanbe"],
            answer: "Ulaanbaatar"
        },
        {
            question: "Which country is home to the ancient city of Bagan?",
            options: ["Myanmar", "Thailand", "Vietnam", "Nepal"],
            answer: "Myanmar"
        },
        {
            question: "Which African country has the city of Timbuktu?",
            options: ["Mali", "Niger", "Chad", "Sudan"],
            answer: "Mali"
        },
        {
            question: "What is the capital of Slovenia?",
            options: ["Zagreb", "Ljubljana", "Sarajevo", "Skopje"],
            answer: "Ljubljana"
        },
        {
            question: "Which country is home to the ancient city of Persepolis?",
            options: ["Iraq", "Iran", "Syria", "Turkey"],
            answer: "Iran"
        },
        {
            question: "Which mountain range separates France and Spain?",
            options: ["Alps", "Pyrenees", "Carpathians", "Apennines"],
            answer: "Pyrenees"
        },
        {
            question: "What is the capital of Madagascar?",
            options: ["Antananarivo", "Maputo", "Lusaka", "Harare"],
            answer: "Antananarivo"
        },
        {
            question: "Which country has the city of Lalibela, known for its rock-hewn churches?",
            options: ["Ethiopia", "Kenya", "Ghana", "Senegal"],
            answer: "Ethiopia"
        },
        {
            question: "Which sea lies between the Arabian Peninsula and northeastern Africa?",
            options: ["Black Sea", "Red Sea", "Baltic Sea", "Caspian Sea"],
            answer: "Red Sea"
        },
        {
            question: "What is the capital of Kyrgyzstan?",
            options: ["Bishkek", "Tashkent", "Dushanbe", "Ashgabat"],
            answer: "Bishkek"
        },
        {
            question: "Which country is home to the ancient city of Hampi?",
            options: ["India", "Sri Lanka", "Nepal", "Pakistan"],
            answer: "India"
        },
        {
            question: "Which island is shared by Haiti and the Dominican Republic?",
            options: ["Jamaica", "Hispaniola", "Cuba", "Puerto Rico"],
            answer: "Hispaniola"
        },
        {
            question: "What is the capital of Laos?",
            options: ["Vientiane", "Hanoi", "Phnom Penh", "Yangon"],
            answer: "Vientiane"
        },
        {
            question: "Which country is home to the ancient city of Ephesus?",
            options: ["Greece", "Turkey", "Egypt", "Italy"],
            answer: "Turkey"
        },
        {
            question: "Which strait connects the Persian Gulf with the Gulf of Oman?",
            options: ["Strait of Hormuz", "Strait of Malacca", "Dardanelles", "Bosporus"],
            answer: "Strait of Hormuz"
        },
        {
            question: "What is the capital of Albania?",
            options: ["Tirana", "Sofia", "Belgrade", "Podgorica"],
            answer: "Tirana"
        },
        {
            question: "Which country is home to the ancient city of Carthage?",
            options: ["Tunisia", "Morocco", "Algeria", "Libya"],
            answer: "Tunisia"
        }
    ]
};


const mixedChallengeBanks = {
    Easy: [
        {
            question: "Which planet is known as the Red Planet?",
            options: ["Venus", "Mars", "Jupiter", "Mercury"],
            answer: "Mars"
        },
        {
            question: "Who is known as the King of Football?",
            options: ["Cristiano Ronaldo", "Lionel Messi", "Pele", "Neymar"],
            answer: "Pele"
        },
        {
            question: "Which language is used to structure web pages?",
            options: ["CSS", "HTML", "Python", "Java"],
            answer: "HTML"
        },
        {
            question: "What is the capital of Italy?",
            options: ["Paris", "Rome", "Berlin", "Madrid"],
            answer: "Rome"
        },
        {
            question: "Which animal is known as the King of the Jungle?",
            options: ["Tiger", "Elephant", "Lion", "Leopard"],
            answer: "Lion"
        },
        {
            question: "Which company created the PlayStation?",
            options: ["Microsoft", "Sony", "Nintendo", "Sega"],
            answer: "Sony"
        },
        {
            question: "How many sides does a triangle have?",
            options: ["Two", "Three", "Four", "Five"],
            answer: "Three"
        },
        {
            question: "Which gas do humans need to breathe?",
            options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"],
            answer: "Oxygen"
        },
        {
            question: "Which country is famous for the Eiffel Tower?",
            options: ["Germany", "France", "Italy", "Japan"],
            answer: "France"
        },
        {
            question: "Which fruit is used to make traditional lemonade?",
            options: ["Apple", "Lemon", "Banana", "Grapes"],
            answer: "Lemon"
        },
        {
            question: "Who wrote the Harry Potter book series?",
            options: ["J.K. Rowling", "William Shakespeare", "Charles Dickens", "Mark Twain"],
            answer: "J.K. Rowling"
        },
        {
            question: "Which ocean is the largest?",
            options: ["Atlantic", "Indian", "Pacific", "Arctic"],
            answer: "Pacific"
        },
        {
            question: "What does CPU stand for?",
            options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Power Unit"],
            answer: "Central Processing Unit"
        },
        {
            question: "Which sport uses a bat and a ball?",
            options: ["Swimming", "Cricket", "Boxing", "Cycling"],
            answer: "Cricket"
        },
        {
            question: "What is the main ingredient in chocolate?",
            options: ["Cocoa", "Potato", "Rice", "Cheese"],
            answer: "Cocoa"
        },
        {
            question: "Which game features the character Mario?",
            options: ["Minecraft", "Super Mario", "Fortnite", "Sonic"],
            answer: "Super Mario"
        },
        {
            question: "How many days are there in a week?",
            options: ["Five", "Six", "Seven", "Eight"],
            answer: "Seven"
        },
        {
            question: "Which historical monument is located in Agra, India?",
            options: ["Colosseum", "Taj Mahal", "Eiffel Tower", "Big Ben"],
            answer: "Taj Mahal"
        },
        {
            question: "Which programming language is commonly used for web page styling?",
            options: ["HTML", "CSS", "SQL", "C++"],
            answer: "CSS"
        },
        {
            question: "Which country is famous for sushi?",
            options: ["Japan", "Mexico", "Brazil", "Egypt"],
            answer: "Japan"
        }
    ],

    Medium: [
        {
            question: "Who developed the theory of general relativity?",
            options: ["Isaac Newton", "Albert Einstein", "Galileo Galilei", "Nikola Tesla"],
            answer: "Albert Einstein"
        },
        {
            question: "Which programming language is mainly used with React?",
            options: ["JavaScript", "C", "Ruby", "Swift"],
            answer: "JavaScript"
        },
        {
            question: "Which country won the FIFA World Cup in 2022?",
            options: ["France", "Brazil", "Argentina", "Germany"],
            answer: "Argentina"
        },
        {
            question: "What is the chemical symbol for gold?",
            options: ["Ag", "Au", "Fe", "Go"],
            answer: "Au"
        },
        {
            question: "Who was the first person to walk on the Moon?",
            options: ["Buzz Aldrin", "Neil Armstrong", "Yuri Gagarin", "Michael Collins"],
            answer: "Neil Armstrong"
        },
        {
            question: "Which city hosted the 2016 Summer Olympics?",
            options: ["London", "Tokyo", "Rio de Janeiro", "Beijing"],
            answer: "Rio de Janeiro"
        },
        {
            question: "Which company developed the Windows operating system?",
            options: ["Apple", "Microsoft", "Google", "IBM"],
            answer: "Microsoft"
        },
        {
            question: "What is the hardest natural substance?",
            options: ["Gold", "Iron", "Diamond", "Quartz"],
            answer: "Diamond"
        },
        {
            question: "Which civilization built Machu Picchu?",
            options: ["Roman", "Inca", "Greek", "Egyptian"],
            answer: "Inca"
        },
        {
            question: "Which country is home to the city of Istanbul?",
            options: ["Greece", "Turkey", "Iran", "Egypt"],
            answer: "Turkey"
        },
        {
            question: "Which game studio developed Minecraft?",
            options: ["Mojang", "Ubisoft", "Valve", "Rockstar Games"],
            answer: "Mojang"
        },
        {
            question: "What is the main ingredient in traditional hummus?",
            options: ["Chickpeas", "Potatoes", "Rice", "Tomatoes"],
            answer: "Chickpeas"
        },
        {
            question: "Which blood cells help the body fight infections?",
            options: ["Red blood cells", "White blood cells", "Platelets", "Plasma"],
            answer: "White blood cells"
        },
        {
            question: "Who painted the Mona Lisa?",
            options: ["Pablo Picasso", "Leonardo da Vinci", "Vincent van Gogh", "Claude Monet"],
            answer: "Leonardo da Vinci"
        },
        {
            question: "Which country is famous for the ancient city of Petra?",
            options: ["Jordan", "Egypt", "Italy", "India"],
            answer: "Jordan"
        },
        {
            question: "What does URL stand for?",
            options: ["Uniform Resource Locator", "Universal Record Link", "User Reference Location", "United Resource Language"],
            answer: "Uniform Resource Locator"
        },
        {
            question: "Which sport is associated with Wimbledon?",
            options: ["Football", "Tennis", "Cricket", "Golf"],
            answer: "Tennis"
        },
        {
            question: "Which gas is most abundant in Earth's atmosphere?",
            options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
            answer: "Nitrogen"
        },
        {
            question: "Which spice is known for its bright yellow color?",
            options: ["Black pepper", "Turmeric", "Cinnamon", "Cloves"],
            answer: "Turmeric"
        },
        {
            question: "Which planet has the most prominent ring system?",
            options: ["Mars", "Saturn", "Earth", "Venus"],
            answer: "Saturn"
        }
    ],

    Hard: [
        {
            question: "Which data structure follows the Last In, First Out principle?",
            options: ["Queue", "Stack", "Tree", "Graph"],
            answer: "Stack"
        },
        {
            question: "In which year did the French Revolution begin?",
            options: ["1776", "1789", "1815", "1848"],
            answer: "1789"
        },
        {
            question: "What is the SI unit of electrical resistance?",
            options: ["Volt", "Ampere", "Ohm", "Watt"],
            answer: "Ohm"
        },
        {
            question: "Which country has the ancient city of Persepolis?",
            options: ["Iran", "Iraq", "Turkey", "Greece"],
            answer: "Iran"
        },
        {
            question: "Which algorithm is commonly used for finding the shortest path in a weighted graph with non-negative edges?",
            options: ["Binary Search", "Dijkstra's Algorithm", "Bubble Sort", "Merge Sort"],
            answer: "Dijkstra's Algorithm"
        },
        {
            question: "Who wrote the historical work 'The Histories'?",
            options: ["Thucydides", "Herodotus", "Plato", "Aristotle"],
            answer: "Herodotus"
        },
        {
            question: "Which element has the atomic number 26?",
            options: ["Copper", "Iron", "Zinc", "Silver"],
            answer: "Iron"
        },
        {
            question: "Which country contains the Atacama Desert?",
            options: ["Chile", "Peru", "Brazil", "Argentina"],
            answer: "Chile"
        },
        {
            question: "Which game introduced the fictional world of Hyrule?",
            options: ["Final Fantasy", "The Legend of Zelda", "Dark Souls", "Minecraft"],
            answer: "The Legend of Zelda"
        },
        {
            question: "What is the French cooking term 'mise en place' about?",
            options: ["Preparing and organizing ingredients", "Cooking at high heat", "Serving dessert", "Freezing food"],
            answer: "Preparing and organizing ingredients"
        },
        {
            question: "Which scientist formulated the three laws of motion?",
            options: ["Albert Einstein", "Isaac Newton", "James Watt", "Michael Faraday"],
            answer: "Isaac Newton"
        },
        {
            question: "Which battle in 1066 led to Norman rule in England?",
            options: ["Battle of Waterloo", "Battle of Hastings", "Battle of Agincourt", "Battle of Trafalgar"],
            answer: "Battle of Hastings"
        },
        {
            question: "Which protocol is used to securely transfer web pages?",
            options: ["HTTP", "HTTPS", "FTP", "SMTP"],
            answer: "HTTPS"
        },
        {
            question: "Which mountain is the highest above sea level?",
            options: ["K2", "Mount Everest", "Kangchenjunga", "Lhotse"],
            answer: "Mount Everest"
        },
        {
            question: "Which tennis tournament is played on clay courts?",
            options: ["Wimbledon", "US Open", "French Open", "Australian Open"],
            answer: "French Open"
        },
        {
            question: "Which organelle is responsible for producing most of a cell's ATP?",
            options: ["Nucleus", "Mitochondrion", "Ribosome", "Golgi apparatus"],
            answer: "Mitochondrion"
        },
        {
            question: "Which artist painted 'The Persistence of Memory'?",
            options: ["Salvador Dalí", "Claude Monet", "Rembrandt", "Michelangelo"],
            answer: "Salvador Dalí"
        },
        {
            question: "Which country was formerly known as Ceylon?",
            options: ["Sri Lanka", "Myanmar", "Thailand", "Cambodia"],
            answer: "Sri Lanka"
        },
        {
            question: "Which type of memory is volatile in a computer?",
            options: ["ROM", "RAM", "SSD", "Hard Disk"],
            answer: "RAM"
        },
        {
            question: "Which Italian dessert is traditionally made with coffee-soaked ladyfingers and mascarpone?",
            options: ["Panna cotta", "Tiramisu", "Gelato", "Cannoli"],
            answer: "Tiramisu"
        }
    ]
};



        categoryLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            event.preventDefault();

            const card = link.closest(".category-card");
            currentCategory = card.querySelector("h3").textContent;

            selectedCategory.textContent = currentCategory;

            setupSection.style.display = "block";

            setupSection.scrollIntoView({
                behavior: "smooth"
            });

        });

    });

    difficultyButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            difficultyButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");
            currentDifficulty = button.dataset.level;

        });

    });

    startQuizBtn.addEventListener("click", function () {


const playerNameInput = document.getElementById("playerName");
const nameError = document.getElementById("nameError");

playerName = playerNameInput.value.trim();

if (playerName === "") {
    nameError.textContent = "Please enter your name!";
    playerNameInput.focus();
    return;
}

nameError.textContent = "";


        if (currentCategory === "") {
            alert("Please select a category first!");
            return;
        }

        if (currentCategory === "Technology") {
    questions = questionBanks[currentDifficulty];
}
else if (currentCategory === "General Knowledge") {
    questions = generalKnowledgeBanks[currentDifficulty];
}
else if (currentCategory === "Movies & Entertainment") {
    questions = moviesEntertainmentBanks[currentDifficulty];
}
else if (currentCategory === "Sports") {
    questions = sportsBanks[currentDifficulty];
}
else if (currentCategory === "Science") {
    questions = scienceBanks[currentDifficulty];
}
else if (currentCategory === "History") {
    questions = historyBanks[currentDifficulty];
}
else if (currentCategory === "Geography") {
    questions = geographyBanks[currentDifficulty];
}
else if (currentCategory === "Gaming") {
    questions = gamingBanks[currentDifficulty];
}
else if (currentCategory === "Food & Cooking") {
    questions = foodCookingBanks[currentDifficulty];
}
else if (currentCategory === "Travel & Places") {
    questions = travelPlacesBanks[currentDifficulty];
}

else if (currentCategory === "Mixed Challenge") {
    questions = mixedChallengeBanks[currentDifficulty];
}

else {
    alert("This category will be available in the next step!");
    return;
}

        currentQuestion = 0;
        score = 0;
        correctCount = 0;
        wrongCount = 0;

        quizCategory.textContent = currentCategory + " | " + currentDifficulty;

        setupSection.style.display = "none";
        resultContainer.style.display = "none";
        quizContainer.style.display = "block";
        quizSection.style.display = "block";

        quizSection.scrollIntoView({
            behavior: "smooth"
        });

        showQuestion();

    });

    function showQuestion() {

        clearInterval(timerInterval);

        answered = false;
        timeLeft = 20;

        const question = questions[currentQuestion];

        questionText.textContent = question.question;
        questionNumber.textContent = "Question " + (currentQuestion + 1) + " of 20";
        scoreDisplay.textContent = "Score: " + score;

        progressFill.style.width =
            ((currentQuestion + 1) / 20 * 100) + "%";

        answerMessage.textContent = "Select your answer";
        answerMessage.style.color = "#aaa5bc";

        timerDisplay.textContent = "20s";
        nextBtn.disabled = true;

        answerOptions.innerHTML = "";

        question.options.forEach(function (option, index) {

            const button = document.createElement("button");

            button.className = "answer-btn";
            button.textContent = option;

            button.addEventListener("click", function () {
                selectAnswer(index);
            });

            answerOptions.appendChild(button);

        });

        startTimer();

    }

    function startTimer() {

        timerInterval = setInterval(function () {

            timeLeft--;

            timerDisplay.textContent = timeLeft + "s";

            if (timeLeft <= 0) {

                clearInterval(timerInterval);

                if (!answered) {
                    timeOut();
                }

            }

        }, 1000);

    }

    function selectAnswer(selectedIndex) {

        if (answered) {
            return;
        }

        answered = true;
        clearInterval(timerInterval);

        const currentQuestionData = questions[currentQuestion];

        const correctAnswer = typeof currentQuestionData.answer === "number"
            ? currentQuestionData.answer
            : currentQuestionData.options.indexOf(currentQuestionData.answer);

        const buttons = answerOptions.querySelectorAll(".answer-btn");

        buttons.forEach(function (button, index) {

            button.disabled = true;

            if (index === correctAnswer) {
                button.classList.add("correct");
            }

        });

        if (selectedIndex === correctAnswer) {

            score += 10;
            correctCount++;

            answerMessage.textContent = "Correct Answer! +10 Points";
            answerMessage.style.color = "#22c55e";

        } else {

            wrongCount++;

            buttons[selectedIndex].classList.add("wrong");

            answerMessage.textContent =
                "Incorrect! Correct answer is highlighted.";

            answerMessage.style.color = "#f87171";

        }

        scoreDisplay.textContent = "Score: " + score;
        nextBtn.disabled = false;

    }

    function timeOut() {

        answered = true;
        wrongCount++;

        const currentQuestionData = questions[currentQuestion];

        const correctAnswer = typeof currentQuestionData.answer === "number"
            ? currentQuestionData.answer
            : currentQuestionData.options.indexOf(currentQuestionData.answer);

        const buttons = answerOptions.querySelectorAll(".answer-btn");

        buttons.forEach(function (button, index) {

            button.disabled = true;

            if (index === correctAnswer) {
                button.classList.add("correct");
            }

        });

        answerMessage.textContent =
            "Time's up! Correct answer is highlighted.";

        answerMessage.style.color = "#f87171";

        nextBtn.disabled = false;

    }

    nextBtn.addEventListener("click", function () {

        if (!answered) {
            return;
        }

        currentQuestion++;

        if (currentQuestion < questions.length) {
            showQuestion();
        } else {
            showResult();
        }

    });

   function showResult() {

    clearInterval(timerInterval);

    quizContainer.style.display = "none";
    resultContainer.style.display = "block";

    const percentage = Math.round(
        (correctCount / questions.length) * 100
    );

    document.getElementById("resultPlayerName").textContent =
        "Player: " + playerName;

    document.getElementById("resultCategory").textContent =
        currentCategory + " Quiz - " + currentDifficulty;

    document.getElementById("finalScore").textContent =
        score + " / 200";

    document.getElementById("correctAnswers").textContent =
        correctCount;

    document.getElementById("wrongAnswers").textContent =
        wrongCount;

    document.getElementById("percentage").textContent =
        percentage + "%";

    const resultTitle = document.getElementById("resultTitle");
    const performanceMessage =
        document.getElementById("performanceMessage");

    if (percentage >= 90) {

        resultTitle.textContent = "Outstanding!";

        performanceMessage.textContent =
            "Excellent performance! You are a Quiz Champion!";

    } else if (percentage >= 70) {

        resultTitle.textContent = "Great Job!";

        performanceMessage.textContent =
            "Amazing work! You have a strong knowledge!";

    } else if (percentage >= 50) {

        resultTitle.textContent = "Good Effort!";

        performanceMessage.textContent =
            "Good attempt! Keep learning and improving!";

    } else {

        resultTitle.textContent = "Keep Practicing!";

        performanceMessage.textContent =
            "Don't give up! Practice more and try again!";

    }

    saveLeaderboardScore(percentage);

    displayLeaderboard();

    resultContainer.scrollIntoView({
        behavior: "smooth"
    });

}
function saveLeaderboardScore(percentage) {

    let leaderboard = JSON.parse(
        localStorage.getItem("quizMasterLeaderboard")
    ) || [];

    const playerResult = {
        name: playerName,
        category: currentCategory,
        difficulty: currentDifficulty,
        score: score,
        percentage: percentage
    };

    leaderboard.push(playerResult);

    leaderboard.sort(function (a, b) {
        return b.score - a.score;
    });

    leaderboard = leaderboard.slice(0, 10);

    localStorage.setItem(
        "quizMasterLeaderboard",
        JSON.stringify(leaderboard)
    );
}


function displayLeaderboard() {

    const leaderboardBody =
        document.getElementById("leaderboardBody");

    if (!leaderboardBody) {
        return;
    }

    let leaderboard = JSON.parse(
        localStorage.getItem("quizMasterLeaderboard")
    ) || [];

    leaderboardBody.innerHTML = "";

    if (leaderboard.length === 0) {

        leaderboardBody.innerHTML = `
            <tr>
                <td colspan="6">No scores yet. Play a quiz!</td>
            </tr>
        `;

        return;
    }

    leaderboard.forEach(function (player, index) {

        const row = document.createElement("tr");

        const values = [
            index + 1,
            player.name,
            player.category,
            player.difficulty,
            player.score + " / 200",
            player.percentage + "%"
        ];

        values.forEach(function (value) {

            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);

        });

        leaderboardBody.appendChild(row);

    });
}

    restartBtn.addEventListener("click", function () {

        clearInterval(timerInterval);

        quizSection.style.display = "none";
        quizContainer.style.display = "block";
        resultContainer.style.display = "none";
        setupSection.style.display = "none";

        document.getElementById("categories").scrollIntoView({
            behavior: "smooth"
        });
        

    });
    
displayLeaderboard();

});