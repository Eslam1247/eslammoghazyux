
interface ProjectImage {
  url: string;
  caption: string;
}

interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  role: string;
  duration: string;
  tools: string[];
  details: {
    problem: string;
    research: string;
    ideation: string;
    prototyping: string;
    testing: string;
    solution: string;
    designProcess?: {
      title: string;
      description: string;
      images: ProjectImage[];
    }[];
  };
  key_insights: string[];
  images: ProjectImage[];
  featured: boolean;
}

const projects: Project[] = [
  {
    id: "Shoes store App",
    title: "Shoes Store App",
    category: "UX/UI Design",
    image: "/public/img/shoes/1.png",
    description:
      "Shoes STORE brings together all the famous coach brands in one application. The user can see the latest versions, know the details, and compare shapes and prices easily — all this with a simple and clean UX experience.",
    role: "UX/UI Designer",
    duration: "3 months",
    tools: ["Figma", "Adobe XD", "Sketch", "Principle"],
    details: {
      problem: `People who love coaches get lost among different websites and applications 
      to see what's new from Nike, Adidas, or any other brand. 
      There is no unified and easy experience that allows the user to browse and compare quickly...`,
      research: `During the user research phase for FITTAR, I conducted interviews with fashion enthusiasts and collected survey data to understand how people shop for clothes online. Most participants expressed hesitation about buying apparel digitally because they couldn’t visualize how the items would look on their bodies. Many users also struggled with inconsistent sizing and colors, leading to frequent returns and frustration. The research revealed a growing interest in augmented reality as a way to “try before buying,” especially among users already familiar with AR filters on social media. These insights confirmed that Shoes Store needed to focus on creating a simple, fast, and realistic virtual try-on experience to increase confidence and reduce uncertainty in online fashion shopping....`,
      ideation:
        "Developed comprehensive wireframes for key user flows, including browsing, product viewing, and checkout. Conducted initial usability testing with 8 participants to refine navigation and layout based on feedback.",
      prototyping:
        "Created a high-fidelity interactive prototype in Figma, demonstrating the new intuitive navigation system and redesigned product comparison features. Focused on smooth transitions and a responsive design for various devices.",
      testing:
        "Conducted A/B tests on two versions of the product page, analyzing user engagement and conversion rates. Collected qualitative feedback from 15 users through moderated usability sessions, leading to further refinements in the filtering and sorting options.",
      solution:
        "The final solution features a simplified navigation system, redesigned key flows, and implemented accessibility features. This resulted in a 40% improvement in task completion rates and a more enjoyable user experience for shoe enthusiasts, bringing all brands into one accessible platform.",
      designProcess: [
        {
          title: "Research Stage",
          description:
            "During the user research phase for Shoes Store, I conducted interviews with fashion enthusiasts and collected survey data to understand how people shop for clothes online. Most participants expressed hesitation about buying apparel digitally because they couldn’t visualize how the items would look on their bodies. Many users also struggled with inconsistent sizing and colors, leading to frequent returns and frustration. The research revealed a growing interest in augmented reality as a way to “try before buying,” especially among users already familiar with AR filters on social media. These insights confirmed that FITTAR needed to focus on creating a simple, fast, and realistic virtual try-on experience to increase confidence and reduce uncertainty in online fashion shopping.",
          images: [
            { url: "/public/img/shoes/3.png", caption: "User Researh" },
            { url: "/public/img/shoes/4.png", caption: "Result in numbers" },
            { url: "/public/img/shoes/5.png", caption: "Insights" },
          ],
        },
        {
          title: "Testing Stage",
          description:
            "In the final Stage of the project, I focused on understanding how users interact with CHOOSE STORE through a complete User Journey Map and real usability testing. The journey revealed how users discover sneakers, explore brands, and make purchase decisions, helping me identify moments of confusion and excitement. During the testing sessions, participants navigated the prototype, performed key actions, and shared direct feedback. This process highlighted essential improvements such as adding a wishlist feature and refining button feedback. By combining journey mapping and testing, I was able to transform the concept into a smoother, more human-centered experience that aligns with real user behavior..",
          images: [
            { url: "/public/img/shoes/6.png", caption: "User journey" },
            { url: "/public/img/shoes/10.png", caption: "Testing & Iteration" },
          ],
        },
        {
          title: "Wireframes",
          description:
            "Moving into wireframes, we translated our ideas into low-fidelity visual representations. We designed grayscale layouts for key screens, including the homepage, product listing, product detail, and checkout flows. The emphasis was on functionality, content prioritization, and overall layout, ensuring a solid foundation before applying any visual styling. These wireframes were instrumental in early-stage feedback and iteration.",
          images: [
            { url: "/public/img/shoes/5.png", caption: "Homepage Wireframe" },
            { url: "/public/img/shoes/6.png", caption: "Product Detail Wireframe" },
            { url: "/public/img/shoes/7.png", caption: "Checkout Flow Wireframe" },
            { url: "/public/img/shoes/2.png", caption: "Search & Filter Wireframe" },
          ],
        },
        {
          title: "UI Design",
          description:
            "The UI design of Shoes Store focuses on creating a clean and modern look that highlights the sneakers themselves. The main background uses a soft off-white tone for a fresh and minimal feel, while key actions like buttons and CTAs are designed in bold black to create strong visual contrast. The typography is simple and readable, reflecting a premium yet approachable tone that matches top sneaker brands. Each screen was carefully structured to maintain balance between visuals and white space, ensuring that the content feels light, elegant, and easy to navigate. The result is a visually consistent interface that feels both stylish and functional — just like the sneakers it showcases..",
          images: [
            { url: "/public/img/shoes/10.png", caption: "Style Guide & Component Library" },
            { url: "/public/img/shoes/12.png", caption: "High-Fidelity Product Listing" },
            { url: "/public/img/shoes/13.png", caption: "Detailed Product Page UI" },
            { url: "/public/img/shoes/14.png", caption: "Detailed Product Page UI" },
          ],
        },
        {
          title: "Final Prototype",
          description:
            "The culmination of our design process is the interactive final prototype. This high-fidelity prototype demonstrates the complete user journey through the Shoes Store App, from browsing to checkout. It incorporates all refined UI elements, smooth transitions, and interactive components. This prototype was used for final usability testing and stakeholder presentations, effectively showcasing the intuitive and immersive shopping experience.",
          images: [
            { url: "/public/img/shoes/6.png", caption: "Interactive Prototype Overview" },
            { url: "/public/img/shoes/7.png", caption: "Checkout Process in Prototype" },
          ],
        },
      ],
    },
    key_insights: [
      "Users prefer a single, intuitive navigation system over multiple options for browsing different brands.",
      "Clear visual hierarchy and consistent spacing greatly improve readability and ease of comparing products.",
      "Accessibility features like alt text for images and ARIA labels for interactive elements are highly valued, enhancing inclusivity.",
    ],
    images: [
      {
        url: "/public/img/shoes/2.png",
        caption: "Original interface showing cluttered dashboard and complex navigation",
      },
      {
        url: "/public/img/shoes/3.png",
        caption: "Redesigned home screen with simplified navigation and clear visual hierarchy",
      },
      {
        url: "/public/img/shoes/3.png",
        caption: "Redesigned home screen with simplified navigation and clear visual hierarchy",
      },
      {
        url: "https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        caption: "New transaction flow demonstrating improved user journey and accessibility features",
      },
      {
        url: "https://images.unsplash.com/photo-1616628188859-7a11abb6fcc9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        caption: "Product detail page with enhanced information and clear call-to-action",
      },
      {
        url: "https://images.unsplash.com/photo-1607703703520-bb638e84caf2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        caption: "User profile and settings, showcasing personalized recommendations",
      },
    ],
    featured: true,
  },
  {
    id: "Fashion E-Commerce App",
    title: "Fashion E-Commerce App",
    category: "UX Design",
    image: "/public/img/fa/1.png",
    description: "A clothing selling application that uses augmented reality (AR) technologies to enable the user to \"try\" the pieces he wants to buy on himself directly with the camera. The idea is that before people buy a T-shirt or jacket, they open the camera and actually see the T-shirt on them through the applicatio",
    role: "UX Designer",
    duration: "6 months",
    tools: ["Figma", "Miro", "Notion", "Maze","Google Meet"],
    details: {
      problem: "When shopping for clothes online, users often struggle to imagine how the product will actually look or fit on them. This uncertainty leads to hesitation, lower purchase confidence, and high return rates. Many users end up abandoning their carts because they can’t “see” themselves wearing the product. Traditional online stores only show flat photos — they lack the interactive experience that helps users feel connected to what they’re buying",
      research: `for really understand users' needs, I started with a simple field research phase:\nI interviewed 5 coach enthusiasts (ages 18–30) and distributed a small questionnaire to 10 additional online users. The goal I knew:\nHow do people look for new coaches?\nWhat is the most important thing for them in the online shopping experience?\nWhat are the biggest problems they face when they see products from different brands?...`,
      ideation: "Developed comprehensive wireframes for key user flows, including browsing, product viewing, and checkout. Conducted initial usability testing with 8 participants to refine navigation and layout based on feedback.",
      prototyping: "Created a high-fidelity interactive prototype in Figma, demonstrating the new intuitive navigation system and redesigned product comparison features. Focused on smooth transitions and a responsive design for various devices.",
      testing: "Conducted A/B tests on two versions of the product page, analyzing user engagement and conversion rates. Collected qualitative feedback from 15 users through moderated usability sessions, which led to further refinements in filtering and sorting options.",
      solution: "This project solves the problem by integrating Augmented Reality (AR) technology into the online shopping experience. Users can open their phone camera, choose an item (like a T-shirt or jacket), and instantly see how it looks on them in real time. This immersive AR try-on feature helps users visualize fit and style before purchasing—increasing confidence, reducing returns, and making online fashion shopping more engaging and personalized.",
      designProcess: [
        {
          title: "Research Stage",
          description: "To understand user behavior and pain points in online fashion shopping, I conducted interviews with eight participants who frequently purchase clothes online. The findings revealed that 87% of users hesitate to buy because they can’t visualize how the clothes will look on their bodies, while 75% often return products due to sizing or appearance issues. Interestingly, 92% said they would love to try an augmented reality “try-on” feature if it were available. Users emphasized three main needs: accurate sizing, a fast and intuitive interface, and realistic visual previews of how products fit on the body..",
          images: [
            { url: "/public/img/fa/Desktop - 4.png", caption: "Overview and Goal About App" },
            { url: "/public/img/fa/Desktop - 5.png", caption: "Maian Research about App" },
            { url: "/public/img/fa/Desktop - 6.png", caption: "User Need" }
          ]
        },
        {
          title: "Testing Stage",
          description: "After creating the first prototype of Weary, usability testing was conducted with 10 users aged 18–30 who shop for fashion online. Each session lasted 20 minutes and included tasks like browsing, using the AR try-on, saving items, and completing a mock purchase. 90% of users found the AR feature clear and easy, while 70% said they felt excited to try more products. Some struggled slightly with camera angles and lighting, suggesting improvements for realism. Based on the feedback, I added a 360° rotation view, optimized loading speed, and adjusted control button sizes. These changes made the experience smoother, faster, and more immersive..",
          images: [
            { url: "/public/img/fa/Desktop - 8.png", caption: "Testing Phase" },
            { url: "/public/img/fa/Desktop - 7.png", caption: "final result" },
            { url: "/public/img/fa/Desktop - 9.png", caption: "Quantitative Results" },
            { url: "/public/img/fa/Desktop - 10.png", caption: "Qualitative Insights" },
            { url: "/public/img/fa/Desktop - 11.png", caption: "Improvements after testing Based on Feedback" }
          ]
        },
        {
          title: "Features Stage",
          description: `This feature lets you try before you buy!With AR technology, you can visualize how the product looks on you in real time — making your shopping experience smarter, easier, and way more fun. Try it, love it, own it`,
          images: [
            { url: "/public/img/fa/Desktop - 13.png", caption: "Interactive Prototype Overview" }
          
          ]
        },
        {
          title: "Design Stage",
          description: "The UI design of Waery focuses on creating a stylish yet simple shopping experience for fashion lovers. The interface uses elegant maroon and soft pink tones to reflect a modern and premium feel. Each screen was designed to ensure clarity and comfort during navigation. From onboarding to the home screen, users can move smoothly through every step of their journey. The result is a clean, cohesive design that balances aesthetics with functionality perfectly..",
          images: [
            { url: "/public/img/fa/Desktop - 14.png", caption: "Splash And Onboarding Screen" },
            { url: "/public/img/fa/Desktop - 15.png", caption: "Sign in and Sign up Screen" },
            { url: "/public/img/fa/Desktop - 16.png", caption: "Forgot Password Screen" },
            { url: "/public/img/fa/Desktop - 17.png", caption: "Choose Category Screen" },
            { url: "/public/img/fa/Desktop - 18.png", caption: "Home Screen" },
  
  
          ]
        }
      ]
    },
    key_insights: [
      "Users prefer a single, intuitive navigation system over multiple options for browsing different brands.",
      "Clear visual hierarchy and consistent spacing greatly improve readability and ease of comparing products.",
      "Accessibility features like alt text for images and ARIA labels for interactive elements are highly valued, enhancing inclusivity."
    ],
    images: [
      {
        url: "/public/img/shoes/2.png",
        caption: "Original interface showing cluttered dashboard and complex navigation"
      },
      {
        url: "/public/img/shoes/3.png",
        caption: "Redesigned home screen with simplified navigation and clear visual hierarchy"
      },
      {
        url: "/public/img/shoes/3.png",
        caption: "Redesigned home screen with simplified navigation and clear visual hierarchy"
      },
      {
        url: "https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        caption: "New transaction flow demonstrating improved user journey and accessibility features"
      },
      {
        url: "https://images.unsplash.com/photo-1616628188859-7a11abb6fcc9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        caption: "Product detail page with enhanced information and clear call-to-action"
      },
      {
        url: "https://images.unsplash.com/photo-1607703703520-bb638e84caf2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        caption: "User profile and settings, showcasing personalized recommendations"
      }
    ],
    featured: true
  },
  {
    id: "Delivery App",
    title: "Delivery App Design",
    category: "UX/UI Design",
    image: "/public/img/de/Cover.png",
    description: "I received from stakeholder he wanted to make an application about Delivery-App and be specialized in delivering food and products as well there will be local in at the level of a country only .",
    role: "UX/UI Designer",
    duration: "3 months",
    tools: ["Sketch", "InVision", "Zeplin", "Miro", "Figma" ,"Notion"],
    details: {
      problem: "One of the problems that existed was the lack of full coverage of all the areas and also there was no evaluation of the customer for food there is no time to order food on different days.",
      research: "Shadowed patients during hospital visits and interviewed 15 healthcare staff to understand current workflows and pain points. Analyzed existing portal usage data to identify common user errors and areas of low engagement.",
      ideation: "Created user personas and journey maps to visualize patient interactions with the portal. Developed information architecture and wireframes for key features like appointment scheduling, medical record access, and secure messaging. Conducted iterative testing with sketches and low-fidelity prototypes.",
      prototyping: "Designed an intuitive, high-fidelity interactive prototype in InVision, focusing on simplifying complex tasks. This included a redesigned appointment scheduling interface with calendar integration and a clear, organized view of medical records and test results.",
      testing: "Conducted usability sessions with 10 patients and 5 healthcare providers, gathering feedback on ease of use, clarity, and overall satisfaction. Identified critical usability issues and iterated on the design based on their input, leading to a 25% increase in task completion success.",
      solution: "But the solution was to have full coverage for all areas and make an evaluation of the food and comment as well and make a date and time for the order to eat any day the customer wants"
    ,
    designProcess: [
      {
        title: "Research Stage",
        description: "During the research stage, I focused on understanding users’ behaviors and pain points when ordering food online.I conducted user interviews and analyzed competitors to identify common frustrations and unmet needs.Card sorting helped structure the app’s content based on users’ mental models.Empathy maps and personas were created to represent real user motivations and challenges.This stage provided the foundation for designing a more user-centered and efficient experience.",
        images: [
          { url: "/public/img/de/Proplems and Solution.png", caption: "Overview and Tools" },
          { url: "/public/img/de/Pro.png", caption: "Problem about App" },
          { url: "/public/img/de/solution.png", caption: "Solution about App" },
          { url: "/public/img/de/Frame 34283.png", caption: "Compititors Analysis" }
        ]
      },
      {
        title: "Define Stage",
        description: "he empathy map and persona helped define the target user for What’s The Food.They highlight the user’s struggles with payment, delivery delays, and light mode discomfort.The persona, Mohamed Ahmed, represents a busy professional seeking convenience and reliability.These insights guided design decisions focused on trust, usability, and accessibility.Together, they form the foundation for understanding user needs and pain points..",
        images: [
          { url: "/public/img/de/persona.png", caption: "This is my Persona" },
          { url: "/public/img/de/Empathy map.png", caption: "Empathy Map" }
        ]
      },
      {
        title: "Ideate Stage",
        description: `IA & User Flow Description
The Information Architecture defines the main structure of What’s The Food app, organizing content into clear categories for easy navigation.
Card sorting helped identify logical groupings based on users’ mental models.
The User Flow visualizes how users move through the app — from browsing to ordering.
Each step ensures a seamless and intuitive interaction aligned with user goals.
Together, these processes create a strong foundation for the overall UX design..`,
        images: [
          { url: "/public/img/de/User flow.png", caption: " User Flow" },
          { url: "/public/img/de/ia.png", caption: "information architecture" },
          { url: "/public/img/de/CardnSorting.png", caption: "Card Sorting" }
        ]
      },
      {
        title: "Wireframe Stage",
        description: `Wireframe Description
The wireframes outline the main user journey of What’s The Food app.
They start with onboarding and login screens for a smooth entry experience.
Next, users can explore food categories and detailed dish pages effortlessly.
The final flow focuses on checkout and viewing past orders.
Overall, the design aims for clarity, simplicity, and an intuitive user experience  `,
        images: [
          { url: "/public/img/de/1.png", caption: "Slide 1" },
          { url: "/public/img/de/2.png", caption: "Slide 2" },
          { url: "/public/img/de/3.png", caption: "Slide 3" }

        ]
      },
      {
        title: "Design Stage",
        description: `In the design stage, I translated research insights into practical solutions through wireframes and prototypes.The Information Architecture and User Flow were structured to ensure smooth navigation and clarity.Low-fidelity wireframes helped visualize the core interactions and test usability early.Design decisions focused on accessibility, simplicity, and consistency across screens.This phase aimed to create an intuitive and enjoyable experience that meets user needs` ,
        images: [
          { url: "/public/img/de/4.png", caption: "Slide 1" },
          { url: "/public/img/de/5.png", caption: "Slide 2" },
          { url: "/public/img/de/6.png", caption: "Slide 3" }

        ]
      }
    ]
  },
    key_insights: [
      "Simplifying the patient portal's navigation and information architecture significantly improved user satisfaction and reduced cognitive load.",
      "Clear communication channels and easy access to personal medical records are crucial for building patient trust and empowering them in their healthcare decisions.",
      "Intuitive appointment scheduling with visible calendar integration is key for patients to manage their health proactively and reduce missed appointments."
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        caption: "Dashboard overview showing appointment management and health records"
      },
      {
        url: "https://images.unsplash.com/photo-1585435557343-3b092031a831?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        caption: "Simplified appointment scheduling interface with calendar integration"
      },
      {
        url: "https://images.unsplash.com/photo-1579684453423-f84349ef60b0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        caption: "Secure messaging system for patient-provider communication"
      },
      {
        url: "https://images.unsplash.com/photo-1505751172876-fa1923c5856d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        caption: "Medical records view with clear categorization and search"
      },
      {
        url: "https://images.unsplash.com/photo-1576765971477-94d930f71f65?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        caption: "Prescription management and refill requests"
      }
    ],
    featured: true
  },
  {
    id: "fitness-mobile-app",
    title: "Fitness Mobile App",
    category: "UX/UI Design",
    image: "https://images.unsplash.com/photo-1512941675424-1c17dabfdddc?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    description: "A fitness application designed to help users track workouts, nutrition, and achieve their health goals.",
    role: "UX/UI Designer",
    duration: "2 months",
    tools: ["Figma", "Protopie", "Adobe Illustrator"],
    details: {
      problem: "Existing fitness apps were often too complex for beginners or too basic for experienced users, leading to high abandonment rates and difficulty in sustained engagement.",
      research: "Surveyed 50 fitness enthusiasts and beginners to understand their motivations, challenges, and preferred features in a fitness app. Analyzed competitor apps to identify market gaps and best practices in user engagement and personalization.",
      ideation: "Created user flows and detailed wireframes for core functionalities like workout tracking, meal planning, and progress monitoring. Developed interactive prototypes in Figma, allowing for early feedback on navigation and key interactions.",
      prototyping: "Designed a high-fidelity interactive prototype in Protopie, demonstrating an adaptive app that adjusts complexity based on user experience level. This included personalized workout routines, nutrition recommendations, and a visually engaging progress tracking dashboard.",
      testing: "Conducted a remote unmoderated usability study with 25 participants, including both beginners and advanced users. The feedback informed crucial improvements to the onboarding flow, exercise demonstration clarity, and the intuitive presentation of progress metrics.",
      solution: "The final app provides an adaptive and personalized fitness experience, adjusting to individual user levels and goals. This approach resulted in significantly higher user engagement and retention rates, effectively catering to both beginners and experienced fitness enthusiasts."
    },
    key_insights: [
      "Personalized recommendations for workouts and nutrition significantly increase user engagement and adherence to fitness goals.",
      "Adaptive complexity, where the app adjusts to the user's experience level, is crucial for a wide user base, preventing beginners from feeling overwhelmed and advanced users from feeling unchallenged.",
      "Visual feedback and intuitive progress tracking are essential motivators, helping users see their achievements and stay committed to their fitness journey."
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1512941675424-1c17dabfdddc?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        caption: "Adaptive workout tracking interface adjusting to user experience level"
      },
      {
        url: "https://images.unsplash.com/photo-1576678927484-cc907957088c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        caption: "Personalized nutrition recommendations based on fitness goals"
      },
      {
        url: "https://images.unsplash.com/photo-1544216717-3bbf52512659?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        caption: "Progress tracking dashboard with visual analytics and achievements"
      },
      {
        url: "https://images.unsplash.com/photo-1534361541-b042971d8e12?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        caption: "Workout library with detailed exercise guides and video demonstrations"
      },
      {
        url: "https://images.unsplash.com/photo-1571019624510-1840c5780d6f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        caption: "Community and social features for sharing progress and challenges"
      }
    ],
    featured: false
  },
  {
    id: "smart-home-dashboard",
    title: "Smart Home Dashboard",
    category: "UI Design",
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    description: "A clean and intuitive dashboard for controlling smart home devices and monitoring home metrics.",
    role: "UI Designer",
    duration: "3 months",
    tools: ["Adobe XD", "Framer", "Illustrator"],
    details: {
      problem: "Smart home interfaces were often technical and unintuitive for average homeowners, leading to complexity and frustration in managing their smart devices.",
      research: "Interviewed 10 homeowners with smart home systems to understand their daily routines, common device interactions, and pain points with existing interfaces. Observed usage patterns in different smart home environments to identify opportunities for simplification.",
      ideation: "Created detailed wireframes and mood boards, exploring various visual design concepts for a minimalist yet highly functional dashboard. Developed an interactive prototype in Adobe XD, allowing for early feedback on layout and iconographic clarity.",
      prototyping: "Designed a visually simple but powerful dashboard in Framer that allows users to control all smart home functions from a single, intuitive interface. Focused on drag-and-drop customization for device arrangement and clear, at-a-glance status indicators.",
      testing: "Conducted remote moderated usability testing with 12 smart home users, focusing on task completion for device control and automation scheduling. The feedback revealed key areas for improvement in device grouping and the clarity of status indicators.",
      solution: "The final smart home dashboard provides a visually simple and powerful interface for controlling all smart home devices from a single screen. This design significantly improved ease of use, reduced cognitive load, and enhanced overall user satisfaction in managing their connected homes."
    },
    key_insights: [
      "Users prefer a single, intuitive interface for managing all smart home devices, rather than switching between multiple apps.",
      "Visual simplicity and a clear hierarchy of information are key for ease of use, especially for non-technical homeowners.",
      "Real-time monitoring of home metrics (e.g., temperature, energy usage) and easy automation scheduling are highly valued features that enhance user control and convenience."
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1558002038-1055907df827?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        caption: "Unified dashboard controlling all smart home devices"
      },
      {
        url: "https://images.unsplash.com/photo-1507646227500-4d389b0012be?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        caption: "Energy monitoring and automation scheduling interface"
      },
      {
        url: "https://images.unsplash.com/photo-1558655146-d09347e92766?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        caption: "Security and camera monitoring with real-time alerts"
      },
      {
        url: "https://images.unsplash.com/photo-1587372271816-ec8c7d81a8b1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        caption: "Customizable device widgets for personalized control"
      },
      {
        url: "https://images.unsplash.com/photo-1549488344-9336d3f3f9e4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        caption: "Scene creation and management for automated routines"
      }
    ],
    featured: false
  },
  {
    id: "travel-booking-platform",
    title: "Travel Booking Platform",
    category: "Web Design",
    image: "https://images.unsplash.com/photo-1527631746610-bca00a040d60?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    description: "A travel booking platform designed to simplify the process of planning and booking trips.",
    role: "UI/UX Designer",
    duration: "4 months",
    tools: ["Figma", "Adobe Photoshop", "After Effects"],
    details: {
      problem: "Travel booking platforms were overly complex and often required users to visit multiple sites to complete a trip booking, leading to fragmentation and user frustration.",
      research: "Conducted competitive analysis of major travel platforms, identifying common pain points in booking flows and information overload. Performed user interviews with 15 frequent travelers to understand their planning habits and frustrations.",
      ideation: "Developed information architecture and detailed wireframes for a unified booking experience. Focused on creating intuitive search filters and a clear step-by-step booking process. Conducted iterative usability testing with low-fidelity prototypes.",
      prototyping: "Created a comprehensive, high-fidelity interactive prototype in Figma that seamlessly integrates flight, accommodation, and activity bookings. Designed a user-friendly trip planning dashboard with itinerary builders and personalized recommendations.",
      testing: "Performed A/B tests on different booking flow variations, analyzing conversion rates and time to complete a booking. Gathered qualitative feedback from 20 users through moderated usability sessions, leading to further refinements in search functionality and itinerary management.",
      solution: "The new platform simplifies the entire travel booking process, allowing users to book flights, accommodations, and activities in a single seamless experience. This resulted in a 10% increase in conversion rates and significantly improved user satisfaction due to reduced complexity and a more intuitive planning experience."
    },
    key_insights: [
      "A single-page booking experience with clear progress indicators significantly reduces friction and improves conversion rates.",
      "Intuitive filtering and search capabilities, along with personalized recommendations, greatly improve user efficiency in finding desired travel options.",
      "Seamless integration of flight, hotel, and activity booking within one platform is essential for a truly comprehensive and user-friendly travel planning experience."
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1527631746610-bca00a040d60?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        caption: "Comprehensive search interface combining flights, hotels, and activities"
      },
      {
        url: "https://images.unsplash.com/photo-1504150558240-0b4fd8946624?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        caption: "Trip planning dashboard with itinerary builder and recommendations"
      },
      {
        url: "https://images.unsplash.com/photo-1488085061387-422e29b40080?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        caption: "Booking confirmation with integrated travel documents and guides"
      },
      {
        url: "https://images.unsplash.com/photo-1501785888041-af3ba6f6b599?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        caption: "Destination discovery with curated guides and local attractions"
      },
      {
        url: "https://images.unsplash.com/photo-1503220317808-f40280f08969?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        caption: "User profile and saved trips for easy access to past and future travels"
      }
    ],
    featured: false
  }
];

export default projects;
