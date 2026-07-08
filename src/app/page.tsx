"use client";

import { type FormEvent } from "react";
import { useRouter } from "next/navigation";

import Footer from "@/components/Footer";

export default function Home() {
  const router = useRouter();
 
  // connect api for system login

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const username = formData.get("user");
    const password = formData.get("password");


    try {
      const response = await fetch("http://localhost:3333/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const responseContentType = response.headers.get("content-type") ?? "";
      const data = responseContentType.includes("application/json")
        ? await response.json()
        : await response.text();

      if (response.ok) {
        console.log("Login successful:", data);
        router.push("/dashboard");
      } else {
        console.error("Login failed:", data);
      }
    }
    catch (error) {
      console.error("An error occurred:", error);
    }

    // fazer verificação se a api esta conctada com sistema com front e back end

    const apiConnected = await fetch("http://localhost:3333/", {
      method: "GET",
    }).then((res) => res.ok).catch(() => false);
  
  
    if (apiConnected) {
      console.log("API is connected");
    } else {
      console.error("API is not connected");
    }
  }



  return (
    <>
      <div className="flex min-h-screen flex-col items-center justify-center p-24 bg-white text-black">
        <div className="w-full max-w-sm p-12 bg-white border border-gray-200 rounded-lg shadow-md ">
          <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 text-center">Login</h5>
          <form className="space-y-4" onSubmit={handleLogin}>
            <div>
              <label htmlFor="user" className="block mb-2 text-sm font-medium text-gray-900">Nome de Usuário:</label>
              <input type="text" id="user" name="user" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-[#0afac6] focus:border-[#0afac6] block w-full p-2.5" placeholder="Digite seu nome de usuário" />
            </div>
            <div>
              <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900">Senha:</label>
              <input type="password" id="password" name="password" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-[#0afac6] focus:border-[#0afac6] block w-full p-2.5" placeholder="••••••••" />
            </div>
            <div >
              <p className="text-sm text-gray-500">
                <a href="#" className="font-medium text-black">
                  Esqueceu sua senha?
                </a>
              </p>
            </div>
            <button type="submit" className="pt-3.5 w-full bg-[#0afac6] hover:bg-[#08d3a6] focus:ring-[#08d3a6] font-medium rounded-lg text-sm px-5 py-2.5 text-center cursor-pointer">Login</button>
          </form>
        </div>
      </div>
      <Footer />
    </>
  )

}