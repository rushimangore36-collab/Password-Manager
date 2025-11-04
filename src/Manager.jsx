import React, { useState, useEffect } from "react";

const Manager = () => {
  const [inputArray, setInputArray] = useState([]);
  const [editingIndex, seteditingIndex] = useState(null);
  const [inputs, setInputs] = useState({
    site: "",
    username: "",
    password: "",
  });

  useEffect(() => {
    const savedData = localStorage.getItem("passwords");
    if (savedData) {
      setInputArray(JSON.parse(savedData));
    }
  }, []);

  const handleChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editingIndex !== null) {
      const inputArrayCopy = [...inputArray];
      inputArrayCopy[editingIndex] = inputs;
      setInputArray(inputArrayCopy);
      seteditingIndex(null);
    } else {
      const newData = [...inputArray, inputs];
      setInputArray(newData);
      localStorage.setItem("passwords", JSON.stringify(newData));
      setInputs({ site: "", username: "", password: "" });
    }
  };

  const handleDelete = (index) => {
    const updated = inputArray.filter((_, i) => i !== index);
    setInputArray(updated);
    localStorage.setItem("passwords", JSON.stringify(updated));
  };

  const handleEdit = (index) => {
    const item = inputArray[index];
    setInputs(item);
    seteditingIndex(index);
  };

  return (
    <div className="flex items-center my-4 flex-col">
      <div className="logo font-bold text-xl text-blue-600">PassManager</div>
      <form onSubmit={handleSave} className="input my-5">
        <input
          className="bg-blue-100 border-2 w-101 rounded-md"
          type="text"
          placeholder="Enter the site URL"
          name="site"
          value={inputs.site}
          onChange={handleChange}
        />
        <div className="flex gap-3 my-5">
          <input
            className="bg-blue-100 border-2 w-49 rounded-md"
            type="text"
            placeholder="Username"
            name="username"
            value={inputs.username}
            onChange={handleChange}
          />
          <input
            className="bg-blue-100 border-2 w-49 rounded-md"
            type="password"
            placeholder="Password"
            name="password"
            value={inputs.password}
            onChange={handleChange}
          />
        </div>
        <div className="flex justify-end">
          <button
            className="font-bold border-2 bg-blue-400 rounded-full px-6 py-1 cursor-pointer"
            type="submit"
          >
            Save
          </button>
        </div>
      </form>
      {inputArray.length == 0 ? (
        <h1 className="text-lg">No saved passwords...</h1>
      ) : (
        <div className="table">
          <table className="table-fixed border-collapse border border-gray-400 w-[550px]">
            <thead>
              <tr>
                <th className="border px-4 py-2">Site</th>
                <th className="border px-4 py-2">Username</th>
                <th className="border px-4 py-2">Password</th>
                <th className="border px-4 py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {inputArray.map((item, index) => (
                <tr key={index}>
                  <td className="border px-4 py-2">{item.site}</td>
                  <td className="border px-4 py-2">{item.username}</td>
                  <td className="border px-4 py-2">{item.password}</td>
                  <td className="border px-4 py-2">
                    <div className="actions flex gap-5 mx-4">
                      <img
                        className="w-5 h-5 cursor-pointer"
                        onClick={() => handleDelete(index)}
                        src="/icons/bin.png"
                        alt="delete"
                      />
                      <img
                        className="w-5 h-5 cursor-pointer"
                        onClick={() => handleEdit(index)}
                        src="/icons/pencil.png"
                        alt="delete"
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Manager;
