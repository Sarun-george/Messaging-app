import { useEffect, useState } from "react";

function ChatList({ onPersonClick }) {
  const [people, setPeople] = useState([]);

  useEffect(() => {
    async function loadPeople() {                                                                                        
      try {
        const response = await fetch("http://localhost:5000/api/users", {
          credentials: "include",
        });
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Could not load users");
        }

        setPeople(result.users);
      } catch (error) {
        console.error("Could not load users:", error);
      }
    }

    loadPeople();
  }, []);

  return people.map((person) => (
    <button
      key={person.id}
      className="chat-list-item"
      onClick={() => onPersonClick(person)}
    >
      <span>{person.username}</span>
    </button>
  ));
}

export default ChatList;