"use client";
import { authClient } from "@/lib/auth-client";

import {
  Card,
  Button,
  Description,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import { redirect } from "next/navigation";
import { IconBase } from "react-icons";

export default function RegisterPage() {
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formdata = new FormData(e.currentTarget);
    const user = Object.fromEntries(formdata.entries());
    console.log(user);

    const { data, error } = await authClient.signUp.email({
      email: user.email,
      password: user.password,
      name: user.name,
      image: user.image,
    });

    console.log({ data, error });
    if (data) {
      redirect("/");
    }
    if (error) {
      alert("you should cheackeddd");
    }
  };

  const handleGoogleSing = async () => {
    await authClient.signIn.social({
      provider: "google",
    });
  };
  return (
    <div>
      <h1 className="text-3xl font-bold text-center mb-6">Create Account</h1>

      <Card>
        <Form className="flex w-96 flex-col gap-4" onSubmit={handleSubmit}>
          {/* Name */}
          <TextField isRequired name="name" type="text">
            <Label>Name</Label>
            <Input placeholder="Enter your name" />
            <FieldError />
          </TextField>
          {/* Photo */}

          <TextField name="image" type="text">
            <Label>Photo URL</Label>
            <Input placeholder="Enter your Image" />
            <FieldError />
          </TextField>

          {/* Email */}

          <TextField
            isRequired
            name="email"
            type="email"
            validate={(value) => {
              if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
                return "Please enter a valid email address";
              }
              return null;
            }}
          >
            <Label>Email</Label>
            <Input placeholder="john@example.com" />
            <FieldError />
          </TextField>
          <TextField
            isRequired
            minLength={8}
            name="password"
            type="password"
            validate={(value) => {
              if (value.length < 8) {
                return "Password must be at least 8 characters";
              }
              //   if (!/[A-Z]/.test(value)) {
              //     return "Password must contain at least one uppercase letter";
              //   }
              //   if (!/[0-9]/.test(value)) {
              //     return "Password must contain at least one number";
              //   }
              return null;
            }}
          >
            <Label>Password</Label>
            <Input placeholder="Enter your password" />
            <Description>
              Must be at least 8 characters with 1 uppercase and 1 number
            </Description>
            <FieldError />
          </TextField>
          <div className="flex justify-center  gap-2">
            <Button type="submit " className={"rounded-2xl w-full"}>
              Create Account
            </Button>
          </div>
        </Form>
        <Button
          onClick={handleGoogleSing}
          className="w-full"
          variant="tertiary"
        >
          <IconBase icon="devicon:google" />
          Sign in with Google
        </Button>
      </Card>
    </div>
  );
}
