"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import React, { useState } from "react";
import { toast } from "sonner";

export default function ContactForm() {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  const handleSubmitForm = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("/api/email/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        toast.error("Error while sending the mail");
        return;
      }

      toast.success("Mail sent successfully");
      resetForm();
    } catch (error) {
      toast.error("An error occurred while sending the message");
    } finally {
      setIsLoading(false);
    }
  };

  const inputClasses: string =
    "bg-gray-100/60 border focus:border-none rounded-lg shadow-none";

  return (
    <form className="grid gap-4" onSubmit={handleSubmitForm}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-0.5">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
            className={inputClasses}
          />
        </div>
        <div className="space-y-0.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
            className={inputClasses}
          />
        </div>
      </div>
      <div className="space-y-0.5">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Enter your message"
          required
          className={`${inputClasses} min-h-[120px]`}
        />
      </div>
      <div className="text-center">
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full sm:w-96 bg-gradient-to-b from-smalt-blue-600 to-smalt-blue-700 hover:from-smalt-blue-500 hover:to-smalt-blue-600 transition duration-300 rounded-lg"
        >
          {isLoading ? "Sending..." : "Send"}
        </Button>
      </div>
    </form>
  );
}
