import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Linkedin, Mail, ArrowLeft, Eye, EyeOff } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { saveUser } from "@/lib/user-storage";
import { auth } from "@/lib/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  setPersistence,
  browserLocalPersistence,
  GoogleAuthProvider,
  OAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail
} from "firebase/auth";

const Auth = () => {
  const [searchParams] = useSearchParams();
  const mode = searchParams.get("mode") || "signin";
  const [isSignUp, setIsSignUp] = useState(mode === "signup");
  const [isResettingPassword, setIsResettingPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    setIsSignUp(mode === "signup");
    if (mode !== "signup") setIsResettingPassword(false);
  }, [mode]);

  useEffect(() => {
    // Set persistence to local (default) but explicit is good
    setPersistence(auth, browserLocalPersistence)
      .catch((error) => {
        console.error("Persistence Error:", error);
      });

    // Secondary check: if component mounts and user is already authed, redirect
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        if (user.email === "faas.mechdesign@gmail.com") {
          navigate("/admin");
        } else {
          navigate("/dashboard");
        }
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleAuthSuccess = async (user: any) => {
    try {
      // Save user to Firestore
      await saveUser({
        id: user.uid,
        name: user.displayName || "User",
        email: user.email || "",
      });

      toast({
        title: isSignUp ? "Account created!" : "Signed in successfully!",
        description: `Welcome ${user.displayName || "User"}`,
      });

      // Check for redirect parameter
      const redirectPath = searchParams.get("redirect");

      // Admin Redirect Logic
      if (user.email === "faas.mechdesign@gmail.com") {
        navigate("/admin");
      } else if (redirectPath) {
        // Redirect to the specified path after login
        navigate(redirectPath);
      } else {
        navigate("/dashboard");
      }
    } catch (error) {
      console.error("Error saving user:", error);
      // Still redirect if auth succeeded but save failed? 
      // Better to let them in so they aren't stuck.
      const redirectPath = searchParams.get("redirect");

      if (user.email === "faas.mechdesign@gmail.com") {
        navigate("/admin");
      } else if (redirectPath) {
        navigate(redirectPath);
      } else {
        navigate("/dashboard");
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      let userCredential;
      if (isSignUp) {
        userCredential = await createUserWithEmailAndPassword(auth, email, password);
      } else {
        userCredential = await signInWithEmailAndPassword(auth, email, password);
      }
      await handleAuthSuccess(userCredential.user);
    } catch (error: any) {
      console.error("Auth Error:", error);
      let errorMessage = "An error occurred during authentication.";
      if (error.code === 'auth/email-already-in-use') {
        errorMessage = "This email is already in use.";
      } else if (error.code === 'auth/invalid-credential' || error.code === 'auth/wrong-password' || error.code === 'auth/user-not-found') {
        errorMessage = "Invalid email or password.";
      } else if (error.code === 'auth/weak-password') {
        errorMessage = "Password should be at least 6 characters.";
      }

      toast({
        title: "Authentication Failed",
        description: errorMessage,
        variant: "destructive"
      });
    }
  };

  const handleOAuthLogin = async (providerName: string) => {
    let provider;
    switch (providerName) {
      case "Google":
        provider = new GoogleAuthProvider();
        break;
      case "LinkedIn":
        provider = new OAuthProvider('oidc.linkedin'); // Requires Firebase Console setup
        break;
      default:
        return;
    }

    try {
      const result = await signInWithPopup(auth, provider);
      await handleAuthSuccess(result.user);
    } catch (error: any) {
      console.error("OAuth Error:", error);
      if (error.code === 'auth/popup-closed-by-user') {
        toast({
          title: "Cancelled",
          description: "Sign in was cancelled.",
          variant: "destructive"
        });
      } else if (error.code === 'auth/account-exists-with-different-credential') {
        toast({
          title: "Account Exists",
          description: "An account with this email already exists with a different provider.",
          variant: "destructive"
        });
      } else {
        toast({
          title: "Sign In Failed",
          description: error.message || "Could not sign in with " + providerName,
          variant: "destructive"
        });
      }
    }
  };

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast({ title: "Error", description: "Please enter your email address.", variant: "destructive" });
      return;
    }

    const actionCodeSettings = {
      url: `${window.location.origin}/auth?mode=signin`,
      handleCodeInApp: true,
    };

    try {
      await sendPasswordResetEmail(auth, email, actionCodeSettings);
      toast({ title: "Email Sent", description: "Password reset email sent to " + email });
      setIsResettingPassword(false);
    } catch (error: any) {
      console.error("Reset Error:", error);
      toast({ title: "Error", description: error.message, variant: "destructive" });
    }
  };

  if (isResettingPassword) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-secondary/20 to-background p-4">
        <Card className="w-full max-w-md p-6 sm:p-8 shadow-xl">
          <div className="mb-6">
            <Button variant="ghost" className="pl-0 gap-2" onClick={() => setIsResettingPassword(false)}>
              <ArrowLeft className="w-4 h-4" /> Back to Sign In
            </Button>
          </div>
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold mb-2">Reset Password</h1>
            <p className="text-muted-foreground">Enter your email to receive a password reset link.</p>
          </div>
          <form onSubmit={handlePasswordReset} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="reset-email">Email</Label>
              <Input
                id="reset-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <Button type="submit" className="w-full">Send Reset Link</Button>
          </form>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-secondary/20 to-background p-4">
      <Card className="w-full max-w-4xl p-6 sm:p-8 lg:p-10 shadow-xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl"></span>
            </div>
            <span className="font-bold text-xl">PortfolioBuilder</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">
            {isSignUp ? "Create your account" : "Welcome back"}
          </h1>
          <p className="text-muted-foreground">
            {isSignUp
              ? "Start building your digital portfolio today"
              : "Sign in to continue to your portfolio"}
          </p>
        </div>

        {/* Two-column layout: Email form on left, Social logins on right */}
        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Left Column - Email/Password Form */}
          <div className="order-2 lg:order-1">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {!isSignUp && (
                  <div className="text-right">
                    <Button
                      variant="link"
                      className="px-0 h-auto font-normal text-xs text-muted-foreground"
                      onClick={(e) => {
                        e.preventDefault();
                        setIsResettingPassword(true);
                      }}
                    >
                      Forgot password?
                    </Button>
                  </div>
                )}
              </div>
              <Button type="submit" className="w-full">
                {isSignUp ? "Create Account" : "Sign In"}
              </Button>
            </form>
          </div>

          {/* Vertical Divider with "or" text - positioned absolutely on desktop */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2">
            <div className="h-full w-px bg-border relative">
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-card px-3 text-xs uppercase text-muted-foreground">
                or
              </span>
            </div>
          </div>

          {/* Horizontal divider for mobile */}
          <div className="lg:hidden order-1 relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">or</span>
            </div>
          </div>

          {/* Right Column - Social Login Buttons */}
          <div className="order-1 lg:order-2 flex flex-col justify-center space-y-4">
            <Button
              variant="outline"
              className="w-full"
              onClick={() => handleOAuthLogin("Google")}
            >
              <Mail className="w-5 h-5 mr-2" />
              Continue with Google
            </Button>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => handleOAuthLogin("LinkedIn")}
            >
              <Linkedin className="w-5 h-5 mr-2" />
              Continue with LinkedIn
            </Button>
          </div>
        </div>

        <div className="mt-6 text-center text-sm">
          <span className="text-muted-foreground">
            {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
          </span>
          <button
            onClick={() => {
              setIsSignUp(!isSignUp);
              navigate(`/auth?mode=${isSignUp ? "signin" : "signup"}`);
            }}
            className="text-primary hover:underline font-medium"
          >
            {isSignUp ? "Sign in" : "Sign up"}
          </button>
        </div>
      </Card>
    </div>
  );
};

export default Auth;

