
import AddTodo from "./component/addTodo";
import Todos from "./component/Todos";
import "./App.css";

function App() {
  return (
    <div className="min-h-screen w-full bg-emerald-950 flex justify-center items-start sm:items-center py-10 sm:py-0">
      <div
        className="
         bg-linear-to-r from-blue-500 via-purple-500 to-pink-500
          w-11/12 sm:w-9/12 md:w-7/12 lg:w-5/12 
          mx-auto rounded-2xl p-6 sm:p-10
          shadow-xl 
          animate-appFade
        "
      >
        <h1 className="text-white text-3xl font-bold text-center mb-6 tracking-wide">
          Todo App
        </h1>

        <AddTodo />
        <Todos />
      </div>
    </div>
  );
}

export default App;
