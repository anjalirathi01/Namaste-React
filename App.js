//  const heading = React.createElement("h1", {id:"heading"}, "Hello from react!!");
//         const root = ReactDOM.createRoot(document.getElementById("root"));
//         root.render(heading);


import React from "react";
import ReactDOM from "react-dom/client";

const jsxHeading = (
       <h1 className="head" tabIndex="5">
              Namaste React using JSX
       </h1>
);
console.log(jsxHeading);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(jsxHeading);

// const parent = React.createElement("div", {id: "parent"}, [
//        React.createElement("div", {id: "child"},[
//               React.createElement("h1", {}, "Hello h1 tag"),
//               React.createElement("h2", {}, "Hello h2 tag"),
//        ]),

//        React.createElement("div", {id: "child2"},[
//               React.createElement("h1", {}, "Hello h1 tag"),
//               React.createElement("h2", {}, "Hello h2 tag"),
//        ]),
// ]);

// console.log(parent);
//  const root = ReactDOM.createRoot(document.getElementById("root"));
//         root.render(parent);