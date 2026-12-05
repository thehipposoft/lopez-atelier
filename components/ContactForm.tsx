"use client";

import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const TITLE = "Contacto";
const SUBTITLE = "¿Te interesa formar parte de nuestro equipo de artesanos?";
const SUBMIT_LABEL = "Enviar mensaje";
const SENDING_LABEL = "Enviando...";
const SUCCESS_MESSAGE = "Gracias por escribirnos. Te responderemos a la brevedad.";
const MIN_MESSAGE_LENGTH = 10;
const MESSAGE_ROWS = 1;

const contactSchema = z.object({
  nombre: z.string().trim().min(1, "Ingresá tu nombre"),
  email: z.email("Ingresá un email válido"),
  mensaje: z
    .string()
    .trim()
    .min(MIN_MESSAGE_LENGTH, `Mínimo ${MIN_MESSAGE_LENGTH} caracteres`),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const INPUT_CLASS_NAME =
  "w-full border-b border-neutral-900 bg-transparent py-3 text-sm text-neutral-900 outline-none transition-colors duration-300 focus:border-neutral-500";

export const ContactForm = () => {
  const [isSent, setIsSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({ resolver: zodResolver(contactSchema) });

  // TODO: conectar con el endpoint de envío (email / WordPress)
  const onSubmit = async () => {
    setIsSent(true);
    reset();
  };

  return (
    <section className="bg-white px-6 py-20 sm:px-10 sm:py-28 lg:px-14">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 md:grid-cols-2 md:gap-0">
        <div className="flex flex-col justify-center gap-6 md:border-r md:border-neutral-900 md:pr-16">
          <h2 className="text-xl uppercase tracking-[0.3em] text-neutral-900 sm:text-2xl">
            {TITLE}
          </h2>
          <p className="max-w-sm font-garet text-lg leading-snug text-neutral-600 sm:text-xl">
            {SUBTITLE}
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="flex flex-col gap-10 md:py-10 md:pl-20"
        >
          <Field label="Nombre" error={errors.nombre?.message}>
            <input
              type="text"
              autoComplete="name"
              {...register("nombre")}
              {...ariaInvalid(errors.nombre?.message)}
              className={INPUT_CLASS_NAME}
            />
          </Field>

          <Field label="Email" error={errors.email?.message}>
            <input
              type="email"
              autoComplete="email"
              {...register("email")}
              {...ariaInvalid(errors.email?.message)}
              className={INPUT_CLASS_NAME}
            />
          </Field>

          <Field label="Mensaje" error={errors.mensaje?.message}>
            <textarea
              rows={MESSAGE_ROWS}
              {...register("mensaje")}
              {...ariaInvalid(errors.mensaje?.message)}
              className={`${INPUT_CLASS_NAME} field-sizing-content resize-none`}
            />
          </Field>

          <div className="flex flex-col items-center gap-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="cursor-pointer text-xs uppercase text-neutral-900 link-underline disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? SENDING_LABEL : SUBMIT_LABEL}
            </button>

            {isSent && (
              <p role="status" className="text-xs text-neutral-500">
                {SUCCESS_MESSAGE}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
};

const ariaInvalid = (error?: string) => ({
  "aria-invalid": Boolean(error),
});

type FieldProps = {
  label: string;
  error?: string;
  children: ReactNode;
};

// Label arriba, input con línea inferior y error debajo
const Field = ({ label, error, children }: FieldProps) => (
  <label className="flex flex-col">
    <span className="text-xs uppercase text-neutral-900">{label}</span>
    {children}
    {error && (
      <span role="alert" className="pt-2 text-[11px] text-red-700">
        {error}
      </span>
    )}
  </label>
);
