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
    "frames": ["You agree to share the cleaning.", "You come home and look in the sink.", "Three plates are still unwashed."],
    "answers": [
      {"text": "My roommate is lazy.", "feedback": "“Lazy” judges your roommate’s character. Try describing something you can directly see or hear."},
      {"text": "There are three unwashed plates in the sink.", "observable": true, "feedback": "This statement describes a specific, observable fact without judging the other person."},
      {"text": "My roommate never helps me.", "feedback": "“Never” generalizes across many moments. What can you see in the kitchen today?"},
      {"text": "My roommate does not respect me.", "feedback": "This interprets what your roommate thinks of you. What would a camera capture?"}
    ],
    "example": "There are three unwashed plates in the sink.",
    "opening": "When I see three unwashed plates in the sink",
    "fragments": ["Would you be willing to", "wash the three plates", "before dinner?"],
    "dialogue": [
      "I feel frustrated seeing three unwashed plates in the sink because I value cooperation. Would you be willing to wash them before dinner?",
      "I have a call in five minutes. Could I do them after dinner instead?"
    ],
    "outcome": "Naming the plates and asking for a specific action leaves room for a different proposal. You may still disagree. NVC can open a conversation without guaranteeing agreement."
  }
]
