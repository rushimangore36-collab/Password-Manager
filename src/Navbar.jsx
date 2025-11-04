import React from "react";

const Navbar = () => {
  return (
    <div className="mainContainer ">
      <nav className="flex justify-between px-4 bg-blue-400">
        <div className="text-black font-bold">PassManager</div>
        <ul className="flex flex-row gap-2">
          <li className="hover: ">Home</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;
