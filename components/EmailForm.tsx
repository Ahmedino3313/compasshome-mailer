"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FiFileText, FiMail, FiUser } from "react-icons/fi";
import { toast } from "sonner";

import FormInput from "./FormInput";
import FormTextarea from "./FormTextarea";
import FileUploader from "./FileUploader";
import SubmitButton from "./SubmitButton";

const emailSchema = z.object({
    recipientEmail: z.string().email({
        message: "Enter a valid email address.",
    }),

    customerName: z.string().min(2, {
        message: "Customer name is required.",
    }),

    documentTitle: z.string().min(2, {
        message: "Document title is required.",
    }),

    message: z.string().min(5, {
        message: "Please enter a message.",
    }),
});


type EmailFormData = z.infer<typeof emailSchema>;

export default function EmailForm() {
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EmailFormData>({
    resolver: zodResolver(emailSchema),
  });

  const onSubmit = async (data: EmailFormData) => {
    setLoading(true);

    try {
      const formData = new FormData();

      formData.append("recipientEmail", data.recipientEmail);
      formData.append("customerName", data.customerName);
      formData.append("documentTitle", data.documentTitle);
      formData.append("message", data.message);

      if (file) {
        formData.append("file", file);
      }

      const response = await fetch("/api/send-mail", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to send email.");
      }

      toast.success(result.message);

      reset();
      setFile(null);
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-2xl bg-white shadow-xl">
      <div className="bg-[#0866FF] px-8 py-6">
        <h1 className="text-3xl font-bold text-white">
          Compass Home Mailer
        </h1>

        <p className="mt-2 text-blue-100">
          Send professional documents to your clients.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6 p-8"
      >
        <FormInput
          label="Recipient Email"
          type="email"
          placeholder="customer@example.com"
          icon={<FiMail />}
          registration={register("recipientEmail")}
          error={errors.recipientEmail}
        />

        <FormInput
          label="Customer Name"
          type="text"
          placeholder="John Doe"
          icon={<FiUser />}
          registration={register("customerName")}
          error={errors.customerName}
        />

        <FormInput
          label="Document Title"
          type="text"
          placeholder="Rental Application"
          icon={<FiFileText />}
          registration={register("documentTitle")}
          error={errors.documentTitle}
        />

        <FormTextarea
          label="Message"
          rows={6}
          placeholder="Type your message..."
          registration={register("message")}
          error={errors.message}
        />

        <FileUploader
          file={file}
          onChange={setFile}
        />

        <SubmitButton loading={loading} />
      </form>
    </div>
  );
}