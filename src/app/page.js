// "use client";

// import { useEffect } from "react";
// import { useRouter } from "next/navigation";

// export default function Home() {
//   const router = useRouter();

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       router.push("/user/home");
//     }, 2000); // 2 seconds

//     return () => clearTimeout(timer);
//   }, [router]);

//   return (
//     <div className="flex h-screen items-center justify-center bg-black">
//       <div className="flex flex-col items-center gap-4">
//         {/* Spinner */}
//         <div className="h-12 w-12 animate-spin rounded-full border-4 border-white border-t-transparent"></div>
//         <p className="text-white text-sm">Loading...</p>
//       </div>
//     </div>
//   );
// }


"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

 

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const handleSubmit = (e) => {
    e.preventDefault();
   router.push("/user/home")
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FFF7E2]">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        {/* Heading */}
        <h1 className="text-2xl font-bold text-center text-[#3A643B]">
          Welcome Back
        </h1>
        <p className="text-center text-[#676767] mt-2">
          Please login to your account
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-[#3A643B]">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#94A789] px-4 py-2 outline-none focus:ring-2 focus:ring-[#3A643B]"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-[#3A643B]">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#94A789] px-4 py-2 outline-none focus:ring-2 focus:ring-[#3A643B]"
              required
            />
          </div>

          {/* Forgot password */}
          <div className="text-right">
            <Link
              href="/forgot-password"
              className="text-sm text-[#3A643B] hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-[#3A643B] text-white py-2 rounded-lg font-semibold hover:bg-[#2f5230] transition"
          >
            Login
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-sm text-[#676767] mt-6">
          Don’t have an account?{" "}
          <Link href="/register" className="text-[#3A643B] font-medium">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
