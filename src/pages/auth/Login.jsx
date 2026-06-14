import { Mail, Lock, Eye } from "lucide-react";

export default function Login() {
  return (
    <div className="min-h-screen flex bg-white">
      {/* Panel Izquierdo */}
      <div className="hidden lg:flex w-[55%] relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1920&auto=format&fit=crop"
          alt="Construcción"
          className="w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-slate-900/65"></div>

        {/* Contenido */}
        <div className="absolute bottom-14 left-10 text-white max-w-lg z-10">
          <h1 className="text-5xl font-bold leading-tight mb-6">
            Precisión en cada estructura.
          </h1>

          <p className="text-lg text-gray-200 mb-8">
            Sistema centralizado de inventario y logística para la gestión
            eficiente de grandes proyectos de ingeniería y construcción.
          </p>

          <div className="flex gap-8 text-sm text-gray-200">
            <span>⚙ Certificación ISO 9001</span>
            <span>🛡 Infraestructura Segura</span>
          </div>
        </div>
      </div>

      {/* Panel Derecho */}
      <div className="w-full lg:w-[45%] flex items-center justify-center bg-white px-8">
        <div className="w-full max-w-md">

          {/* Logo */}
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-orange-500 text-white w-10 h-10 rounded-md flex items-center justify-center font-bold">
              A
            </div>

            <span className="font-bold text-xl text-orange-600">
              ATARAXIA
            </span>
          </div>

          {/* Título */}
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Bienvenido de nuevo
          </h1>

          <p className="text-gray-500 mb-10">
            Ingrese sus credenciales para acceder al sistema ERP.
          </p>

          {/* Formulario */}
          <form className="space-y-6">

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700">
                Correo Electrónico
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="email"
                  placeholder="usuario@ataraxia.com.pe"
                  className="
                    w-full
                    border
                    border-gray-300
                    rounded-xl
                    py-3
                    pl-12
                    pr-4
                    focus:outline-none
                    focus:ring-2
                    focus:ring-orange-500
                  "
                />
              </div>
            </div>

            {/* Contraseña */}
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-gray-700">
                  Contraseña
                </label>

                <button
                  type="button"
                  className="text-xs text-orange-500 hover:text-orange-600"
                >
                  ¿Olvidó su contraseña?
                </button>
              </div>

              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="password"
                  placeholder="************"
                  className="
                    w-full
                    border
                    border-gray-300
                    rounded-xl
                    py-3
                    pl-12
                    pr-12
                    focus:outline-none
                    focus:ring-2
                    focus:ring-orange-500
                  "
                />

                <Eye
                  size={18}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer"
                />
              </div>
            </div>

            {/* Checkbox */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                className="rounded border-gray-300"
              />

              <span className="text-sm text-gray-600">
                Mantener sesión iniciada
              </span>
            </div>

            {/* Botón */}
            <button
              type="submit"
              className="
                w-full
                bg-orange-500
                hover:bg-orange-600
                text-white
                font-bold
                tracking-wide
                py-4
                rounded-xl
                transition
                shadow-md
              "
            >
              INICIAR SESIÓN →
            </button>

          </form>

          {/* Footer */}
          <div className="mt-12 border-t pt-6 text-center text-xs text-gray-400">
            <p>
              © 2026 ATARAXIA CONSTRUCTORA S.A.C.
            </p>

            <div className="flex justify-center gap-6 mt-3">
              <span>Soporte Técnico</span>
              <span>Privacidad</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}