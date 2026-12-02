export const enHomeContent = {
  hero: {
    ariaLabel: "Introduction slides",
    slideLabel: (index: number) => `Go to slide ${index + 1}`,
    title: "WELCOME TO",
    subtitle: "YILDIZ HOTEL",
  },
  about: {
    heading: "Comfort and Elegance",
    paragraphs: [
      "Located in Ürgüp, the heart of Cappadocia, Yıldız Hotel has been welcoming guests for more than 35 years and aims to keep guest satisfaction at the highest level.",
      "We offer our guests comfortable, safe and hygienic rooms, affordable prices and a great location.",
    ],
    stats: [
      { value: "10+", label: "Comfortable Rooms" },
      { value: "35+", label: "Years of Experience" },
      { value: "100%", label: "Guest Satisfaction" },
      { value: "24/7", label: "Service" },
    ],
    aboutLink: "ABOUT US",
    roomsLink: "OUR ROOMS",
  },
  rooms: {
    heading: "Discover Our Rooms",
    description: "Explore our rooms in detail and experience our services.",
    count: (count: number) => `Our Rooms (${count} rooms)`,
    listingPage: {
      heroTitle: "ROOMS",
      heroSubtitle: "- DISCOVER COMFORT AND ELEGANCE -",
      home: "HOME",
      whyBookHeading: "Why Book on Our Website?",
      whyBookDescription:
        "We offer special benefits to guests who book directly. Enjoy these privileges too.",
      perks: [
        {
          title: "Best Price Guarantee",
          description: "Up to 30% off on direct bookings.",
        },
        {
          title: "Cancellation Priority",
          description:
            "100% refund guarantee when cancelling a reservation. (No cancellation fee)",
        },
        {
          title: "Free Parking",
          description:
            "A secure and spacious parking area for our guests, monitored by security cameras 24/7.",
        },
        {
          title: "Breakfast Included",
          description: "Start your day with a generous breakfast.",
        },
      ],
      checkIn: "CHECK-IN",
      checkOut: "CHECK-OUT",
      adults: "ADULTS",
      children: "CHILDREN",
      decreaseAdults: "Decrease adults",
      increaseAdults: "Increase adults",
      decreaseChildren: "Decrease children",
      increaseChildren: "Increase children",
      reservation: "BOOK NOW",
      discoverRoom: "DISCOVER THIS ROOM",
      previousImage: "Previous image",
      nextImage: "Next image",
    },
    detailPage: {
      notFound: "Room not found.",
      heroSubtitle: "- EXPLORE THE ROOM DETAILS -",
      home: "HOME",
      roomList: "ROOMS",
      priceLabel: "Double Room Price",
      featuresHeading: "Features:",
      area: "Area:",
      bedType: "Bed Type: King Size",
      hotelInformation:
        "Our hotel has a parking area monitored by security cameras 24/7. Our hotel is open 24 hours a day, and our reception team can help with any questions. Our rates include open buffet breakfast and VAT.",
      checkInTime: "Check-in time: 14:00",
      checkOutTime: "Check-out time: 11:30",
      petsNotAllowed: "Pets are not allowed",
      noSmoking: "Smoking is not permitted in the rooms",
      cancellationHeading: "CANCELLATION POLICY",
      cancellationText:
        "No refund will be issued for cancellations made within one week of the reservation date.",
      availabilityHeading: "Check Availability",
      availabilityDescription:
        "Select your dates and room type to check availability, or contact us by phone using the number below.",
      contactForInformation: "Information and Reservations",
      roomType: "Room Type",
      adults: "Adults",
      children: "Children",
      decreaseAdults: "Decrease adults",
      increaseAdults: "Increase adults",
      decreaseChildren: "Decrease children",
      increaseChildren: "Increase children",
      openCheckInCalendar: "Open check-in calendar",
      openCheckOutCalendar: "Open check-out calendar",
      reservation: "BOOK NOW",
      similarRooms: "Similar Rooms",
      nightlyPrice: "Nightly rate",
      moreInformation: "MORE INFORMATION",
      close: "Close",
      previousImage: "Previous image",
      nextImage: "Next image",
      imageAlt: (name: string, index: number) => `${name} - Image ${index + 1}`,
      thumbnailAlt: (name: string, index: number) =>
        `${name} thumbnail ${index + 1}`,
      similarRoomHeading: (name: string) => `${name} is waiting for you!`,
    },
    roomNumber: "Room No.",
    area: "Area",
    capacity: "Capacity",
    bed: "Bed:",
    kingBed: "King-size bed",
    guestCapacity: "Guests:",
    guestUnit: "guests",
    features: "Features:",
    services: "Services:",
    servicesDescription: "Open Buffet Breakfast, Free Parking, Free Wi-Fi",
    details: "ROOM DETAILS",
    allRooms: "VIEW ALL ROOMS",
    imageAlt: (name: string, index: number) => `${name} - Image ${index + 1}`,
    detailsByRoom: {
      "room-105": {
        name: "King Suite with Private Pool",
        description:
          "Relax in the pool in your room and enjoy a pleasant stay with the extra comfort and tranquillity waiting for you. Create unforgettable memories in this room, furnished with both traditional and contemporary details. The room includes an iron and ironing board, smart TV, seating area, dehumidifier, minibar, and complimentary coffee and tea.",
        features: [
          "Large Bed",
          "Wi-Fi",
          "Smart TV",
          "Bathroom",
          "Pool",
          "Minibar",
          "Room Service",
          "Air Conditioning",
          "Seating Area",
        ],
      },
      "room-301": {
        name: "King Suite with Private Terrace and Jacuzzi",
        description:
          "A peaceful and romantic experience awaits you with a private terrace and jacuzzi. Relax on the terrace overlooking Ürgüp Kayakapı or unwind in your jacuzzi as you take in Cappadocia's unique atmosphere. The room includes an iron and ironing board, smart TV, seating area, minibar, and complimentary coffee and tea.",
        features: [
          "Large Bed",
          "Wi-Fi",
          "Smart TV",
          "Bathroom",
          "Jacuzzi",
          "Balcony",
          "Minibar",
          "Room Service",
          "Air Conditioning",
          "Seating Area",
        ],
      },
      "room-103": {
        name: "Suite with Jacuzzi and Balcony",
        description:
          "Enjoy breakfast on the private balcony of this garden-view room. The room features a seating area and jacuzzi. The bathroom is spacious and ventilated, and the room has special lighting. It also includes a smart TV, seating area, minibar, air conditioning, iron and ironing board, and complimentary coffee and tea.",
        features: [
          "Large Bed",
          "Wi-Fi",
          "Smart TV",
          "Bathroom",
          "Jacuzzi",
          "Balcony",
          "Minibar",
          "Room Service",
          "Air Conditioning",
          "Seating Area",
        ],
      },
      "room-202": {
        name: "Deluxe Room 202",
        description:
          "Unwind in the jacuzzi in your room. The bathroom is located separately within the room. The room includes a smart TV, minibar, iron and ironing board, and complimentary coffee and tea.",
        features: [
          "Large Bed",
          "Wi-Fi",
          "TV",
          "Bathroom",
          "Jacuzzi",
          "Minibar",
          "Room Service",
        ],
      },
      "room-203": {
        name: "Deluxe Room 203",
        description:
          "The room features a spacious double bed and can accommodate an extra bed. The bathroom includes a jacuzzi. The room also includes a TV, iron and ironing board, and complimentary coffee and tea.",
        features: [
          "Large Bed",
          "Wi-Fi",
          "TV",
          "Bathroom",
          "In-room Jacuzzi",
          "Minibar",
          "Room Service",
        ],
      },
      "room-104": {
        name: "Deluxe Room",
        description:
          "With the coolness and elegance of natural stone, this room welcomes you to wake up to the sound of birds. It includes a smart TV, minibar, seating area, iron and ironing board, and complimentary coffee and tea.",
        features: [
          "Large Bed",
          "Wi-Fi",
          "Smart TV",
          "Bathroom",
          "Minibar",
          "Room Service",
          "Seating Area",
        ],
      },
      "room-106": {
        name: "Twin Stone Room",
        description:
          "With the coolness and elegance of natural stone, this room welcomes you to wake up to the sound of birds. It includes a smart TV, minibar, seating area, iron and ironing board, and complimentary coffee and tea.",
        features: [
          "Two Single Beds",
          "Wi-Fi",
          "Smart TV",
          "Bathroom",
          "Minibar",
          "Room Service",
          "Seating Area",
        ],
      },
    } as const,
  },
  facilities: {
    heading: "Hotel Facilities",
    items: [
      {
        title: "Private Parking",
        description:
          "A secure and spacious parking area for our guests. The parking area is monitored by security cameras 24/7.",
      },
      {
        title: "High-Speed Wi-Fi",
        description:
          "Free high-speed fibre internet throughout the hotel. Stay connected without interruption.",
      },
      {
        title: "Open Buffet Breakfast",
        description:
          "Open buffet breakfast is served for our guests from 08:30 to 10:30.",
      },
      {
        title: "Cappadocia Regional Map",
        description:
          "Explore the Cappadocia region with our regional map. View the map and discover Cappadocia.",
      },
    ],
  },
  testimonials: [
    {
      highlight: "A beautiful and spacious place",
      text: "Many thanks to Mr. Fatih. His care and attention made us very happy. The hotel is centrally located in Ürgüp, very close to restaurants, shops and the bus terminal. It is also a wonderful place for a honeymoon. I would definitely recommend it to everyone.",
    },
    {
      highlight: "A great location",
      text: "I stayed for one night, but I wish I could have stayed longer. It is centrally located in Ürgüp, close to everything. It is a small, peaceful family-run hotel. The rooms were warm, clean and pleasant, but the best part was the tiny cat waiting for us in the breakfast room. 🐈",
    },
    {
      highlight: "Clean and welcoming",
      text: "We stayed as two families and left very satisfied. The rooms were wonderfully clean and breakfast was good. The hotel is centrally located and easy to find. You can definitely recommend it with confidence.",
    },
    {
      highlight: "Such a lovely family-run hotel",
      text: "The hotel's central location in Ürgüp, quiet and clean rooms, generous breakfast, attractive appearance, walking distance to the bus terminal, town centre and many lovely places, and above all its friendly and attentive staff are all reasons to choose this lovely hotel as a family. My wife and I first visited for our honeymoon and have returned since. We will be back again. We recommend it to you, too. Thank you again for everything. 🙏 😊",
    },
    {
      highlight: "Very helpful people",
      text: "We stayed for two nights with my wife and daughter and left very satisfied. The rooms, location, overall cleanliness and service were all very good. Breakfast was generous and delicious. I would definitely stay here again. It is easy to get around and very close to Ürgüp town centre. You can reach different places to visit in 5 to 15 minutes by car. Special thanks to Mr. Bahadır and Mr. Berkay for their care and attention. We hope to see you again. Best wishes. 😊",
    },
  ],
  tours: {
    heading: "Tours and Activities",
    eyebrow: "Discover",
    description:
      "Discover the unique beauty of Cappadocia. Unforgettable tours and adventures await you.",
    allTours: "VIEW ALL TOURS",
    listingPage: {
      heroTitle: "TOURS AND ACTIVITIES",
      heroSubtitle: "- UNFORGETTABLE TOURS AND ADVENTURES AWAIT YOU -",
      home: "HOME",
      exploreTour: "Explore Tour",
      tourDetailsAriaLabel: (title: string) => `Explore ${title} details`,
      mainImageAlt: (title: string) => `${title} in Cappadocia`,
      galleryImageAlt: (title: string) => `${title} gallery image`,
      tours: {
        "ballon-tour": {
          description:
            "A Cappadocia hot air balloon ride is no longer just an activity; it has become one of the main reasons people visit the region. Visitors from all over the world come to Cappadocia for this experience. Taking off at sunrise and gliding above the fairy chimneys is difficult to describe until you have experienced it yourself. Flights start at around 5:45 a.m., last about one hour, and conclude with a flight certificate issued in your name. Flights operate throughout the year whenever weather conditions are suitable.",
          program: [
            {
              title: "Hot Air Balloon Tour Details",
              description:
                "Balloon rides, once the second most popular activity for local and international visitors coming to explore the region's unique formations and traces of thousands of years of life, have become the leading activity in recent years. Many visitors now travel to Cappadocia primarily for a balloon ride. Millions of people from China, India, European countries and the United States come to Cappadocia for this experience. With the influence of social media and advertising, visitors now make time to explore Cappadocia after their balloon ride.",
            },
            {
              title: "When Do Flights Operate?",
              description:
                "Flights can operate every day of the year when weather conditions are suitable. More specifically, flights may take place with Civil Aviation approval when there is no significant rain, snow or fog and wind speeds are below 13 km/h. If conditions are otherwise, Civil Aviation prohibits flights, and no balloon company can fly that morning.",
            },
            {
              title: "What Time Do Flights Operate?",
              description:
                "Balloons fly at sunrise throughout the year. Winds are usually calm in the morning, and the flight is timed so guests can watch the sunrise from the balloon. Depending on sunrise times in summer and winter, guests are picked up from their hotels at the times shared in advance. Flights usually begin around 5:45 a.m. and finish around 7:00 a.m., after which guests are taken back to their hotels. Times vary with the season. Civil Aviation normally permits up to 100 balloons in the first morning flight slot; during busy periods, later second-slot flights may also operate. When demand is especially high, midday flights may be arranged depending on the weather. These usually begin around 11:00 a.m. and end with guests being dropped off at their hotels around 12:30 p.m.",
            },
          ],
        },
        "red-tour": {
          description:
            "If this is your first visit to Cappadocia or you have limited time, this tour is for you. We fit some of the region's main sights into one day, starting with the animal-shaped rocks of Devrent Valley, continuing to a pottery workshop in Avanos, and then visiting Zelve Open-Air Museum and Paşabağları. You will take in a panoramic view of Göreme from Love Valley and finish among the history at Uçhisar Castle. Lunch and museum tickets are included, so you can simply enjoy the day.",
          program: [
            {
              title: "1. Devrent Valley",
              description:
                "The tour begins at Devrent Valley, where volcanic rock formations have been eroded into different shapes. We start with a photo stop in the valley, where some rocks resemble animals and other figures, making for a fun introduction to the day.",
            },
            {
              title: "2. Avanos Pottery Workshop and Lunch",
              description:
                "While you are still taking in the sights, our next stop is Avanos, a centre of pottery made from white and red clay and a place with a history dating back to the Hittites. You can try the activity if you wish, and then enjoy lunch in Avanos before we leave.",
            },
            {
              title: "3. Zelve Open-Air Museum",
              description:
                "We will then visit Zelve Open-Air Museum, an important site in Christian history. With its churches, refectory, living quarters and chapels, the complex resembles a university.",
            },
          ],
        },
        "atv-tour": {
          description:
            "A great option for exploring Cappadocia by ATV. On this two-hour route through some of the region's most striking places, including Red Valley, Love Valley and Zemi Valley, your guide stays with you throughout. Photo stops put you right among the fairy chimneys. A favourite with honeymooners and groups of friends, the tour becomes a different experience at sunrise or sunset.",
          program: [
            {
              title: "ATV Tour",
              description:
                "You can take an ATV tour at any time of day, although we recommend sunrise or sunset. Midday weather can be very hot in summer and very cold in winter, so an early-morning or evening ride may be more comfortable. The scenery as the sun rises or sets can also make the tour especially memorable.",
            },
            {
              title: "Tour Plan and Route",
              description:
                "After the time is arranged during booking, you will be picked up from your hotel one to one and a half hours before the tour. A vehicle takes you to the course, where you receive the necessary safety instructions before starting your two-hour ride with a guide. You will see several valleys in Cappadocia, including Kılıçlar, Red, Love and Zemi Valleys. There are short breaks at some valleys for photographs.",
            },
            {
              title: "At the End of the Tour",
              description:
                "At sunrise or sunset, the route is chosen according to the sun's position, with suitable timing for photo stops. After the ride, you return to the starting point with your guide. Once the equipment has been cleaned, you are taken back to your hotel.",
            },
          ],
        },
        "green-tour": {
          description:
            "Cappadocia is often associated with fairy chimneys, but Ihlara Valley is one of the region's greenest and quietest corners. After hotel pickup, you first descend into Kaymaklı Underground City, which dates back to the Hittite period. Exploring this vast underground maze, where thousands of people once lived, with your guide is a remarkable experience. You then walk along the Melendiz River in Ihlara Valley and have lunch at a riverside restaurant in Belisırma Village. The tour concludes at Pigeon Valley and Göreme Panorama.",
          program: [
            {
              title: "1. Kaymaklı Underground City",
              description:
                "After breakfast, you will be picked up from your hotel at 9:00 a.m. and we will set off towards our first stop, near the Aksaray provincial border. Kaymaklı Underground City, one of Cappadocia's largest and deepest underground cities, is our first visit. As your guide tells you the story of this place, excavated in the Hittite period and actively used during the Roman Empire, you will learn how thousands of people once lived here.",
            },
            {
              title: "2. Ihlara Valley Nature Walk and Lunch",
              description:
                "After visiting the underground city, we set off again for Ihlara Valley. We begin walking at the valley's trail entrance and follow the route. After an approximately 45-minute walk, we reach Belisırma Village near the middle of the valley. There, we have lunch at a lovely restaurant beside the Melendiz River.",
            },
            {
              title: "3. Pigeon Valley",
              description:
                "After this stop, we head to our final stop in Uçhisar, in Nevşehir. Following a visit to Pigeon Valley and a short photo break, you will be taken back to your hotel.",
            },
          ],
        },
        "at-tour": {
          description:
            "Cappadocia's name means 'Land of Beautiful Horses' in Persian, giving a horse ride here a special meaning. On a one- to two-hour route through Red Valley and Love Valley with a guide, you experience both the region's distinctive scenery and its history from a different perspective. We especially recommend joining at sunrise or sunset, when the light falls across the valleys.",
          program: [
            {
              title: "Tour Description",
              description:
                "Like the ATV tour, you can take a horse ride at a time that suits you. However, we recommend joining at sunrise or sunset. These are the most rewarding times of day for the temperature, atmosphere and photographs.",
            },
            {
              title: "Horse Tour Details",
              description:
                "After the time is arranged during booking, you will be picked up from your hotel one to one and a half hours before the tour. A vehicle takes you to the route, where you receive the necessary safety instructions before starting your one- to two-hour ride with a guide. You will see several valleys in Cappadocia, including Kılıçlar, Red, Love and Zemi Valleys. There are short breaks at some valleys for photographs.",
            },
            {
              title: "At the End of the Tour",
              description:
                "At sunrise or sunset, the route is chosen according to the sun's position, with suitable timing for photo stops. After the ride, you return to the starting point with your guide. Once the equipment has been cleaned, you are taken back to your hotel.",
            },
          ],
        },
        "safari-tour": {
          description:
            "Most visitors see Cappadocia on foot or from a vehicle; a Jeep Safari takes you into the valleys. The two-hour route passes through Göreme Görçeli Valley, Pigeon Valley, Hospital Monastery, Ortahisar Panorama and Güllü Dere Valley, with 10- to 15-minute photo stops at each location. At the end of the tour, we open a bottle of champagne—a small but lovely tradition for us. It is one of Cappadocia's most enjoyable activities for anyone seeking adventure.",
          program: [
            {
              title: "Tour Programme",
              description:
                "As with our other activities, the tour begins with a hotel transfer at the arranged time. After the recommended two-hour journey through Cappadocia's hidden valleys, you will be transferred back to your hotel.",
            },
            {
              title: "Tour Content and Details",
              description:
                "Each place you visit is known as an important site in Cappadocia's history, so there will be a 10- to 15-minute photo stop at every location. At the end of the tour, champagne is served as a small celebration. Places on the route include Göreme Görçeli Valley, Pigeon Valley (the Nazar Tree), Hospital Monastery, Ortahisar Panorama and Güllü Dere Valley Panorama.",
            },
          ],
        },
      },
    },
    detailPage: {
      heroSubtitle: "- EXPLORE THE TOUR DETAILS -",
      home: "HOME",
      tourList: "TOURS AND ACTIVITIES",
      detailsHeading: "Tour Details",
      itineraryHeading: "Tour Itinerary",
      includedHeading: "Included",
      excludedHeading: "Not Included",
      galleryHeading: "Photo Gallery",
      inquiryHeading: "Ask About This Tour",
      inquiryDescription: "Send us your question and we will get back to you.",
      fullNamePlaceholder: "Full name",
      phonePlaceholder: "Phone (05XXXXXXXXX)",
      phoneTitle: "Enter an 11-digit phone number starting with 05.",
      emailPlaceholder: "Email (example@mail.com)",
      emailTitle: "Enter a valid email address.",
      messagePlaceholder: "Your message (at least 10 characters)",
      messageTitle: "Your message must be at least 10 characters.",
      sending: "SENDING...",
      submitInquiry: "Request Information",
      nameRequired: "Please enter your full name.",
      phoneInvalid: "Enter a valid 11-digit phone number starting with 05.",
      emailInvalid: "Please enter a valid email address.",
      messageRequired: "Please enter a message.",
      serverValidationError:
        "Please fill in your name, email address and message.",
      serverConfigurationError: "The server email settings are incomplete.",
      serverSendError:
        "The message could not be sent. Please check the mail server settings.",
      requestError: "Your request could not be sent.",
      requestSuccess:
        "Your inquiry has been received. We will get back to you as soon as possible.",
      connectionError: "Connection error. Please try again.",
      freeCancellation: "Free cancellation",
      hotelPickup: "Hotel pickup is included",
      otherToursEyebrow: "MORE ACTIVITIES",
      otherToursHeading: "You may also like",
      popular: "Popular",
      inspectTour: "Explore",
      relatedBlogEyebrow: "USEFUL INFORMATION",
      relatedBlogHeading: "Related Blog Posts",
      readMore: "READ MORE",
      additionalProgramByTour: {
        "red-tour": [
          {
            title: "4. Paşabağları",
            description:
              "Our next stop is Paşabağları archaeological site, also known as Monks Valley. It is home to some of the region's tallest fairy chimneys, including formations with two or three caps.",
          },
          {
            title: "5. Love Valley",
            description:
              "As you take in the region's rich culture and beauty, you will find yourself at Love Valley, a wonderful viewpoint overlooking Göreme town and many valleys.",
          },
          {
            title: "6. Uçhisar Castle (Panoramic View)",
            description:
              "After taking photos to share, our next stop is Uçhisar Castle, one of Cappadocia's highest natural fortresses. It has been home to Persians, Romans, Byzantines and many other peoples throughout history.",
          },
        ],
        "green-tour": [
          {
            title: "4. Cappadocia Handicrafts Centre",
            description:
              "Our final stop is the Cappadocia Handicrafts Centre, where you can learn about the region's volcanic geology, see distinctive examples of extracted and worked volcanic stone, and shop. After the presentations and demonstrations, we take you back to your hotel.",
          },
          {
            title: "5. Göreme Panorama Viewpoint",
            description:
              "Located between Göreme and Uçhisar, this is one of the highest viewpoints in the region. We stop for around 15 minutes so you can take photos while enjoying the beautiful Cappadocia scenery.",
          },
        ],
      },
      includedByTour: {
        "ballon-tour": [
          "Pickup from and drop-off at your hotel",
          "A flight certificate issued in your name after the flight",
          "One-hour flight",
        ],
        "red-tour": [
          "Pickup from and drop-off at your hotel",
          "Lunch during the tour",
          "Museum tickets",
          "Professional guide service",
          "Transportation in vehicles with a Safe Tourism Certificate",
        ],
        "atv-tour": [
          "Pickup from and drop-off at your hotel",
          "Tour equipment such as a helmet, mask and cap",
          "Professional tour guide",
        ],
        "green-tour": [
          "Licensed professional tour guide",
          "Museum entrance tickets",
          "Lunch",
          "Transportation in vehicles with a Safe Tourism Certificate",
          "Pickup from and drop-off at your hotel",
        ],
        "at-tour": [
          "Pickup from and drop-off at your hotel",
          "One-hour horse ride",
          "Professional guide",
          "Safety equipment required for the tour",
        ],
        "safari-tour": [
          "Pickup from and drop-off at your hotel",
          "Two-hour Jeep Safari",
          "Professional Jeep driver service",
          "Champagne served at the end of the tour",
        ],
      },
      excludedByTour: {
        "ballon-tour": ["Videos and photographs taken during the flight"],
        "red-tour": ["Drinks ordered with lunch", "Personal expenses"],
        "atv-tour": ["Personal expenses during the tour"],
        "green-tour": ["Personal expenses", "Drinks ordered with lunch"],
        "at-tour": ["Personal expenses"],
        "safari-tour": ["Personal expenses"],
      },
    },
    titles: {
      "ballon-tour": "Cappadocia Hot Air Balloon Tour",
      "red-tour": "Cappadocia Regional Tour",
      "atv-tour": "Cappadocia ATV Tour",
      "green-tour": "Cappadocia Green Tour",
      "at-tour": "Cappadocia Horse Riding Tour",
      "safari-tour": "Cappadocia Jeep Safari Tour",
    },
  },
  blog: {
    eyebrow: "BLOG POSTS",
    heading: "CAPPADOCIA GUIDE",
    description:
      "Short, practical travel notes and recommendations for Ürgüp and Cappadocia.",
    previous: "Previous",
    next: "Next",
    allPosts: "VIEW ALL POSTS",
    posts: {
      "urgup-otel-rehberi-yildiz-otel-kapadokya": {
        title: "Ürgüp Hotel Guide: The Story of Yıldız Hotel in Cappadocia",
        excerpt:
          "Discover the story of Yıldız Hotel in central Ürgüp, from its beginnings in 1989 to its 2025 renovation, room options and location for exploring Cappadocia.",
      },
      "kapadokya-2-gunluk-gezi-plani-urgup-cikisli": {
        title: "A 2-Day Cappadocia Itinerary: A Route Starting in Ürgüp",
        excerpt:
          "Split your Cappadocia trip over two days: starting in Ürgüp, plan stops at Devrent, Avanos, Zelve, Paşabağları, Göreme and Uçhisar at your own pace.",
      },
      "kapadokya-gezilecek-yerler": {
        title:
          "Places to Visit in Cappadocia: Valleys, Museums, Underground Cities and Photo Spots",
        excerpt:
          "A guide to places to visit in Cappadocia: Devrent, Paşabağları–Zelve, Göreme Open Air Museum, Uçhisar, Avanos, Kızılçukur, and the underground cities of Derinkuyu and Kaymaklı.",
      },
      "kapadokyada-yapilacak-aktiviteler": {
        title:
          "Things to Do in Cappadocia: Hot Air Balloons, ATV Rides, Hiking, Tours and Photo Spots",
        excerpt:
          "A guide to activities in Cappadocia: hot air balloon rides, sunrise views, valley walks, underground cities, ATV and jeep safaris, horse riding, and more.",
      },
      "kapadokyada-ne-yenir": {
        title:
          "What to Eat in Cappadocia: Local Dishes and Where to Try Them",
        excerpt:
          "What to eat in Cappadocia, and where? Discover testi kebab, dried cream, pumpkin-seed noodles, and more.",
      },
      "kapadokya-balon-turu-guvenli-mi-fiyatlar": {
        title:
          "Cappadocia Hot Air Balloon Rides: Safety, Prices, Rules and What to Know",
        excerpt:
          "Are hot air balloon rides in Cappadocia safe? How do prices vary, and who can take part? Clear, up-to-date answers to common questions about balloon rides.",
      },
    },
  },
  gallery: {
    title: "GALLERY",
    subtitle: "- DISCOVER YILDIZ HOTEL IN PICTURES -",
    home: "HOME",
    close: "Close",
    previousImage: "Previous image",
    nextImage: "Next image",
    imageAlt: (index: number) => `Gallery image ${index + 1}`,
  },
  callToAction: {
    heading: "Ready for a Cappadocia Getaway?",
    description:
      "Book your stay today and enjoy unforgettable moments.",
    button: "RESERVATION",
  },
} as const;
