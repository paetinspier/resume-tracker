import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import {
  loginWithEmailAndPassword,
  signupWithEmailAndPassword,
} from "@/lib/firebase/auth";
import { useRouter } from "next/navigation";
import { deleteUser, User } from "firebase/auth";
import createUserOnAuth from "@/api/createUserOnAuth";
import { UserModel, UserPayloadModel } from "@/models/User";

export default function Authentication() {
  const [firstName, setFirstName] = useState<string>();
  const [lastName, setLastName] = useState<string>();
  const [email, setEmail] = useState<string>();
  const [password, setPassword] = useState<string>();
  const [viewPassword, setViewPassword] = useState<boolean>(false);
  const [login, setLogin] = useState<boolean>(false);
  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>();

  const handleAuthentication = async () => {
    setLoading(true);
    try {
      let firebaseUser: User | undefined;
      if (!email || !password) return;
      if (login) {
        firebaseUser = await loginWithEmailAndPassword(email, password);
        if (firebaseUser?.uid) {
          router.push("/portal/applications");
        }
      } else {
        firebaseUser = await signupWithEmailAndPassword(email, password);
        if (firebaseUser == undefined) {
          setError("Sign up unavailable. Please try again later");
          return;
        }
        const userPayload: UserPayloadModel = {
          uid: firebaseUser?.uid || "",
          name: firebaseUser?.displayName || "",
          email: firebaseUser?.email || "",
          profileImageUrl: firebaseUser?.photoURL || "",
        };
        const createdNewUser = await createUserOnAuth(userPayload);
        if (!createdNewUser) {
          await deleteUser(firebaseUser);
          setError("Internal Error. Please try again later");
          return;
        } else {
          router.push("/portal/applications");
        }
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (login) {
    return (
      <div className="w-full h-screen flex flex-col justify-center items-center">
        <div>welcome back to JAM</div>
        <Card className="w-[350px] mt-24">
          <CardHeader>
            <div className="w-full flex justify-between items-center">
              <CardTitle>Login</CardTitle>
              <Button onClick={() => setLogin(false)} variant={"link"}>
                Sign up
              </Button>
            </div>
            <CardDescription>
              Login to continue job application management.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid w-full items-center gap-4">
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  id="email"
                  placeholder="example@mail.com"
                />
              </div>
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="password">Password</Label>
                <div className="relative flex justify-center items-center">
                  <Input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    id="password"
                    type={viewPassword ? "text" : "password"}
                  />
                  <Button
                    onClick={() => setViewPassword(!viewPassword)}
                    variant={"ghost"}
                    className="absolute top-0 bottom-0 m-auto right-0"
                  >
                    {viewPassword ? <EyeOff /> : <Eye />}
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-end">
            <Button onClick={handleAuthentication} disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {loading ? "Logging in..." : "Login"}
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  } else {
    return (
      <div className="w-full h-screen flex flex-col justify-center items-center">
        <div>welcome to JAM</div>
        <Card className="w-[350px] mt-24">
          <CardHeader>
            <div className="w-full flex justify-between items-center">
              <CardTitle>Create account</CardTitle>
              <Button onClick={() => setLogin(true)} variant={"link"}>
                Login
              </Button>
            </div>
            <CardDescription>
              Create an account to start job application management.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid w-full items-center gap-4">
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  id="firstName"
                  placeholder="Jane"
                />
              </div>
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  id="lastName"
                  placeholder="Doe"
                />
              </div>
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  id="email"
                  placeholder="example@mail.com"
                />
              </div>
              {error && (
                <div className="flex flex-col space-y-1.5">
                  <p className="text-red-500">{error}</p>
                </div>
              )}
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="password">Password</Label>
                <div className="relative flex justify-center items-center">
                  <Input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    id="password"
                    placeholder="Pword123"
                    type={viewPassword ? "text" : "password"}
                  />
                  <Button
                    onClick={() => setViewPassword(!viewPassword)}
                    variant={"ghost"}
                    className="absolute top-0 bottom-0 m-auto right-0"
                  >
                    {viewPassword ? <EyeOff /> : <Eye />}
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-end">
            <Button onClick={handleAuthentication} disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {loading ? "Creating..." : "Create"}
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }
}
