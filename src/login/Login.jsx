import { useState } from 'react'
import Logo from "../assets/logo.svg?react";


function Login() {
  const [count, setCount] = useState(0)

  return (


    <div className="relative min-h-screen grid grid-cols-1 lg:grid-cols-[3fr_2fr]">

      {/* FUNDO AZUL */}
      <div className="bg-[#183D6B]"></div>

      {/* FUNDO BRANCO */}
      <div className="bg-white"></div>

      {/* CONTEÚDO ESQUERDO */}
      <div className="absolute inset-50 flex items-center justify-start px-10">
        <div className="max-w-md">
          <Logo className="w-100 mb-6" />

          <h1 className="text-[#FF8600] text-2xl lg:text-3xl font-semibold">
            Tudo o que você precisa para controlar
          </h1>

          <p className="text-[#FF8600] text-lg mt-2">
            seu estoque, em um só lugar!
          </p>
        </div>
      </div>

      {/* CARD LOGIN – FLUTUANTE */}
      <div className="absolute inset-0 flex items-center justify-end pr-[30%] pointer-events-none">
        <div className="
  bg-[#D9D9D9]
  w-full max-w-md
  p-25
  rounded-[40px]
  shadow-[0_25px_60px_rgba(0,0,0,0.35)]
">


          <h2 className="text-2xl font-semibold text-center mb-8 text-[#FF8600]">
            Login
          </h2>

          <input
            type="text"
            placeholder="Código de acesso"
            className="w-full h-14 px-4 rounded-xl border focus:border-[#183D6B] focus:ring-2 focus:ring-[#183D6B]/40 outline-none text-lg mb-6"
          />

          <button className="w-full h-14 bg-[#FF8600] text-white rounded-xl hover:bg-[#ff9b33] transition mb-6">
            Entrar
          </button>

          <p className="text-center text-[#FF8600]">
            Ainda não tem um código?
          </p>
          <p className="text-center text-[#FF8600] mt-1">
            Peça ao seu gerente para fazer o seu cadastro e enviá-lo.
          </p>

        </div>
      </div>

    </div>
  )
}







export default Login