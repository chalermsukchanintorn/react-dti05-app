import NavBar from "../components/NavBar";

export default function About() {
  const ac = { color: "yellow" };

  return (
    <>
      <NavBar ac={ac}/>
      <div className="flex items-center justify-center mt-20">
        <h1 className="text-3xl text-white">About</h1>
      </div>
    </>
  );
}
