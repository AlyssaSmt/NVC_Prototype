const levels = [
  {
    "id": "kitchen",
    "title": "A Shared Kitchen",
    "category": "Roommates",
    "duration": "5 min",
    "difficulty": "Beginner",
    "objective": "Express an observation, a feeling, a need and a request without blame or judgment.",
    "description": "You and your roommate agreed to clean the kitchen together. When you come home, you notice three unwashed plates in the sink.",
    "summary": "You agreed to clean together. Three unwashed plates are in the sink.",
    "frames": [
      "You agree to share the cleaning.",
      "You come home and look in the sink.",
      "Three plates are still unwashed."
    ],
    "answers": [
      {
        "text": "My roommate is lazy.",
        "feedback": "“Lazy” judges your roommate’s character. Try describing something you can directly see or hear."
      },
      {
        "text": "There are three unwashed plates in the sink.",
        "observable": true,
        "feedback": "Good job! You described what happened without judging your roommate. Both of you could count the plates."
      },
      {
        "text": "My roommate never cleans up.",
        "feedback": "“Never” generalizes across many moments. What can you see in the kitchen today?"
      },
      {
        "text": "My roommate does not respect me.",
        "feedback": "This interprets what your roommate thinks of you. What would a camera capture?"
      }
    ],
    "example": "There are three unwashed plates in the sink.",
    "dialogue": [
      "I feel frustrated seeing three unwashed plates in the sink because I value cooperation. Would you be willing to wash them before dinner?",
      "I have a call in five minutes. Could I do them after dinner instead?"
    ],
    "outcome": "Naming the plates and asking for a specific action leaves room for a different proposal. You may still disagree. NVC can open a conversation without guaranteeing agreement.",
    "art": "kitchen",
    "requests": [
      {
        "text": "Could you wash the three plates before dinner?",
        "feedback": "You named an action and a time, and asked whether it works for your roommate.",
        "suitable": true
      },
      {
        "text": "You need to stop being so lazy.",
        "feedback": "This labels your roommate instead of asking for a specific action.",
        "suitable": false
      },
      {
        "text": "Why can't you ever clean up after yourself?",
        "feedback": "This question implies blame. What action would help you now?",
        "suitable": false
      },
      {
        "text": "You have to clean the kitchen right now.",
        "feedback": "This tells your roommate what to do without checking whether they are willing.",
        "suitable": false
      }
    ]
  },
  {
    "id": "music",
    "title": "A Late Playlist",
    "category": "Roommates",
    "duration": "5 min",
    "difficulty": "Beginner",
    "objective": "Express an observation, a feeling, a need and a request without blame or judgment.",
    "art": "conversation",
    "description": "You are getting ready for bed. Your roommate is listening to music. I hear music from the living room at 11 pm.",
    "summary": "You are getting ready for bed. Your roommate is listening to music. I hear music from the living room at 11 pm.",
    "frames": [
      "You are getting ready for bed. Your roommate is listening to music.",
      "I hear music from the living room at 11 pm."
    ],
    "example": "I hear music from the living room at 11 pm.",
    "answers": [
      {
        "text": "My roommate is inconsiderate.",
        "feedback": "That is a judgment about character. What did you notice?"
      },
      {
        "text": "My roommate never thinks of me.",
        "feedback": "“Never” generalizes. Describe just this moment."
      },
      {
        "text": "My roommate wants to annoy me.",
        "feedback": "This guesses an intention. What could you see or hear?"
      },
      {
        "text": "I hear music from the living room at 11 pm.",
        "observable": true,
        "feedback": "You named details that someone else could also notice."
      }
    ],
    "requests": [
      {
        "text": "Stop being so selfish.",
        "feedback": "This labels your roommate instead of asking for a specific action.",
        "suitable": false
      },
      {
        "text": "Why do you always do this to me?",
        "feedback": "This question implies blame. What action would help you now?",
        "suitable": false
      },
      {
        "text": "Could you use headphones until morning?",
        "feedback": "You named an action and a time, and asked whether it works for your roommate.",
        "suitable": true
      },
      {
        "text": "You have to fix this right now.",
        "feedback": "This tells your roommate what to do without checking whether they are willing.",
        "suitable": false
      }
    ],
    "dialogue": [
      "Could you use headphones until morning?",
      "Could I finish this song first?"
    ],
    "outcome": "A specific question helped your roommate suggest another plan. You can decide together what works."
  },
  {
    "id": "laundry",
    "title": "Laundry Day",
    "category": "Roommates",
    "duration": "5 min",
    "difficulty": "Beginner",
    "objective": "Express an observation, a feeling, a need and a request without blame or judgment.",
    "art": "conversation",
    "description": "You bring a basket to the shared washing machine. Your roommate’s cycle has ended. I see clothes in the washer and the display reads zero.",
    "summary": "You bring a basket to the shared washing machine. Your roommate’s cycle has ended. I see clothes in the washer and the display reads zero.",
    "frames": [
      "You bring a basket to the shared washing machine. Your roommate’s cycle has ended.",
      "I see clothes in the washer and the display reads zero."
    ],
    "example": "I see clothes in the washer and the display reads zero.",
    "answers": [
      {
        "text": "My roommate is so careless.",
        "feedback": "That is a judgment about character. What did you notice?"
      },
      {
        "text": "My roommate never thinks of me.",
        "feedback": "“Never” generalizes. Describe just this moment."
      },
      {
        "text": "My roommate wants to annoy me.",
        "feedback": "This guesses an intention. What could you see or hear?"
      },
      {
        "text": "I see clothes in the washer and the display reads zero.",
        "observable": true,
        "feedback": "You named details that someone else could also notice."
      }
    ],
    "requests": [
      {
        "text": "Stop being so selfish.",
        "feedback": "This labels your roommate instead of asking for a specific action.",
        "suitable": false
      },
      {
        "text": "Could you empty the washer in the next ten minutes?",
        "feedback": "You named an action and a time, and asked whether it works for your roommate.",
        "suitable": true
      },
      {
        "text": "Why do you always do this to me?",
        "feedback": "This question implies blame. What action would help you now?",
        "suitable": false
      },
      {
        "text": "You have to fix this right now.",
        "feedback": "This tells your roommate what to do without checking whether they are willing.",
        "suitable": false
      }
    ],
    "dialogue": [
      "Could you empty the washer in the next ten minutes?",
      "I’m still on a call. Would twenty minutes work?"
    ],
    "outcome": "A specific question helped your roommate suggest another plan. You can decide together what works."
  },
  {
    "id": "visitors",
    "title": "Unexpected Guests",
    "category": "Roommates",
    "duration": "5 min",
    "difficulty": "Beginner",
    "objective": "Express an observation, a feeling, a need and a request without blame or judgment.",
    "art": "conversation",
    "description": "You sit down to study in the living room. I see four guests sitting on the sofa.",
    "summary": "You sit down to study in the living room. I see four guests sitting on the sofa.",
    "frames": [
      "You sit down to study in the living room.",
      "I see four guests sitting on the sofa."
    ],
    "example": "I see four guests sitting on the sofa.",
    "answers": [
      {
        "text": "My roommate is inconsiderate.",
        "feedback": "That is a judgment about character. What did you notice?"
      },
      {
        "text": "My roommate never thinks of me.",
        "feedback": "“Never” generalizes. Describe just this moment."
      },
      {
        "text": "I see four guests sitting on the sofa.",
        "observable": true,
        "feedback": "You named details that someone else could also notice."
      },
      {
        "text": "My roommate wants to annoy me.",
        "feedback": "This guesses an intention. What could you see or hear?"
      }
    ],
    "requests": [
      {
        "text": "Stop being so selfish.",
        "feedback": "This labels your roommate instead of asking for a specific action.",
        "suitable": false
      },
      {
        "text": "Why do you always do this to me?",
        "feedback": "This question implies blame. What action would help you now?",
        "suitable": false
      },
      {
        "text": "You have to fix this right now.",
        "feedback": "This tells your roommate what to do without checking whether they are willing.",
        "suitable": false
      },
      {
        "text": "Could you check with me before inviting people over next time?",
        "feedback": "You named an action and a time, and asked whether it works for your roommate.",
        "suitable": true
      }
    ],
    "dialogue": [
      "Could you check with me before inviting people over next time?",
      "Could we put visits on our shared calendar instead?"
    ],
    "outcome": "A specific question helped your roommate suggest another plan. You can decide together what works."
  },
  {
    "id": "groceries",
    "title": "The Shared Fridge",
    "category": "Roommates",
    "duration": "5 min",
    "difficulty": "Beginner",
    "objective": "Express an observation, a feeling, a need and a request without blame or judgment.",
    "art": "conversation",
    "description": "You open the fridge to make breakfast. I see an empty milk carton on the shelf.",
    "summary": "You open the fridge to make breakfast. I see an empty milk carton on the shelf.",
    "frames": [
      "You open the fridge to make breakfast.",
      "I see an empty milk carton on the shelf."
    ],
    "example": "I see an empty milk carton on the shelf.",
    "answers": [
      {
        "text": "My roommate is inconsiderate.",
        "feedback": "That is a judgment about character. What did you notice?"
      },
      {
        "text": "I see an empty milk carton on the shelf.",
        "observable": true,
        "feedback": "You named details that someone else could also notice."
      },
      {
        "text": "My roommate never thinks of me.",
        "feedback": "“Never” generalizes. Describe just this moment."
      },
      {
        "text": "My roommate wants to annoy me.",
        "feedback": "This guesses an intention. What could you see or hear?"
      }
    ],
    "requests": [
      {
        "text": "Stop being so selfish.",
        "feedback": "This labels your roommate instead of asking for a specific action.",
        "suitable": false
      },
      {
        "text": "Could you pick up milk on your way home today?",
        "feedback": "You named an action and a time, and asked whether it works for your roommate.",
        "suitable": true
      },
      {
        "text": "Why do you always do this to me?",
        "feedback": "This question implies blame. What action would help you now?",
        "suitable": false
      },
      {
        "text": "You have to fix this right now.",
        "feedback": "This tells your roommate what to do without checking whether they are willing.",
        "suitable": false
      }
    ],
    "dialogue": [
      "Could you pick up milk on your way home today?",
      "I’m cycling home. Could I get it tomorrow morning?"
    ],
    "outcome": "A specific question helped your roommate suggest another plan. You can decide together what works."
  }
]
