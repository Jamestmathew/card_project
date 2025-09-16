import { useState } from "react";

function Greeting({ name }) {
  // Using state to control message
  const [isWelcome, setIsWelcome] = useState(false);

  // Function to toggle greeting
  const changeGreeting = () => {
    setIsWelcome(!isWelcome); // toggles between true and false
  };

  const message = isWelcome
    ? `Welcome to React, ${name}! 🎉`
    : `Hello, ${name}!`;

  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 text-center max-w-sm mx-auto">
      <h2 className="text-xl font-semibold text-gray-800 break-words">{message}</h2>
      <button
        onClick={changeGreeting}
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
      >
        Change Greeting
      </button>
    </div>
  );
}

export default Greeting;


// import { useState } from "react";

// function Greeting({ name }) {
//   // Using state to control message
//   const [message, setMessage] = useState(`Hello, ${name}!`);

//   // Function to change greeting
//   const changeGreeting = () => {
//     setMessage(`Welcome to React, ${name}! 🎉`);
//   };

//   return (
//     <div className="bg-white shadow-lg rounded-2xl p-6 text-center max-w-sm mx-auto">
//       <h2 className="text-xl font-semibold text-gray-800 break-words">{message}</h2>
//       <button
//         onClick={changeGreeting}
//         className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
//       >
//         Change Greeting
//       </button>
//     </div>
//   );
// }

// export default Greeting;

