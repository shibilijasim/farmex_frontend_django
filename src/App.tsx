import { Suspense } from "react";
import { RouterProvider } from "react-router-dom";
import { router } from "./routes/appRoutes";

const App = () => {
  return (
    <Suspense 
      fallback={
        <div className="flex h-screen items-center justify-center bg-slate-950 text-emerald-400 ">
          Loading...
        </div>
      }
    >
      <RouterProvider router={router} />
    </Suspense>
  );
};

export default App;