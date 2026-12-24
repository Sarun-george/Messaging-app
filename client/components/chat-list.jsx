function ChatList (){

    const people = [
        {
            id: 1,
            name: "Alan",
            image: "../src/assests/profile-avatar/18982.jpg",
        },
        {
            id: 2,
            name: "George",
            image: "../src/assests/profile-avatar/20737.jpg",
        },
        {
            id: 3,
            name: "John",
            image: "../src/assests/profile-avatar/24300.jpg",
        },
        {
            id: 4,
            name: "Jeismar",
            image: "../src/assests/profile-avatar/98205.gif",
        },
        {
            id: 5,
            name: "Gary",
            image: "../src/assests/profile-avatar/42266.jpg",
        },
        {
            id: 6,
            name: "Geovane",
            image: "../src/assests/profile-avatar/910.jpg",
        }
    ]

    return(
        <>
            {people.map((person) => (
                <button
                key={person.id}
            className="chat-list-item"
            onClick={() => NewChatClick(person.name)}
          >
            <img
              className="chat-avatar"
              src={person.image}
              alt=""
            />
            <span>{person.name}</span>
          </button>
            ))}
        </>
    );
}

export default ChatList;