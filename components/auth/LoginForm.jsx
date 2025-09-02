"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectItem, SelectTrigger, SelectValue, SelectContent } from "@/components/ui/select";
import { Eye, EyeOff } from "lucide-react"; // Make sure you have lucide-react installed

export function LoginForm() {
  const [selectedRole, setSelectedRole] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // ✅ Added state

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ role: selectedRole, email, password });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50">
      <Card className="w-full max-w-md shadow-xl border-0 bg-white">
        <CardHeader className="text-center pb-4">
          <CardTitle className="text-3xl font-bold text-gray-900">
            Welcome Back
          </CardTitle>
          <CardDescription className="text-base mt-2 text-slate-500">
            Sign in to your account
          </CardDescription>
        </CardHeader>

        <CardContent className="px-6">
          <div className="flex flex-col gap-5">
            {/* Role Select */}
            <div className="grid gap-3">
              <Select value={selectedRole} onValueChange={setSelectedRole}>
                <SelectTrigger className="w-full h-12 border-2 border-teal-500 rounded-lg hover:border-teal-600 focus:ring-2 focus:ring-teal-200 transition-all duration-200">
                  <SelectValue 
                    placeholder="Select your role" 
                    className={selectedRole ? "text-gray-900" : "text-slate-400"}
                  />
                </SelectTrigger>
                <SelectContent className="rounded-lg border-2 border-teal-500">
                  <SelectItem value="doctor" className="hover:bg-teal-50 cursor-pointer py-3">
                    Doctor
                  </SelectItem>
                  <SelectItem value="patient" className="hover:bg-teal-50 cursor-pointer py-3">
                    Patient
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Email Input */}
            <div className="grid gap-3">
              <Label htmlFor="email" className="text-sm font-medium text-gray-900">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 border-2 border-teal-500 rounded-lg hover:border-teal-600 focus:ring-2 focus:ring-teal-200 transition-all duration-200"
              />
            </div>

            {/* Password Input */}
            <div className="grid gap-3 relative">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-sm font-medium text-gray-900">
                  Password
                </Label>
                <a
                  href="#"
                  className="text-sm text-teal-500 hover:text-teal-600 underline-offset-4 hover:underline transition-colors duration-200"
                >
                  Forgot password?
                </a>
              </div>
              <Input
                id="password"
                type={showPassword ? "text" : "password"} // ✅ toggle type
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-12 border-2 border-teal-500 rounded-lg hover:border-teal-600 focus:ring-2 focus:ring-teal-200 transition-all duration-200 pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute mt-3 right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex-col gap-4 px-6 pt-4">
          <Button 
            type="submit" 
            className="w-full h-12 text-lg font-semibold bg-teal-500 hover:bg-teal-600 text-white rounded-lg transition-all duration-200 hover:shadow-lg transform hover:scale-105 active:scale-95"
            onClick={handleSubmit}
          >
            Sign In
          </Button>
          {/* …rest of your buttons and footer… */}
          <div className="relative w-full"> <div className="absolute inset-0 flex items-center"> <span className="w-full border-t border-slate-400" /> </div> <div className="relative flex justify-center text-xs uppercase"> <span className="px-2 bg-white text-slate-400"> Or continue with </span> </div> </div> <Button variant="outline" className="w-full h-12 text-lg font-medium border-2 border-slate-400 text-gray-900 bg-white hover:border-teal-500 hover:bg-slate-50 rounded-lg transition-all duration-200 hover:shadow-md transform hover:scale-101 active:scale-99" > <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24"> <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /> <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /> <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" /> <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" /> </svg> Continue with Google </Button> <div className="text-center pt-4"> <span className="text-sm text-slate-500"> Don't have an account?{" "} <a href="#" className="font-medium text-teal-500 hover:text-teal-600 underline-offset-4 hover:underline transition-colors duration-200" > Sign up here </a> </span> </div>
        </CardFooter>
      </Card>
    </div>
  );
}
