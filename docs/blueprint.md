# **App Name**: EduBot Tutor

## Core Features:

- Subject Selection: Allows the user to select a subject (e.g., Math, English, Science) they need help with. Selection can occur by either selecting a choice, or writing the subject.
- Lesson Generation: Generates a short lesson on a topic within the selected subject using generative AI, explaining key concepts. LLM reasoning can be used to decide when, or if, to include certain definitions in the output to explain new jargon as a tool.
- Quiz Generation: Generates multiple-choice questions related to the selected subject. The generation includes answer options and correct answer identification.
- Study Tips: Provides study tips relevant to the selected subject, offering helpful strategies and advice. LLM reasoning is used to help present general studying strategies in an effective way to make the study guide output most helpful as a tool.
- Interactive Chat Interface: A chat interface with message bubbles for bot and user, simulating a conversation and ensuring easy interaction. Utilizes clear distinction of the user's vs chatbot's messages.
- Client-Side Logic: Implements all chatbot logic (lesson generation, quiz questions, study tips) on the client side using JavaScript to mimic a real application without relying on an outside API for simple text-based Q&A. Chatbot maintains current conversation context without backend memory.
- Session Reset: Offers option to continue or switch subjects after a lesson or quiz. Restarts session.

## Style Guidelines:

- Primary color: A soft sky blue (#87CEEB) to promote a calming and educational environment.
- Background color: A very light desaturated blue (#F0F8FF), almost white, to ensure readability and a clean interface.
- Accent color: A warm sandy yellow (#F0E68C), as an analogous contrast to the primary blue. Accent color to highlight interactive elements.
- Body and headline font: 'PT Sans', a humanist sans-serif for a modern yet warm and approachable feel, suitable for both headings and body text.
- Simple, clear icons to represent subjects (e.g., a book for English, a calculator for Math).
- A centered, responsive chat window for optimal viewing on different devices.
- Subtle animations for bot message appearance and transitions to give life to the educational chat.