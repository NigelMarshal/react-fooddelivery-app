import { Rings } from "react-loader-spinner";

function LoadingSpinner() {
  return (
    <main className="container mx-auto pt-8">
      <h1 className="sr-only">Loading the menu</h1>
      <div className="justify-left max-w-screen-sm mx-auto p-8 ">
        <Rings
          color="#1258fe"
          height={400}
          width={400}
        />
      </div>
    </main>

  )
}

export default LoadingSpinner;
