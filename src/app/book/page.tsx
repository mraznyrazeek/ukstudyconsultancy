"use client";

import { useRouter } from "next/navigation";
import ContactForm from "../contact/ContactForm";

export default function BookPage() {
  const router = useRouter();
  return <ContactForm initialOpen disableAutoClose onClose={() => router.back()} />;
}
