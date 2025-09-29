// import React from "react";

// function App() {
//   const [showPerson, setShowPerson] = React.useState(false);

//   return (
//     <div>
//       {showPerson === true ? (
//         <div>
//           <h2>Fullname: Aminah Adebayo</h2>
//           <h3>
//             Bio: A passionate software engineer and tech enthusiast, building
//             innovative solutions and constantly exploring the evolving world of
//             development.
//           </h3>
//           <img src="https://fsa2-assets.imgix.net/assets/iStock-1338373380.jpg?auto=compress%2Cformat&crop=focalpoint&domain=fsa2-assets.imgix.net&fit=crop&fp-x=0.5&fp-y=0.5&h=800&ixlib=php-3.3.1&w=1200"></img>
//           <h3>Profession: Software Engineer</h3>
//         </div>
//       ) : null}

//       <button onClick={() => setShowPerson((preValue) => !preValue)}>
//         Toggle User
//       </button>
//     </div>
//   );
// }

// export default App;

import React, { useState, useEffect } from "react";

function App() {
  const [showPerson, setShowPerson] = useState(false);
  const [secondsSinceMount, setSecondsSinceMount] = useState(0);

  useEffect(() => {
    let interval;

    if (showPerson) {
      // reset timer when person is shown
      setSecondsSinceMount(0);

      interval = setInterval(() => {
        setSecondsSinceMount((prev) => prev + 1);
      }, 1000);
    }

    // cleanup when user is hidden or component unmounts
    return () => clearInterval(interval);
  }, [showPerson]);

  return (
    <div>
      {showPerson && (
        <div>
          <h2>Fullname: Aminah Adebayo</h2>
          <h3>
            Bio: A passionate software engineer and tech enthusiast, building
            innovative solutions and constantly exploring the evolving world of
            development.
          </h3>
          <img
            src="https://fsa2-assets.imgix.net/assets/iStock-1338373380.jpg?auto=compress%2Cformat&crop=focalpoint&domain=fsa2-assets.imgix.net&fit=crop&fp-x=0.5&fp-y=0.5&h=800&ixlib=php-3.3.1&w=1200"
            alt="Profile"
            width="300"
          />
          <h3>Profession: Software Engineer</h3>
          <p>Time since mounted: {secondsSinceMount} seconds</p>
        </div>
      )}

      <button onClick={() => setShowPerson((prev) => !prev)}>
        Toggle User
      </button>
    </div>
  );
}

export default App;
