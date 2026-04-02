import React, { useState } from "react";
import StudentList from "./components/StudentList";
import AddStudent from "./components/AddStudent";
function App() {
  const [selected, setSelected] = useState(null);
  const [reload, setReload] = useState(false);

  const refresh = () => {
    setReload(!reload);
    setSelected(null);
  };

  return (
    <div>
      <h1>Student CRUD App</h1>
      <AddStudent selected={selected} refresh={refresh} />
      <StudentList onEdit={setSelected} key={reload} />
    </div>
  );
}

export default App;