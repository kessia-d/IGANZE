import Navbar from "../components/navbar";

export default function LandingPage() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-black">
        <Navbar></Navbar>
      <h1 className="text-white text-3xl font-semibold">Welcome to the Landing Page</h1>
    </div>
  )
}